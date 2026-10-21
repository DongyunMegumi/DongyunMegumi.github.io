# -*- coding: utf-8 -*-
"""把插件交付目录里的展示图压成网页能用的尺寸，供 news 文章引用。"""
from pathlib import Path

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
SRC = Path('E:/Blender/渲染/Ho渲/角色贴图生成插件/交付_v0.6.3')
OUT = Path('E:/AI/WorkBuddy/hexo-blog/source/img/hair-hn-hm-plugin')
OUT.mkdir(parents=True, exist_ok=True)

JOBS = [
    ('00-overview', SRC / 'UV控制线与SDF_数据示意.png', 1100),
    ('01-uv-paint', SRC / 'UV控制发簇_局部放大.png', 1400),
    ('02-model', SRC / 'UV手动接管发簇_前后发贴模.png', 1400),
    ('03-hm-rg', SRC / '多角度展示_20261019/HM_RG_四方向对照.png', 1400),
]

for name, source, width in JOBS:
    image = Image.open(source).convert('RGB')
    if image.width > width:
        image = image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)
    path = OUT / f'{name}.jpg'
    image.save(path, quality=88, optimize=True, progressive=True)
    print(f'{name:14} {image.size[0]}x{image.size[1]:<5} {path.stat().st_size // 1024}KB')
