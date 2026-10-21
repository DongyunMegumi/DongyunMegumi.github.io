# -*- coding: utf-8 -*-
"""把两张原画处理成网页卡片用的透明 PNG。
- 怪盗少女原画本身已带 alpha，直接缩放。
- 晶的原画是纯白底，从四角 flood fill 填掉与边缘连通的白色，再羽化边缘，
  这样角色内部的白不会被误删。
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

Image.MAX_IMAGE_PIXELS = None
OUT = Path('E:/AI/WorkBuddy/hexo-blog/portfolio-assets/home/assets')
OUT.mkdir(parents=True, exist_ok=True)
TARGET_W = 1100
KEY = (255, 0, 255)


def cutout_white(path, thresh=20, feather=1.2):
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
        # 保住角色内部：模糊只作用在边沿，内部原本 255 的仍取 255
        mask = Image.fromarray(np.where(alpha == 255, np.maximum(np.asarray(mask), 235), np.asarray(mask)).astype(np.uint8), 'L')
    rgba = source.convert('RGBA')
    rgba.putalpha(mask)
    stats = {
        'filled_ratio': round(float(filled.mean()) * 100, 2),
        'opaque_ratio': round(float((np.asarray(mask) > 200).mean()) * 100, 2),
    }
    return rgba, stats


def save(image, name):
    if image.width > TARGET_W:
        image = image.resize((TARGET_W, round(image.height * TARGET_W / image.width)), Image.LANCZOS)
    path = OUT / name
    image.save(path, optimize=True)
    return path


report = {}

kaito = Image.open('E:/作品/单子/外包/阂/原画.png').convert('RGBA')
report['kaito'] = [str(save(kaito, 'kaito-concept.png'))]

akira, stats = cutout_white('E:/AI/Deepseek_Work/_akira_assets/concept.png')
report['akira'] = [str(save(akira, 'akira-concept.png')), stats]

for name, info in report.items():
    path = Path(info[0])
    print(name, path.name, path.stat().st_size // 1024, 'KB', info[1] if len(info) > 1 else '')
