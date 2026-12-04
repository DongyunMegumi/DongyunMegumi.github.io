# -*- coding: utf-8 -*-
"""Generate transparent-background cutout for CHARACTER 03 (char-03.png)."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'source' / 'characters' / 'assets' / 'images' / 'char-03.png'
OUT = ROOT / 'source' / 'characters' / 'assets' / 'images' / 'display' / 'char-03-cutout.png'
KEY = (255, 0, 255)


def cutout_white(path, thresh=14, feather=1.0):
    source = Image.open(path).convert('RGB')
    work = source.copy()
    width, height = work.size
    for corner in [(0, 0), (width - 1, 0), (0, height - 1), (width - 1, height - 1)]:
        ImageDraw.floodfill(work, corner, KEY, thresh=thresh)
    filled = np.all(np.asarray(work) == np.array(KEY), axis=-1)
    alpha = np.where(filled, 0, 255).astype(np.uint8)
    mask = Image.fromarray(alpha, 'L')
    if feather:
        mask = mask.filter(ImageFilter.GaussianBlur(feather))
        mask = Image.fromarray(
            np.where(alpha == 255, np.maximum(np.asarray(mask), 235), np.asarray(mask)).astype(np.uint8),
            'L',
        )
    rgba = source.convert('RGBA')
    rgba.putalpha(mask)
    return rgba, round(float(filled.mean()) * 100, 2)


def main():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    rgba, filled_pct = cutout_white(SRC)
    rgba.save(OUT, optimize=True)
    print(f'Saved {OUT} ({OUT.stat().st_size // 1024} KB), background removed: {filled_pct}%')


if __name__ == '__main__':
    main()
