# -*- coding: utf-8 -*-
"""准备面具与红宝石文章用的配图。"""
from pathlib import Path

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
W = Path('C:/Users/24022/Documents/Codex/2026-09-13/w')
SEL = W / 'outputs' / 'project_selected'
OUT = Path('E:/AI/WorkBuddy/hexo-blog/source/img/gem-mask-uv')
OUT.mkdir(parents=True, exist_ok=True)

JOBS = [
    ('00-mask-uv', W / 'outputs/mask_uv_matched.png', 1400),
    ('01-gem-reference', SEL / '宝石/该模型对应的原画细节贴图.png', 1100),
    ('02-gem-v8', SEL / '宝石/最新UV贴图候选_v8_exact_8192.png', 1400),
    ('03-gem-uv-check', SEL / '宝石/最新UV贴图候选_v8_UV检查.png', 1400),
]

for name, source, width in JOBS:
    if not source.exists():
        print('缺少', source)
        continue
    image = Image.open(source)
    if image.mode in ('RGBA', 'LA', 'P'):
        image = image.convert('RGBA')
    else:
        image = image.convert('RGB')
    if image.width > width:
        image = image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)
    suffix = '.png' if name == '00-mask-uv' else '.jpg'
    path = OUT / f'{name}{suffix}'
    if suffix == '.jpg':
        image.convert('RGB').save(path, quality=90, optimize=True, progressive=True)
    else:
        image.save(path, optimize=True)
    print(f'{name:18} {image.size[0]}x{image.size[1]:<5} {path.stat().st_size // 1024}KB')
