"""Writes the sample files the store screenshots' tasks work on (made-up figures and a made-up meeting).

    python3 make_samples.py <zh-Hans|en-US> <folder>

The same arguments always give the same files: the recorded replies quote their numbers.
"""

from __future__ import annotations

import csv
import random
import sys
from datetime import date, timedelta
from pathlib import Path

CSV_NAME = {"zh-Hans": "咖啡店销售.csv", "en-US": "cafe-sales.csv"}
NOTES_NAME = {"zh-Hans": "会议记录.txt", "en-US": "meeting-transcript.txt"}
HEADER = {"zh-Hans": ["日期", "品类", "杯数", "销售额"], "en-US": ["date", "category", "units", "revenue"]}
# category: (first day's units, units gained per day, price)
CATEGORIES = {
    "zh-Hans": {"拿铁": (62, 0.16, 26), "美式": (55, 0.02, 20), "手冲": (14, 0.12, 36), "果汁": (38, -0.12, 22)},
    "en-US": {"Latte": (62, 0.16, 5.2), "Americano": (55, 0.02, 4.0), "Pour-over": (14, 0.12, 6.8), "Juice": (38, -0.12, 4.6)},
}
NOTES = {
    "zh-Hans": """产品周会 录音转写
时间：11 月 18 日 14:00 到 14:35

林：先过一下新版预约页的进度。
周：页面做完了，现在剩取消预约的流程，周四能提测。
林：取消以后名额要马上放出来，上次就是这里被投诉的。
周：好，我把这条加到测试用例里。
何：短信提醒那边，供应商要我们先报模板，审核大概三个工作日。
林：那模板今天就得定。何，你下班前发一版给我看。
何：可以。另外短信单价涨了，从五分到六分，一个月大概多八百块。
林：这个我去跟财务说，先按涨价后的算。
周：还有一个问题，老客户的手机号有一部分是空的，发不了短信。
何：我导一份名单出来，大概两百多个，让门店打电话补。
林：行，名单周三前给到门店。
周：上线时间还是 12 月 1 号吗？
林：对，1 号上午先开两家店，没问题的话 4 号全部开。
何：那我 28 号前把操作说明写好，发给店长。
林：好。下周会改到周二上午十点，周三我出差。
""",
    "en-US": """Product weekly, recording transcript
November 18, 2:00 to 2:35 pm

Lin: Let's start with the new booking page.
Joe: The page is done. What's left is cancelling a booking. It goes to testing on Thursday.
Lin: When someone cancels, the slot has to open up right away. That's what people complained about last time.
Joe: Okay, I'll add that to the test cases.
Hana: For the text reminders, the provider wants our template first. Approval takes about three working days.
Lin: Then the template has to be settled today. Hana, send me a draft before you leave.
Hana: Will do. The price per message also went up, from 5 to 6 cents. That's about 120 dollars more a month.
Lin: I'll tell finance. Use the new price for now.
Joe: One more thing: some of our older customers have no phone number on file, so they won't get a text.
Hana: I'll export a list, a bit over two hundred people, and the shops can call them.
Lin: Fine. The shops need that list by Wednesday.
Joe: Are we still going live on December 1?
Lin: Yes. Two shops on the morning of the 1st, and all of them on the 4th if it goes well.
Hana: Then I'll write the instructions by the 28th and send them to the shop managers.
Lin: Good. Next week's meeting moves to Tuesday at 10 am, I'm travelling on Wednesday.
""",
}


def main() -> None:
    language, folder = sys.argv[1], Path(sys.argv[2])
    folder.mkdir(parents=True, exist_ok=True)
    numbers = random.Random(20261101)
    first = date(2026, 6, 1)
    with (folder / CSV_NAME[language]).open("w", encoding="utf-8", newline="") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow(HEADER[language])
        for day in range(183):  # June to November
            when = first + timedelta(days=day)
            busy = 1.28 if when.weekday() >= 5 else 1.0
            for category, (start, gain, price) in CATEGORIES[language].items():
                units = max(1, round((start + gain * day) * busy * numbers.uniform(0.86, 1.14)))
                writer.writerow([when.isoformat(), category, units, round(units * price, 2)])
    (folder / NOTES_NAME[language]).write_text(NOTES[language], encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
