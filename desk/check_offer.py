"""Read-only GTM preflight. Exit 0 = aligned, 1 = conflict, 2 = incomplete evidence."""
import argparse
import html
import json
import re
import sys
from pathlib import Path
from subprocess import CalledProcessError, check_output

URL = "https://hosting.idoris.ai/zh/"
PLANS = ("标准", "高端")


def single(pattern, text, description):
    matches = re.findall(pattern, text, re.S)
    if len(matches) != 1:
        raise ValueError(f"{description} 匹配 {len(matches)} 次，需人工核对")
    return matches[0]


def hours(text, name):
    normalized = re.sub(r"技术支持为每月\s*(\d+)\s*小时", r"每月 \1 小时技术支持", text)
    return int(single(r"每月\s*(\d+)\s*小时技术支持", normalized, name))


def website(text):
    cards = re.findall(r"<article\b[^>]*>(.*?)</article>", text, re.S | re.I)
    result = {}
    for plan in PLANS:
        matches = [card for card in cards if re.search(
            rf"<h3\b[^>]*>\s*{plan}包月\s*</h3>", card)]
        if len(matches) != 1:
            raise ValueError(f"网页 {plan} 包月卡片数量异常")
        result[plan] = hours(html.unescape(re.sub("<[^>]+>", " ", matches[0])), plan)
    return result


def bot(text):
    result = {}
    for plan, key in zip(PLANS, ("monthly_standard", "monthly_premium")):
        block = single(r"\bkey:\s*'" + key + r"',(.*?)\bsummary_zh:\s*'([^'\n]+)'", text, key)
        if "key:" in re.sub(r"price_key:", "", block[0]):
            raise ValueError(f"{key} 缺少独立摘要")
        result[plan] = hours(block[1], key)
    return result


def pricing(text):
    return {plan: hours(single(r"(?m)^### \d+\. " + plan + r"托管[^\n]*\n(.*?)(?=\n### |\n## |\Z)",
                               text, plan), plan) for plan in PLANS}


def compare(sources):
    return [plan for plan in PLANS if len({row[plan] for row in sources.values()}) > 1]


def main():
    parser = argparse.ArgumentParser(description="核对 Pilothouse 每月支持时长")
    parser.add_argument("--repo", type=Path, default=Path.home() / "Dev/tools/pilothouse")
    parser.add_argument("--live", action="store_true", help="同时读取公开中文官网")
    args = parser.parse_args()
    sources = {}
    try:
        def read(name):
            return (args.repo / name).read_text(encoding="utf-8")
        sources["hosting/zh/index.html"] = website(read("hosting/zh/index.html"))
        sources["sales-bot/src/content.js · 中文摘要"] = bot(read("sales-bot/src/content.js"))
        sources["docs/PRICING.md"] = pricing(read("docs/PRICING.md"))
        if args.live:
            sources[URL] = website(check_output(
                ["curl", "-q", "-fsSL", "--max-time", "10", URL], encoding="utf-8"))
        conflicts = compare(sources)
    except (OSError, ValueError, CalledProcessError) as error:
        print("待核对，暂停相关承诺", error, file=sys.stderr)
        return 2
    print(json.dumps({"每月支持小时": sources, "冲突套餐": conflicts,
                      "建议": "暂停涉及时长的推广" if conflicts else "所查字段一致，仍须人工审核"},
                     ensure_ascii=False, indent=2))
    return int(bool(conflicts))


if __name__ == "__main__":
    sys.exit(main())
