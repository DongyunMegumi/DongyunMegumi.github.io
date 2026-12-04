# -*- coding: utf-8 -*-
"""用 Sumi 案例页的版式，生成怪盗少女和晶的详情页（不含 three.js 模型预览）。
输出 preview/portfolio-case/models/<slug>.html，由 tools/build-portfolio.cjs
构建到 /models/<slug>/。
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'preview' / 'portfolio-case' / 'models'

CASES = [
    {
        'slug': 'kaitou-shoujo',
        'tex_folder': 'kaito',
        'name': '怪盗少女',
        'sub': 'KAITOU SHOUJO',
        'type': 'Character Modeling · Texture · Lighting',
        'badge': '游戏精度模型',
        'meta': '基于原画参考的整角色 3D 制作',
        'art': '/home/assets/kaito-concept.png',
        'art_large': '/home/assets/large/kaito-concept-large.png',
        'art_alt': '怪盗少女角色原画',
        'credit': '原画参考：用户提供',
        'heading': '从原画到 Unity 渲染。',
        'details': [
            ('/characters/assets/images/portfolio/kaito-views.jpg', '四视图', 'Four views', '/home/assets/large/kaito-views-large.jpg'),
            ('/characters/assets/images/portfolio/kaito-clay.jpg', '白模', 'Clay render', '/home/assets/large/kaito-clay-large.jpg'),
            ('/characters/assets/images/portfolio/kaito-wire.jpg', '布线', 'Wireframe', '/home/assets/large/kaito-wire-large.jpg'),
        ],
        'tech': [('三角面', '100,575'), ('顶点', '53,249'), ('UV', '4 套'), ('软件', 'Blender / Unity')],
        'motion': ('kaito-motion', '80 秒', '4K 竖屏转 1080p'),
        'textures': [
            ('衣服', 'BODY', ['body_base', 'body_normal', 'body_ao', 'body_rough', 'body_metal']),
            ('头发', 'HAIR', ['hair_back', 'hair_front', 'hair_normal_b', 'hair_normal_a']),
            ('面部', 'FACE', ['face', 'face_sdf']),
        ],
    },
    {
        'slug': 'akira',
        'tex_folder': 'akira',
        'name': '晶',
        'sub': 'AKIRA',
        'type': 'Character Modeling · Texture · NPR',
        'badge': '游戏精度模型',
        'meta': '《公主连结》角色设定的卡通渲染',
        'art': '/home/assets/akira-concept.png',
        'art_large': '/home/assets/large/akira-concept-large.png',
        'art_alt': '晶角色原画',
        'credit': '原画：《公主连结》角色设定',
        'heading': '二次元卡通渲染的一步步。',
        'details': [
            ('/characters/assets/images/portfolio/akira-views.jpg', '四视图', 'Four views', '/home/assets/large/akira-views-large.jpg'),
            ('/characters/assets/images/portfolio/akira-clay.jpg', '白模', 'Clay render', '/home/assets/large/akira-clay-large.jpg'),
            ('/characters/assets/images/portfolio/akira-wire.jpg', '布线', 'Wireframe', '/home/assets/large/akira-wire-large.jpg'),
        ],
        'tech': [('三角面', '40,948'), ('UV', '身体 / 服装 / 头发 / 面部'), ('软件', 'Blender 5.2'), ('风格', '二次元卡通')],
        'motion': ('akira-motion', '17 秒', '1080p 转 1280×720'),
        'model': True,
        'textures': [
            ('衣服', 'CLOTHES_01', ['body01_d', 'body01_n', 'FTM_01', 'RGID_01', 'Matcap_D', 'Matcap']),
            ('外套', 'CLOTHES_02', ['body02_d', 'body02_n', 'FTM_02', 'RGID_02']),
            ('头发', 'HAIR', ['Hair_D', 'Hair_FTM', 'Hair_HM', 'Hair_HN']),
            ('面部', 'FACE', ['Face', 'Face_HET', 'Face_ID']),
        ],
    },
]

VIEWER_HEAD = '''  <script type="importmap">
    {"imports":{"three":"/vendor/three/build/three.module.js","three/addons/":"/vendor/three/examples/jsm/"}}
  </script>
  <script type="module" src="/akira-viewer.js"></script>'''

# 与 Sumi 页一致：模式 tab + 画布 + 白模/贴图对比层 + 底部工具条，只在有可旋转模型的角色上出现。
SHOWCASE_BAR = '''      <div class="showcase-bar">
        <div class="mode-tabs" role="tablist" aria-label="展示模式">
          <button id="mode-pair" role="tab" aria-selected="true" aria-controls="showcasePanel" data-mode="pair">立绘与模型</button>
          <button id="mode-compare" role="tab" aria-selected="false" aria-controls="showcasePanel" tabindex="-1" data-mode="compare">白模与贴图</button>
        </div>
      </div>'''

MODEL_FIGURE = '''        <div class="model-figure">
          <div class="stage-caption"><span>02</span><span id="modelCaption">3D 模型 · base color</span><span class="model-live" id="liveLabel" hidden><span aria-hidden="true"></span>实时</span></div>
          <div class="model-canvas" id="modelCanvas">
            <div class="load-state" id="loadState" role="status"><span class="loading-ring" aria-hidden="true"></span><span id="loadText">正在加载模型</span><progress id="loadProgress" max="100" value="0" aria-label="模型加载进度"></progress><button id="retryModel" hidden>重新加载</button></div>
            <div class="comparison-overlay" id="comparisonOverlay" hidden>
              <span class="compare-label clay-label">白模</span><span class="compare-label texture-label">基础贴图</span>
              <div class="split-line" id="splitLine"><span class="split-grip" aria-hidden="true"><i data-lucide="move-horizontal"></i></span></div>
            </div>
          </div>
          <div class="model-bottom-bar">
            <input id="splitRange" type="range" min="0" max="100" value="50" aria-label="白模与贴图分界线" aria-valuetext="白模 50%，贴图 50%" hidden>
            <div class="model-tools" role="group" aria-label="模型操作">
              <button class="icon-button" id="autoRotate" title="自动旋转" aria-label="自动旋转" aria-pressed="false" disabled><i data-lucide="rotate-3d" aria-hidden="true"></i></button>
              <button class="icon-button" id="resetView" title="恢复正面视角" aria-label="恢复正面视角" disabled><i data-lucide="rotate-ccw" aria-hidden="true"></i></button>
              <button class="icon-button" id="fullscreen" title="全屏查看模型" aria-label="全屏查看模型" aria-pressed="false" disabled><i data-lucide="maximize" aria-hidden="true"></i></button>
            </div>
          </div>
        </div>'''

TEMPLATE = '''<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="{name}：{meta}，{type}。">
  <title>{name} | 東雲 MEGUMI</title>
  <link rel="icon" type="image/png" href="/img/favicon.png">
  <link rel="stylesheet" href="/style.css">
  <link rel="stylesheet" href="/home/brand.css">
  <link rel="stylesheet" href="/home/type.css">
  <link rel="stylesheet" href="/models/case.css">
  <script src="/characters/assets/vendor/lucide.min.js" defer></script>
{viewer_head}
</head>
<body>
  <a class="skip-link" href="#showcase">跳转到作品</a>
  <header class="site-header wrap">
    <a class="brand brand-logo" href="/" aria-label="東雲 Megumi 首页"><img class="brand-image" data-brand="light" src="/home/assets/brand.png" alt="東雲 Megumi" width="2076" height="758"></a>
    <nav class="desktop-nav" aria-label="站点导航">
      <a href="/models/" aria-current="page">MODELS</a>
      <a href="/news/">NEWS</a>
      <a href="/about/">ABOUT</a>
      <a href="/archive/">ARCHIVE</a>
      <a class="nav-contact" href="/commission/">CONTACT<i data-lucide="arrow-up-right" aria-hidden="true"></i></a>
    </nav>
  </header>

  <main>
    <section class="case-heading wrap" data-scroll-reveal>
      <div class="breadcrumb"><a href="/">首页</a><span aria-hidden="true">/</span><a href="/models/">模型总览</a><span aria-hidden="true">/</span><span>{name}</span></div>
      <div class="title-row"><div><h1 id="caseTitle">{name}<span>{sub}</span></h1><p class="project-type">{type}</p></div><span class="local-label">{badge}</span></div>
    </section>

    <section class="showcase wrap" id="showcase" aria-label="角色立绘">
{showcase_bar}
      <div class="showcase-panel {panel_class}" id="showcasePanel"{panel_attrs}>
        <figure class="reference-figure">
          <figcaption class="stage-caption"><span>01</span> 角色原画 <button class="icon-button" id="openReference" title="查看完整原画" aria-label="查看完整原画"><i data-lucide="expand" aria-hidden="true"></i></button></figcaption>
          <div class="reference-crop{art_class}"><img id="referenceImage" src="{art}" alt="{art_alt}" fetchpriority="high"></div>
        </figure>
{model_figure}
      </div>
      <div class="case-caption"><p>Model <span>Megumi</span></p><p>Reference <span>{credit}</span></p><a href="#details">模型信息<i data-lucide="arrow-down-right" aria-hidden="true"></i></a></div>
    </section>

    <section class="detail-section wrap" id="details" aria-labelledby="detailsTitle">
      <div class="section-heading"><p class="section-number">01 / DETAILS</p><h2 id="detailsTitle">{heading}</h2></div>
      <div class="detail-grid">
{detail_items}
      </div>
      <details class="model-details" id="modelDetails"><summary>模型信息<i data-lucide="plus" aria-hidden="true"></i></summary><dl>
{tech_items}
      </dl></details>
    </section>

    <section class="texture-section wrap" id="textures" aria-labelledby="texturesTitle">
      <div class="section-heading"><p class="section-number">02 / TEXTURES</p><h2 id="texturesTitle">贴图分解</h2></div>
      <div class="texture-groups">
{texture_groups}
      </div>
    </section>

    <section class="motion-section wrap" id="motion" aria-labelledby="motionTitle">
      <div class="motion-heading">
        <p class="section-number">03 / MOTION</p>
        <h2 id="motionTitle">动态展示</h2>
        <p class="motion-name">{name}<span>{sub}</span></p>
        <dl class="motion-meta">
          <div><dt>时长</dt><dd>{duration}</dd></div>
          <div><dt>画面</dt><dd>{spec}</dd></div>
          <div><dt>模型</dt><dd>Megumi</dd></div>
        </dl>
      </div>
      <figure class="motion-figure">
        <div class="motion-stage video-stage">
          <video id="motionVideo" poster="/home/assets/motion/{motion}.jpg" controls muted loop playsinline preload="none">
            <source src="/home/assets/motion/{motion}.mp4" type="video/mp4">
            你的浏览器不支持内嵌视频播放。
          </video>
        </div>
        <figcaption class="motion-caption"><span>{name} · Motion</span><div class="motion-tools"><button class="icon-button" id="motionExpand" title="放大观看" aria-label="放大观看"><i data-lucide="expand" aria-hidden="true"></i></button></div></figcaption>
      </figure>
    </section>

    <section class="works-section" id="works" aria-labelledby="worksTitle">
      <div class="wrap section-heading"><p class="section-number">04 / COLLECTION</p><h2 id="worksTitle">模型总览</h2></div>
      <div class="wrap work-status"><span>{name} / 角色作品</span><a href="/models/">返回模型总览<i data-lucide="arrow-up-left" aria-hidden="true"></i></a></div>
    </section>

    <section class="contact-section wrap" aria-labelledby="contactTitle"><p>COMMISSION</p><h2 id="contactTitle">让你的角色，走出画面。</h2><a href="https://vgen.co/DongyunMegumi" target="_blank" rel="noopener">联系委托<i data-lucide="arrow-up-right" aria-hidden="true"></i></a></section>
  </main>

  <footer class="site-footer wrap"><a href="/" class="footer-brand">東雲 MEGUMI</a><span>© 2026 Megumi</span><a href="/commission/">委托说明<i data-lucide="arrow-up-right" aria-hidden="true"></i></a></footer>

  <dialog id="referenceDialog" aria-label="{name} 完整原画"><button class="icon-button close-dialog" id="closeReference" title="关闭原画" aria-label="关闭原画"><i data-lucide="x" aria-hidden="true"></i></button><img id="referenceLarge" data-large="{art_large}" alt="{art_alt}"><p>{name} · Character reference</p></dialog>

  <dialog id="imageDialog" aria-label="放大查看细节图"><button class="icon-button close-dialog" id="closeImage" title="关闭" aria-label="关闭"><i data-lucide="x" aria-hidden="true"></i></button><img id="imageLarge" alt=""><p id="imageCaption"></p></dialog>

  <dialog id="motionVideoDialog" aria-label="{name} 动态展示放大"><button class="icon-button close-dialog" id="closeMotionVideo" title="关闭" aria-label="关闭"><i data-lucide="x" aria-hidden="true"></i></button><video id="motionVideoLarge" controls muted loop playsinline></video><p>{name} · Motion</p></dialog>

  <script>
    const dialog = document.getElementById('referenceDialog');
    const referenceLarge = document.getElementById('referenceLarge');
    // 高清图只在点击时才请求，页面本身不加载。
    document.getElementById('openReference').addEventListener('click', () => {{
      if (!referenceLarge.getAttribute('src')) referenceLarge.setAttribute('src', referenceLarge.dataset.large);
      dialog.showModal();
    }});
    document.getElementById('closeReference').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {{ if (event.target === dialog) dialog.close(); }});

    const imageDialog = document.getElementById('imageDialog');
    const imageLarge = document.getElementById('imageLarge');
    document.querySelectorAll('.detail-item[data-large]').forEach((figure) => {{
      figure.querySelector('.detail-picture').addEventListener('click', () => {{
        imageLarge.setAttribute('src', figure.dataset.large);
        document.getElementById('imageCaption').textContent = figure.dataset.caption || '';
        imageDialog.showModal();
      }});
    }});
    document.getElementById('closeImage').addEventListener('click', () => imageDialog.close());
    imageDialog.addEventListener('click', (event) => {{ if (event.target === imageDialog) imageDialog.close(); }});

    // 放大观看用 dialog 而不是全屏：inline 视频 preload=none，全屏时容易只停在封面帧。
    const motionVideo = document.getElementById('motionVideo');
    const motionDialog = document.getElementById('motionVideoDialog');
    const motionLarge = document.getElementById('motionVideoLarge');
    const motionSource = motionVideo.querySelector('source').getAttribute('src');
    document.getElementById('motionExpand').addEventListener('click', () => {{
      if (!motionLarge.getAttribute('src')) motionLarge.setAttribute('src', motionSource);
      motionDialog.showModal();
      motionLarge.currentTime = 0;
      motionLarge.play().catch(() => {{}});
    }});
    document.getElementById('closeMotionVideo').addEventListener('click', () => motionDialog.close());
    motionDialog.addEventListener('close', () => motionLarge.pause());
    motionDialog.addEventListener('click', (event) => {{ if (event.target === motionDialog) motionDialog.close(); }});
    // 页面内播放器首次点击时补上进度条时间，避免只有 poster 帧。
    motionVideo.addEventListener('play', () => {{}}, {{ once: true }});
  </script>
</body>
</html>
'''

DETAIL_ITEM = '''        <figure class="detail-item" data-large="{large}" data-caption="{name} · {en}"><button class="detail-picture" type="button" aria-label="放大查看{name}"><img src="{src}" alt="{name}" loading="lazy"></button><figcaption class="detail-title">{name}<span>{en}</span></figcaption></figure>'''
TECH_ITEM = '''        <div><dt>{key}</dt><dd>{value}</dd></div>'''
TEXTURE_GROUP = '''        <div class="texture-group">
          <p class="texture-group-name">{cn}<small>{en}</small></p>
          <ul class="texture-list">
{items}
          </ul>
        </div>'''
TEXTURE_ITEM = '''            <li><img src="/home/assets/textures/{folder}/{key}.jpg" alt="{key}" loading="lazy"><span>{key}</span></li>'''

for case in CASES:
    texture_groups = '\n'.join(
        TEXTURE_GROUP.format(
            cn=cn, en=en,
            items='\n'.join(TEXTURE_ITEM.format(folder=case['tex_folder'], key=key) for key in keys),
        )
        for cn, en, keys in case['textures']
    )
    html = TEMPLATE.format(
        detail_items='\n'.join(DETAIL_ITEM.format(src=s, name=n, en=en, large=l) for s, n, en, l in case['details']),
        tech_items='\n'.join(TECH_ITEM.format(key=k, value=v) for k, v in case['tech']),
        texture_groups=texture_groups,
        motion=case['motion'][0], duration=case['motion'][1], spec=case['motion'][2],
        panel_class='duo' if case.get('model') else 'solo',
        panel_attrs=' data-mode="pair"' if case.get('model') else '',
        art_class=' full' if case.get('model') else '',
        viewer_head=VIEWER_HEAD if case.get('model') else '''  <script type="module">
    import { setupScrollReveal } from '/scroll-reveal.js';
    import { prepareBrand } from '/home/brand.js';
    setupScrollReveal();
    prepareBrand();
    window.lucide?.createIcons();
    window.addEventListener('load', () => window.lucide?.createIcons(), { once: true });
  </script>''',
        showcase_bar=SHOWCASE_BAR if case.get('model') else '',
        model_figure=MODEL_FIGURE if case.get('model') else '',
        **{k: case[k] for k in ('name', 'sub', 'type', 'badge', 'meta', 'art', 'art_alt', 'credit', 'heading', 'art_large')},
    )
    path = OUT / (case['slug'] + '.html')
    path.write_text(html, encoding='utf-8')
    print('written', path.relative_to(ROOT))
