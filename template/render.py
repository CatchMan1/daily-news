#!/usr/bin/env python3
"""渲染午读手记卡片：每领域 1 封面 + 3 内页，共 8 张 1080x1440 PNG。

用法：
  python3 template/render.py
  python3 template/render.py --out-root outputs/2026-11-28

跨平台：自动查找 Chrome / Edge（Chromium 内核），也可用环境变量
XHS_BROWSER 指定浏览器可执行文件的绝对路径。
"""
import argparse
import os
import subprocess
import sys
import tempfile
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent

PAGES = [
    ("ai", "cover", None, "ai-news.html", "cover.png"),
    ("ai", "inner", 1, "ai-news-02.html", "inner-01.png"),
    ("ai", "inner", 2, "ai-news-02.html", "inner-02.png"),
    ("ai", "inner", 3, "ai-news-02.html", "inner-03.png"),
    ("finance", "cover", None, "finance-news.html", "cover.png"),
    ("finance", "inner", 1, "finance-news-02.html", "inner-01.png"),
    ("finance", "inner", 2, "finance-news-02.html", "inner-02.png"),
    ("finance", "inner", 3, "finance-news-02.html", "inner-03.png"),
]


def find_browser():
    """按优先级查找可用的 Chromium 内核浏览器。"""
    override = os.environ.get("XHS_BROWSER")
    if override and Path(override).is_file():
        return override

    candidates = []
    if sys.platform == "darwin":
        candidates = [
            "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
            "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
            "/Applications/Chromium.app/Contents/MacOS/Chromium",
        ]
    elif sys.platform == "win32":
        pf = os.environ.get("ProgramFiles", r"C:\Program Files")
        pf86 = os.environ.get("ProgramFiles(x86)", r"C:\Program Files (x86)")
        local = os.environ.get("LOCALAPPDATA", str(Path.home() / "AppData" / "Local"))
        candidates = [
            str(Path(pf) / "Google" / "Chrome" / "Application" / "chrome.exe"),
            str(Path(pf86) / "Google" / "Chrome" / "Application" / "chrome.exe"),
            str(Path(local) / "Google" / "Chrome" / "Application" / "chrome.exe"),
            str(Path(pf86) / "Microsoft" / "Edge" / "Application" / "msedge.exe"),
            str(Path(pf) / "Microsoft" / "Edge" / "Application" / "msedge.exe"),
        ]
    else:  # linux
        candidates = [
            "/usr/bin/google-chrome", "/usr/bin/chromium",
            "/usr/bin/chromium-browser", "/snap/bin/chromium",
        ]

    for path in candidates:
        if Path(path).is_file():
            return path
    return None


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--out-root", default=str(HERE / "output"), help="输出根目录")
    args = parser.parse_args()

    browser = find_browser()
    if not browser:
        raise SystemExit(
            "未找到 Chrome / Edge。请安装其一，或用环境变量 XHS_BROWSER "
            "指定浏览器可执行文件的绝对路径。"
        )

    root = Path(args.out_root)

    for topic, view, story, html_name, png_name in PAGES:
        html = HERE / html_name
        if not html.exists():
            raise SystemExit(f"模板缺失：{html}")
        out_dir = root / ("AI" if topic == "ai" else "Finance")
        out_dir.mkdir(parents=True, exist_ok=True)
        out_png = out_dir / png_name
        # 每页用独立 user-data-dir：Windows 上 Edge 会复用同一实例，
        # 共用 profile 会导致只有第一张真正截图写出。
        if out_png.exists():
            out_png.unlink()
        profile = Path(tempfile.mkdtemp(prefix="xhs-template-browser-"))
        started = time.time()
        url = html.as_uri() + f"?topic={topic}&view={view}"
        if story:
            url += f"&story={story}"
        cmd = [
            browser, "--headless=new", "--no-sandbox", "--disable-gpu",
            "--disable-dev-shm-usage", "--hide-scrollbars",
            "--force-device-scale-factor=1.25", "--window-size=864,1152",
            "--virtual-time-budget=3000", f"--user-data-dir={profile}",
            f"--screenshot={out_png.resolve()}", url,
        ]
        result = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        if result.returncode != 0 or not out_png.is_file():
            detail = result.stderr.decode("utf-8", "replace")[-1500:]
            raise SystemExit(f"截图未生成：{out_png}\n{detail}")
        if out_png.stat().st_mtime < started - 1:
            raise SystemExit(f"截图未更新（可能命中旧文件）：{out_png}")
        print(f"rendered {out_png}")

    print(f"完成：8 张 PNG（浏览器：{Path(browser).name}），输出根目录 {root}")


if __name__ == "__main__":
    main()
