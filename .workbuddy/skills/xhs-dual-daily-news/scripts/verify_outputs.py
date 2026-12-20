#!/usr/bin/env python3
"""校验每日午报产物完整性与 PNG 尺寸。

用法（在项目根目录运行）：
  python3 .workbuddy/skills/xhs-dual-daily-news/scripts/verify_outputs.py outputs/YYYY-MM-DD
"""
import argparse
import re
import struct
import sys
from pathlib import Path

EXPECTED = ["cover.png", "inner-01.png", "inner-02.png", "inner-03.png"]
TOPICS = ["AI", "Finance"]
# 文案文件只保留【标题】【正文】【标签】三块；结尾引导语在正文块内。
REQUIRED_COPY = ["标题", "正文", "标签", "QuantCorner", "点赞+转发+关注"]
MAX_TITLE = 20
MAX_BODY = 1000


def copy_sections(text):
    """返回 (标题, 正文)，均去掉首尾空白；解析失败返回 (None, None)。"""
    title_match = re.search(r"【标题】\s*(.*?)\s*【正文】", text, re.S)
    body_match = re.search(r"【正文】\s*(.*?)\s*【标签】", text, re.S)
    title = title_match.group(1).strip() if title_match else None
    body = body_match.group(1).strip() if body_match else None
    return title, body


def png_size(path):
    with open(path, "rb") as f:
        header = f.read(24)
    if header[:8] != b"\x89PNG\r\n\x1a\n":
        return None
    return struct.unpack(">II", header[16:24])


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("out_root", help="日期输出目录，如 outputs/2026-11-28")
    args = parser.parse_args()

    root = Path(args.out_root)
    if not root.is_dir():
        raise SystemExit(f"输出目录不存在：{root}")

    errors = []
    for topic in TOPICS:
        topic_dir = root / topic
        for name in EXPECTED:
            image = topic_dir / name
            if not image.exists():
                errors.append(f"缺少图片：{image}")
                continue
            size = png_size(image)
            if size != (1080, 1440):
                errors.append(f"尺寸错误：{image} -> {size}")

        copy = topic_dir / "post_copy.txt"
        if not copy.exists():
            errors.append(f"缺少文案：{copy}")
        else:
            text = copy.read_text(encoding="utf-8")
            for key in REQUIRED_COPY:
                if key not in text:
                    errors.append(f"{copy} 缺少段落标记或结尾语：{key}")
            if "样本外" in text:
                errors.append(f"{copy} 含旧账号名「样本外」，应统一为 QuantCorner")
            for marker in ["【讨论问题】", "- "]:
                if marker in text:
                    errors.append(f"{copy} 含已废弃标记：{marker}")

            title, body = copy_sections(text)
            if title is None or body is None:
                errors.append(f"{copy} 无法解析【标题】/【正文】区块")
            else:
                if len(title) > MAX_TITLE:
                    errors.append(f"{copy} 标题 {len(title)} 字符，超过 {MAX_TITLE}：{title}")
                if len(body) > MAX_BODY:
                    errors.append(f"{copy} 正文 {len(body)} 字符，超过 {MAX_BODY}")
                print(f"字数：{copy.parent.name} 标题 {len(title)}/{MAX_TITLE}，正文 {len(body)}/{MAX_BODY}")

        sources = topic_dir / "sources.md"
        if not sources.exists():
            errors.append(f"缺少来源留痕：{sources}")

    history = Path("history_urls.txt")
    if not history.exists() or not history.read_text(encoding="utf-8").strip():
        errors.append("history_urls.txt 不存在或为空")

    if errors:
        print("校验失败：")
        for e in errors:
            print(" -", e)
        sys.exit(1)

    print(f"校验通过：{root} 下 8 张 1080x1440 PNG、2 份文案（标题≤{MAX_TITLE}、正文≤{MAX_BODY} 字符）、2 份来源留痕齐全。")


if __name__ == "__main__":
    main()
