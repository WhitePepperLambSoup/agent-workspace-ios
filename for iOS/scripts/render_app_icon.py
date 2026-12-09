"""Draws the iOS app icon from the Android adaptive icon (res/drawable/ic_launcher_*.xml).

The Android icon is a 108-unit canvas whose visible part is the central 72 units; iOS shows the
whole square and rounds the corners itself, so the image covers that central part.

Three appearances (iOS 18 and later pick one; iOS 26 also builds its clear and tinted glass icons
from them):
  icon-1024.png         the usual icon, opaque
  icon-1024-dark.png    the mark and its glow on transparency; the system draws the dark backing
  icon-1024-tinted.png  the mark in greys on transparency; the system colours it

    python scripts/render_app_icon.py
"""

from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw

SIZE = 1024
SCALE = 4  # draw larger, then shrink, for smooth edges
VISIBLE = 72.0
OFFSET = (108.0 - VISIBLE) / 2

FOLDER = Path(__file__).resolve().parents[1] / "App" / "Assets.xcassets" / "AppIcon.appiconset"


def to_px(value: float) -> float:
    return (value - OFFSET) * SIZE * SCALE / VISIBLE


def mix(a: tuple[int, ...], b: tuple[int, ...], t: float) -> tuple[int, ...]:
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b))


def render(appearance: str) -> Image.Image:
    big = SIZE * SCALE
    pixels_image = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    pixels = pixels_image.load()
    top, bottom = (0x1B, 0x24, 0x30), (0x0C, 0x11, 0x17)
    glow = (0x2D, 0xD4, 0xBF)
    cx, cy, radius = to_px(54), to_px(61), 30 * SIZE * SCALE / VISIBLE
    if appearance == "any":
        for y in range(big):
            # The background gradient runs over the whole 108-unit canvas.
            unit_y = OFFSET + y / (SIZE * SCALE) * VISIBLE
            row = mix(top, bottom, unit_y / 108)
            for x in range(big):
                d = math.hypot(x - cx, y - cy) / radius
                alpha = max(0.0, 1 - d) * (0x3D / 255)
                pixels[x, y] = (*mix(row, glow, alpha), 255)
    elif appearance == "dark":
        # Only the glow; the system's dark backing shows through the rest.
        for y in range(max(0, int(cy - radius)), min(big, int(cy + radius) + 1)):
            for x in range(max(0, int(cx - radius)), min(big, int(cx + radius) + 1)):
                d = math.hypot(x - cx, y - cy) / radius
                if d < 1:
                    pixels[x, y] = (*glow, round((1 - d) * 0x50))

    draw = ImageDraw.Draw(pixels_image)
    stroke = 7.4 * SIZE * SCALE / VISIBLE
    points = [(to_px(38.5), to_px(73.5)), (to_px(54), to_px(33.5)), (to_px(69.5), to_px(73.5))]
    white = (0xF2, 0xF5, 0xF7, 255) if appearance != "tinted" else (0xFF, 0xFF, 0xFF, 255)
    # Round caps and a round join: stamp the pen along each stroke.
    r = stroke / 2
    for (x0, y0), (x1, y1) in zip(points, points[1:]):
        steps = int(math.hypot(x1 - x0, y1 - y0) / 2) + 1
        for i in range(steps + 1):
            px, py = x0 + (x1 - x0) * i / steps, y0 + (y1 - y0) * i / steps
            draw.ellipse((px - r, py - r, px + r, py + r), fill=white)

    # The crossbar dot: a radial gradient from light teal to teal (greys when tinted, a shade
    # darker than the strokes so it still reads as a separate dot).
    dot_cx, dot_cy, dot_r = to_px(54), to_px(60.5), 4.9 * SIZE * SCALE / VISIBLE
    g_cx, g_cy, g_r = to_px(52.6), to_px(59), 6.4 * SIZE * SCALE / VISIBLE
    if appearance == "tinted":
        inner, outer = (0xB4, 0xB4, 0xB4), (0x80, 0x80, 0x80)
    else:
        inner, outer = (0x9A, 0xF7, 0xE7), (0x2D, 0xD4, 0xBF)
    for y in range(int(dot_cy - dot_r) - 2, int(dot_cy + dot_r) + 3):
        for x in range(int(dot_cx - dot_r) - 2, int(dot_cx + dot_r) + 3):
            if math.hypot(x - dot_cx, y - dot_cy) <= dot_r:
                t = min(1.0, math.hypot(x - g_cx, y - g_cy) / g_r)
                pixels[x, y] = (*mix(inner, outer, t), 255)

    icon = pixels_image.resize((SIZE, SIZE), Image.LANCZOS)
    return icon.convert("RGB") if appearance == "any" else icon  # the usual icon has no transparency


def main() -> None:
    FOLDER.mkdir(parents=True, exist_ok=True)
    for appearance, name in (("any", "icon-1024.png"), ("dark", "icon-1024-dark.png"),
                             ("tinted", "icon-1024-tinted.png")):
        out = FOLDER / name
        render(appearance).save(out, optimize=True)
        print(out, out.stat().st_size)


if __name__ == "__main__":
    main()
