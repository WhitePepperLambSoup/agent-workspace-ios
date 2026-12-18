"""Checks the App Store texts in metadata/ and the pictures in screenshots/ against App Store Connect's limits.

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
CHARACTERS = {"name": 30, "subtitle": 30, "promotional_text": 170, "description": 4000,
              # TestFlight's test information, for testers outside the team.
              "beta_description": 4000, "beta_what_to_test": 4000}
KEYWORD_BYTES = 100
REVIEW_NOTES_BYTES = 4000
SCREENSHOTS = BASE.parent / "screenshots"
SCREENSHOT_SIZES = {"iphone": (1320, 2868), "ipad": (2064, 2752)}
# Guideline 2.3.10 (other mobile platforms) and the keyword rules (no other apps or companies).
OTHER_PLATFORMS = re.compile(r"android|安卓|google play|\bapk\b", re.IGNORECASE)
COMPANIES = re.compile(r"openai|chatgpt|claude|anthropic|gemini|google|deepseek|qwen|ollama|apple|siri", re.IGNORECASE)


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8").rstrip("\n")


def jpeg_layout(data: bytes) -> tuple[int, int, int] | None:
    """Width, height and channels from a JPEG's frame header; None when it is not a JPEG."""
    if data[:2] != b"\xff\xd8":
        return None
    at = 2
    while at + 9 < len(data) and data[at] == 0xFF:
        kind, length = data[at + 1], int.from_bytes(data[at + 2 : at + 4], "big")
        if 0xC0 <= kind <= 0xCF and kind not in (0xC4, 0xC8, 0xCC):
            return int.from_bytes(data[at + 7 : at + 9], "big"), int.from_bytes(data[at + 5 : at + 7], "big"), data[at + 9]
        at += 2 + length
    return None


def check_screenshots() -> list[str]:
    problems = []
    names: set[tuple[str, ...]] = set()
    for language in LANGUAGES:
        for device, size in SCREENSHOT_SIZES.items():
            pictures = sorted((SCREENSHOTS / language / device).glob("*"))
            print(f"{language} {device}: {len(pictures)}/10 screenshots")
            if not 1 <= len(pictures) <= 10:
                problems.append(f"{language} {device}: {len(pictures)} screenshots, 1 to 10 needed")
            names.add(tuple(picture.name for picture in pictures))
            for picture in pictures:
                if jpeg_layout(picture.read_bytes()) != (*size, 3):
                    problems.append(f"{language} {device} {picture.name}: not a {size[0]}x{size[1]} RGB JPEG")
    if len(names) > 1:
        problems.append("the languages or devices do not have the same screenshots")
    return problems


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
    for name in ("review_notes", "beta_review_notes"):
        size = len(read(BASE / f"{name}.txt").encode("utf-8"))
        print(f"{name}: {size}/{REVIEW_NOTES_BYTES} bytes")
        if size > REVIEW_NOTES_BYTES:
            problems.append(f"{name}: {size} bytes, limit {REVIEW_NOTES_BYTES}")
    notes = read(BASE / "review_notes.txt")
    if "--submit" in sys.argv[1:] and re.search(r"\[[A-Z ]+\]", notes):
        problems.append("the review notes still have placeholders")
    problems += check_screenshots()
    for problem in problems:
        print("error:", problem)
    print("ok" if not problems else f"{len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
