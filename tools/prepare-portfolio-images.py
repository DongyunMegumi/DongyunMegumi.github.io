# -*- coding: utf-8 -*-
"""生成博客 characters 页用的网页版作品图（不压缩原图，只做尺寸适配）。
输出到 source/characters/assets/images/portfolio/。
"""
from pathlib import Path
import json

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'source' / 'characters' / 'assets' / 'images' / 'portfolio'
OUT.mkdir(parents=True, exist_ok=True)

KAITO = Path('E:/AI/Codex_Work/2026-10-21/ban/outputs')
KAITO_VIEWS = KAITO / '用户灯光_逐视角8K/怪盗少女_四视图_原尺寸拼接_17280x7680.png'
KAITO_CLAY = KAITO / 'Blender_四视图4K/怪盗少女_白模_四视图4K_3840x2160.png'
KAITO_WIRE = KAITO / 'Blender_四视图4K/怪盗少女_布线_四视图4K_3840x2160.png'

AKIRA_VIEWS = Path('D:/VCP/工作区/输出/晶_彩色四视图_20261021.png')
AKIRA_CLAY = Path('D:/VCP/工作区/输出/晶_白模四视图_20261021.png')
AKIRA_WIRE = Path('E:/AI/Deepseek_Work/_akira_assets/wire.png')


def save(image, name, quality=88):
    image = image.convert('RGB')
    path = OUT / name
    if name.endswith('.png'):
        image.save(path, optimize=True)
    else:
        image.save(path, quality=quality, optimize=True, progressive=True)
    return path


def resize(image, width):
    if image.width <= width:
        return image
    return image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)


made = {}

# 怪盗少女：正面格裁成竖构图主图
views = Image.open(KAITO_VIEWS)
cell = views.crop((0, 0, views.width // 4, views.height))
made['kaito-main'] = save(resize(cell, 900).convert('RGB'), 'kaito-main.jpg')
made['kaito-views'] = save(resize(views, 3600), 'kaito-views.jpg', quality=92)
made['kaito-clay'] = save(resize(Image.open(KAITO_CLAY), 1400), 'kaito-clay.jpg')
made['kaito-wire'] = save(resize(Image.open(KAITO_WIRE), 3200), 'kaito-wire.jpg', quality=92)

# 晶：同样取正面格
av = Image.open(AKIRA_VIEWS)
acell = av.crop((0, 0, av.width // 4, av.height))
made['akira-main'] = save(resize(acell, 760), 'akira-main.jpg')
made['akira-views'] = save(resize(av, 3600), 'akira-views.jpg', quality=92)
made['akira-clay'] = save(resize(Image.open(AKIRA_CLAY), 1400), 'akira-clay.jpg')
made['akira-wire'] = save(resize(Image.open(AKIRA_WIRE), 1800), 'akira-wire.jpg', quality=92)

print(json.dumps({k: [str(v.relative_to(ROOT)).replace('\\', '/'), v.stat().st_size]
                  for k, v in made.items()}, ensure_ascii=False, indent=1))
