/* 2026-12-20 午读手记 · VOL.25 · 当日内容数据（由 xhs-dual-daily-news 生成） */
window.XHS_CONTENT = {
  common: {
    brand: "@QuantCorner · 午读手记",
    edgeNote: "今天的纸边笔记"
  },

  ai: {
    pageTitle: "AI 前沿午报",
    date: "2026.12.20",
    issue: "VOL.25",
    coverTitleA: "AI",
    coverTitleB: "前沿午报",
    sectionTitle: "今日要闻",
    headlines: [
      { no: "01", title: "896 页证 BSD", note: "OpenAI · 12/19" },
      { no: "02", title: "3FS 晒缓存账本", note: "DeepSeek · 12/19" },
      { no: "03", title: "时间不等模型", note: "机器之心 · 12/19" }
    ],
    folioLeft: "01 / 04",
    folioLink: "阅读头条 →",
    pages: [
      {
        storyLabel: "今日头条 01",
        storyTitleTop: "OpenAI 声称",
        storyTitleBottom: "证明 BSD 猜想",
        points: [
          { no: "01", title: "896 页 + 4 篇预印本", desc: "OpenAI（12/19）合并修订稿：主论文 896 页、共 4 篇预印本，称椭圆曲线的代数秩等于 L 函数在 1 处的零点阶数。" },
          { no: "02", title: "尚未同行评审", desc: "克雷所仍列未解决（奖金 100 万美元）；仓库称材料出自未具名内部模型、属「原始研究数据」，贡献者未本地跑 Lean。" }
        ],
        observationLabel: "QuantCorner 观察",
        observation: "先发论文再等审稿，AI 数学进入「声称—验证」两段式。",
        innerFolioBack: "← 返回封面",
        innerFolioRight: "02 / 04"
      },
      {
        storyLabel: "今日头条 02",
        storyTitleTop: "DeepSeek 3FS",
        storyTitleBottom: "揭开缓存账本",
        points: [
          { no: "01", title: "15 页论文，1 EiB 存储", desc: "DeepSeek（12/19）首发 3FS 系统论文：多套集群合计约 1 EiB，划出 100 PiB 专存推理 KV 缓存，共 300 个存储节点。" },
          { no: "02", title: "V4-Pro 命中率 97.6%", desc: "官方一周实测：V4-Pro 平均 97.6%（始终高于 96.3%）、V4-Flash 95.0%；日均服务超 100 万亿 Token。" }
        ],
        observationLabel: "QuantCorner 观察",
        observation: "把缓存命中率写进论文，推理降本的战场从芯片挪到存储。",
        innerFolioBack: "← 上一条",
        innerFolioRight: "03 / 04"
      },
      {
        storyLabel: "今日头条 03",
        storyTitleTop: "RUABench",
        storyTitleBottom: "时间不等模型",
        points: [
          { no: "01", title: "离线 28.86% → 实时 1.64%", desc: "清华等 20 余机构（12/19）开源 RUABench：73 个动态任务、四档时钟；Astra 实时子任务分 46.59→8.64。" },
          { no: "02", title: "7 个智能体实时均 <3%", desc: "同上：推理占墙钟 53.5%–87.1%；双臂夹爪上微调策略 π0.5 得 21.57，反超 GPT-6.3 Astra 的 16.65。" }
        ],
        observationLabel: "QuantCorner 观察",
        observation: "离线分数是上限，实时墙钟才是机器人落地的及格线。",
        innerFolioBack: "← 上一条",
        innerFolioRight: "04 / 04"
      }
    ]
  },

  finance: {
    pageTitle: "金融与量化午报",
    date: "2026.12.20",
    issue: "VOL.25",
    coverTitle: "金融与量化午报",
    sectionTitle: "今日要闻",
    sectionTitleEn: "SUMMARY",
    headlines: [
      { no: "01", title: "Anthropic 入纳指 100", desc: "纳斯达克 · 12/19" },
      { no: "02", title: "联储三把手放鹰", desc: "财联社 · 12/19" },
      { no: "03", title: "互联网用电增 36.3%", desc: "国家能源局 · 12/19" }
    ],
    folioLeft: "01 / 04",
    folioLink: "阅读第 01 条 →",
    pages: [
      {
        storyTitle: "Anthropic 入纳指 100",
        storySubtitle: "第 01 条 · 指数调样",
        dataTitle: "年度重组摘录",
        metrics: [ { label: "NDX 纳入", value: "5 家" }, { label: "被动买盘", value: "187亿美元" } ],
        dataNote: "纳斯达克（12/19）、财联社、央视财经：纳入 Anthropic、通用汽车、希尔顿、金佰利、Medline，剔除 5 家，12/21 开盘前生效。",
        stories: [
          { no: "01", title: "权重约 2.4%，187 亿美元待买", desc: "同上：摩根大通测算 Anthropic 权重约 2.4%、带来约 187 亿美元被动买盘；本次依快速纳入规则实施。" },
          { no: "02", title: "全球超 200 只产品跟踪", desc: "同上：纳指 100 追踪纳斯达克最大非金融公司，超 200 只产品挂钩、资产规模超 8000 亿美元。" }
        ],
        observationLabel: "QuantCorner 观察",
        observation: "快速纳入把新股到被动买盘的等待压到 15 个交易日。",
        innerFolioBack: "← 返回封面",
        innerFolioRight: "02 / 04"
      },
      {
        storyTitle: "联储三把手放鹰",
        storySubtitle: "第 02 条 · 利率路径",
        dataTitle: "表态摘录",
        metrics: [ { label: "联邦基金利率", value: "4.00–4.25%" }, { label: "点阵图 2027", value: "+50bp" } ],
        dataNote: "纽约联储 Williams（12/19 采访）、财联社、新浪财经：通胀驱动由供给冲击转向需求冲击，利率可能需略高一些。",
        stories: [
          { no: "01", title: "AI 投资成了需求冲击", desc: "同上：Williams 称 AI 投资「需求先于供给到来」，加剧短期通胀压力，政策需在短中期保持一定限制性。" },
          { no: "02", title: "12/9 已加息 25bp", desc: "同上：联邦基金利率至 4.00%–4.25%，点阵图明年累计加息 50bp；他预计 2027 年通胀约 2.5%、2029 年回 2%。" }
        ],
        observationLabel: "QuantCorner 观察",
        observation: "AI 资本开支把中性利率往上推，降息叙事暂时退场。",
        innerFolioBack: "← 上一条",
        innerFolioRight: "03 / 04"
      },
      {
        storyTitle: "互联网用电增 36.3%",
        storySubtitle: "第 03 条 · 能源数据",
        dataTitle: "11 月用电摘录",
        metrics: [ { label: "全社会用电", value: "8720亿kWh" }, { label: "同比", value: "+4.3%" } ],
        dataNote: "国家能源局（12/19）、新华社、央视网：11 月全社会用电量 8720 亿千瓦时、同比 +4.3%，为下半年最高增速。",
        stories: [
          { no: "01", title: "互联网数据服务 97 亿度，+36.3%", desc: "同上：第三产业用电 1714 亿度、+11.7%；充换电服务业 196 亿度、+67.2%；互联网数据服务 97 亿度、+36.3%。" },
          { no: "02", title: "高技术制造用电 +7.3%", desc: "同上：工业用电 5716 亿度、+2.1%；高技术及装备制造业 1099 亿度、+7.3%；1—11 月累计 98162 亿度、+3.7%。" }
        ],
        observationLabel: "QuantCorner 观察",
        observation: "算力与充电是增量最快两块，工业仍是基本盘。",
        innerFolioBack: "← 上一条",
        innerFolioRight: "04 / 04"
      }
    ]
  },

  links: {
    aiCover: "ai-news.html",
    aiInner: "ai-news-02.html",
    financeCover: "finance-news.html",
    financeInner: "finance-news-02.html"
  }
};
