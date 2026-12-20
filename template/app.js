/*
 * 通用渲染器：读取 content.js 的数据，填充 4 个午报模板。
 * 页面可在 body 上写 data-topic / data-view，也可通过 ?topic=ai&view=cover 覆盖。
 */
(function () {
  var params = new URLSearchParams(location.search);
  var topic = params.get("topic") || document.body.dataset.topic || "ai";
  var view = params.get("view") || document.body.dataset.view || "cover";
  var content = window.XHS_CONTENT || {};
  var topicData = content[topic] || content.ai || {};
  var story = parseInt(params.get("story") || "1", 10);
  if (!isFinite(story) || story < 1) story = 1;
  var page = (topicData.pages || [])[story - 1] || {};
  var data = Object.assign({}, content.common || {}, topicData, page);

  function walk(source, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc == null ? undefined : acc[key];
    }, source);
  }
  function resolve(path) {
    var rootValue = walk(content, path);
    if (rootValue !== undefined) return rootValue;
    var dataValue = walk(data, path);
    if (dataValue !== undefined) return dataValue;
    return walk(data, path.split(".").pop());
  }

  function expand(html, item) {
    html = html.replace(/\{\{#(\w+)\}\}([\s\S]*?)\{\{\/\1\}\}/g, function (_, key, block) {
      return item[key] ? block : "";
    });
    return html.replace(/\{\{(\w+)\}\}/g, function (_, key) {
      return item[key] == null ? "" : String(item[key]);
    });
  }

  document.querySelectorAll("[data-field]").forEach(function (el) {
    var value = resolve(el.getAttribute("data-field"));
    if (value !== undefined && value !== null) el.textContent = String(value);
  });

  document.querySelectorAll("[data-items]").forEach(function (slot) {
    var tpl = document.getElementById(slot.getAttribute("data-items"));
    var list = resolve(slot.getAttribute("data-items-src")) || [];
    if (!tpl || !Array.isArray(list)) return;
    slot.innerHTML = list.map(function (item) { return expand(tpl.innerHTML, item); }).join("");
  });

  document.querySelectorAll("[data-link]").forEach(function (el) {
    var href = resolve("links." + el.getAttribute("data-link"));
    if (href) el.setAttribute("href", href);
  });

  if (data.pageTitle) document.title = data.pageTitle + " · QuantCorner";
  document.documentElement.setAttribute("data-topic", topic);
  document.documentElement.setAttribute("data-view", view);
})();
