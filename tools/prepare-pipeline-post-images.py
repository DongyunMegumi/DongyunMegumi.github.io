# -*- coding: utf-8 -*-
"""准备 Ho渲 整体思路文章的配图。"""
from pathlib import Path

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
SRC = Path('E:/Blender/渲染/Ho渲/心月狐贴图规范图解')
OUT = Path('E:/AI/WorkBuddy/hexo-blog/source/img/character-render-pipeline')
OUT.mkdir(parents=True, exist_ok=True)

JOBS = [
    ('01-cloth', SRC / '01_服装通道.png', 1400),
    ('02-hair', SRC / '02_头发通道.png', 1400),
    ('03-face-eye', SRC / '03_脸与眼睛.png', 1400),
    ('04-tail', SRC / '04_尾巴通道.png', 1200),
]

for name, source, width in JOBS:
    if not source.exists():
        print('缺少', source)
        continue
    image = Image.open(source).convert('RGB')
    if image.width > width:
        image = image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)
    path = OUT / f'{name}.jpg'
    image.save(path, quality=88, optimize=True, progressive=True)
    print(f'{name:14} {image.size[0]}x{image.size[1]:<5} {path.stat().st_size // 1024}KB')
