# -*- coding: utf-8 -*-
"""准备「把自己角色接进 NPR 渲染方案」文章的配图。"""
from pathlib import Path

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
BASE = Path('E:/作品/单子/外包/阂')
OUT = Path('E:/AI/WorkBuddy/hexo-blog/source/img/character-render-pipeline')
OUT.mkdir(parents=True, exist_ok=True)

JOBS = [
    ('00-sdf-rba', BASE / 'Ho_SDF适配/T_MuninDefault_Face01_A_SDF_Ho_RBA.png', 1000),
    ('01-sdf-threshold', BASE / 'Ho_SDF适配/T_MuninDefault_Face01_A_SDF_阈值预览.png', 1200),
    ('02-eye-front', BASE / 'Ho_眼睛适配/眼睛材质_正面检查.png', 1300),
    ('03-eye-side', BASE / 'Ho_眼睛适配/眼睛提亮_侧视检查.png', 1300),
]

for name, source, width in JOBS:
    if not source.exists():
        print('缺少', source.name)
        continue
    image = Image.open(source)
    image = image.convert('RGB') if image.mode not in ('RGB',) else image
    if image.width > width:
        image = image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)
    path = OUT / f'{name}.jpg'
    image.save(path, quality=88, optimize=True, progressive=True)
    print(f'{name:18} {image.size[0]}x{image.size[1]:<5} {path.stat().st_size // 1024}KB')
