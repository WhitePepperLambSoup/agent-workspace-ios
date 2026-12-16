"""Saves the screenshots as opaque RGB PNGs (App Store Connect refuses an alpha channel).

    python3 flatten.py <folder>      (needs Pillow)
"""

from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image

SIZES = {(1320, 2868): "iphone", (2064, 2752): "ipad"}


def main() -> int:
    wrong = 0
    for path in sorted(Path(sys.argv[1]).rglob("*.png")):
        with Image.open(path) as picture:
            size = picture.size
            opaque = Image.new("RGB", size, "white")
            rgba = picture.convert("RGBA")
            opaque.paste(rgba, mask=rgba.getchannel("A"))
        opaque.save(path, optimize=True)
        known = SIZES.get(size)
        wrong += known is None
        print(f"{path.relative_to(sys.argv[1]).as_posix()}: {size[0]}x{size[1]} {known or 'NOT A STORE SIZE'}")
    return 1 if wrong else 0


if __name__ == "__main__":
    sys.exit(main())
