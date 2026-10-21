# -*- coding: utf-8 -*-
"""生成「点击放大」用的高清图（页面内仍用压缩版，两者分开）。
四视图 4800 宽、线框/白模保持原始像素或按需缩到浏览器能吃下的尺寸、原画 1800 宽。
"""
from pathlib import Path

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
ROOT = Path('E:/AI/WorkBuddy/hexo-blog')
OUT = ROOT / 'portfolio-assets' / 'home' / 'assets' / 'large'
OUT.mkdir(parents=True, exist_ok=True)

KAITO = Path('E:/AI/Codex_Work/2026-10-21/ban/outputs')
AKIRA_VIEWS = Path('D:/VCP/工作区/输出/晶_彩色四视图_20261021.png')
AKIRA_CLAY = Path('D:/VCP/工作区/输出/晶_白模四视图_20261021.png')
AKIRA_WIRE = Path('E:/AI/Deepseek_Work/_akira_assets/wire.png')

JOBS = [
    ('kaito-views', KAITO / '用户灯光_逐视角8K/怪盗少女_四视图_原尺寸拼接_17280x7680.png', 4800, 94),
    ('kaito-clay', KAITO / 'Blender_四视图4K/怪盗少女_白模_四视图4K_3840x2160.png', 2400, 94),
    ('kaito-wire', KAITO / 'Blender_四视图4K/怪盗少女_布线_四视图4K_3840x2160.png', 3840, 94),
    ('akira-views', AKIRA_VIEWS, 4800, 94),
    ('akira-clay', AKIRA_CLAY, 2400, 94),
    ('akira-wire', AKIRA_WIRE, 1859, 94),
]

total = 0
for name, source, width, quality in JOBS:
    image = Image.open(source).convert('RGB')
    if image.width > width:
        image = image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)
    path = OUT / f'{name}-large.jpg'
    image.save(path, quality=quality, optimize=True, progressive=True)
    kb = path.stat().st_size // 1024
    total += kb
    print(f'{name:14} {image.size[0]}x{image.size[1]:<6} {kb}KB')

# 原画保持透明，用 PNG
for name, source, width in [
    ('kaito-concept', Path('E:/作品/单子/外包/阂/原画.png'), 1800),
    ('akira-concept', Path('E:/AI/Deepseek_Work/_akira_assets/concept.png'), 1600),
]:
    image = Image.open(source).convert('RGBA')
    if image.width > width:
        image = image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)
    path = OUT / f'{name}-large.png'
    image.save(path, optimize=True)
    kb = path.stat().st_size // 1024
    total += kb
    print(f'{name:14} {image.size[0]}x{image.size[1]:<6} {kb}KB (png)')

print(f'合计 {total}KB / {total/1024:.1f}MB')
