# -*- coding: utf-8 -*-
"""准备「渲染时怎么用 AI 探索」文章的配图。"""
from pathlib import Path

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
OUT = Path('E:/AI/WorkBuddy/hexo-blog/source/img/character-render-pipeline')
OUT.mkdir(parents=True, exist_ok=True)

JOBS = [
    ('00-nose-compare', Path('E:/AI/Codex_Work/2026-10-21/ban/outputs/鼻子SDF对比/鼻子SDF_反转与端点修正对比.png'), 1500),
    ('01-nose-fixed', Path('E:/AI/Codex_Work/2026-10-21/ban/outputs/鼻子SDF对比/正面光_修正后_4K试帧.png'), 1000),
    ('02-sdf-rba', Path('E:/作品/单子/外包/阂/Ho_SDF适配/T_MuninDefault_Face01_A_SDF_Ho_RBA.png'), 1000),
    ('03-eye-front', Path('E:/作品/单子/外包/阂/Ho_眼睛适配/眼睛材质_正面检查.png'), 1200),
]

for name, source, width in JOBS:
    if not source.exists():
        print('缺少', source.name)
        continue
    image = Image.open(source)
    if image.mode != 'RGB':
        image = image.convert('RGB')
    if image.width > width:
        image = image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)
    path = OUT / f'{name}.jpg'
    image.save(path, quality=88, optimize=True, progressive=True)
    print(f'{name:18} {image.size[0]}x{image.size[1]:<5} {path.stat().st_size // 1024}KB')
