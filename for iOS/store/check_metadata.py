"""Checks the App Store texts in metadata/ against App Store Connect's limits.

    python3 "for iOS/store/check_metadata.py" [--submit]

--submit also refuses placeholders ([API KEY]) in the review notes, which are filled in only in
App Store Connect and never committed.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent / "metadata"
LANGUAGES = ("zh-Hans", "en-US")
CHARACTERS = {"name": 30, "subtitle": 30, "promotional_text": 170, "description": 4000}
KEYWORD_BYTES = 100
REVIEW_NOTES_BYTES = 4000
# Guideline 2.3.10 (other mobile platforms) and the keyword rules (no other apps or companies).
OTHER_PLATFORMS = re.compile(r"android|安卓|google play|\bapk\b", re.IGNORECASE)
COMPANIES = re.compile(r"openai|chatgpt|claude|anthropic|gemini|google|deepseek|qwen|ollama|apple|siri", re.IGNORECASE)


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8").rstrip("\n")


def main() -> int:
    problems: list[str] = []
    for language in LANGUAGES:
        folder = BASE / language
        for field, limit in CHARACTERS.items():
            text = read(folder / f"{field}.txt")
            print(f"{language} {field}: {len(text)}/{limit}")
            if not 0 < len(text) <= limit:
                problems.append(f"{language} {field}: {len(text)} characters, limit {limit}")
            if OTHER_PLATFORMS.search(text):
                problems.append(f"{language} {field} names another mobile platform")
        keywords = read(folder / "keywords.txt")
        size = len(keywords.encode("utf-8"))
        print(f"{language} keywords: {size}/{KEYWORD_BYTES} bytes")
        if size > KEYWORD_BYTES:
            problems.append(f"{language} keywords: {size} bytes, limit {KEYWORD_BYTES}")
        words = keywords.split(",")
        for word in words:
            if len(word) < 3 or word != word.strip():
                problems.append(f"{language} keyword {word!r}: more than two characters, no spaces around commas")
        if len({word.lower() for word in words}) != len(words):
            problems.append(f"{language} keywords repeat")
        if COMPANIES.search(keywords) or OTHER_PLATFORMS.search(keywords):
            problems.append(f"{language} keywords name a company or another app")
        name = read(folder / "name.txt").lower()
        problems += [f"{language} keyword {word!r} is already in the name" for word in words if word.lower() in name]
        for field in ("support_url", "privacy_url"):
            if not read(folder / f"{field}.txt").startswith("https://"):
                problems.append(f"{language} {field} is not an https address")
    notes = read(BASE / "review_notes.txt")
    size = len(notes.encode("utf-8"))
    print(f"review notes: {size}/{REVIEW_NOTES_BYTES} bytes")
    if size > REVIEW_NOTES_BYTES:
        problems.append(f"review notes: {size} bytes, limit {REVIEW_NOTES_BYTES}")
    if "--submit" in sys.argv[1:] and re.search(r"\[[A-Z ]+\]", notes):
        problems.append("the review notes still have placeholders")
    for problem in problems:
        print("error:", problem)
    print("ok" if not problems else f"{len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
