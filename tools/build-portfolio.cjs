const fs = require('node:fs');
const crypto = require('node:crypto');
const path = require('node:path');
const frontMatter = require('hexo-front-matter');
const { marked } = require('marked');

const root = path.resolve(__dirname, '..');
const preview = path.join(root, 'preview/portfolio-case');
const output = path.join(root, 'public');
const read = relative => fs.readFileSync(path.join(preview, relative), 'utf8');
// 每个可旋转预览的模型都有一份加密配置；客户端拿到的 key 是公开的，只用于防盗链层面的威慑。
const MODEL_CONFIG_FILES = { sumi: 'model-view.json', akira: 'akira-model-view.json' };
const modelConfigs = {};
for (const [name, file] of Object.entries(MODEL_CONFIG_FILES)) {
  const config = JSON.parse(fs.readFileSync(path.join(root, 'portfolio-assets', file), 'utf8'));
  const expected = new RegExp(`^/asset/${name}-display\\.[a-f0-9]{16}\\.enc$`);
  if (config.version !== 1 || config.algorithm !== 'AES-GCM' || !expected.test(config.url) || Buffer.from(config.key, 'base64').length !== 32) {
    throw new Error(`Invalid encrypted model configuration: ${name}`);
  }
  const cipher = fs.readFileSync(path.join(root, 'portfolio-assets', config.url.slice(1)));
  if (cipher.length !== config.bytes || crypto.createHash('sha256').update(cipher).digest('hex') !== config.sha256) {
    throw new Error(`Encrypted model file and display configuration do not match: ${name}`);
  }
  modelConfigs[name] = config;
}

function write(relative, content) {
  const destination = path.join(output, relative);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, content);
}

const pages = {
  'index.html': 'home/frame.html',
  'home/index.html': 'home/frame.html',
  'models/index.html': 'models/index.html',
  'models/sumi/index.html': 'index.html',
  'models/kaitou-shoujo/index.html': 'models/kaitou-shoujo.html',
  'models/akira/index.html': 'models/akira.html',
  'commission/index.html': 'commission/index.html',
  'commission/apply/index.html': 'commission/apply/index.html',
  'news/index.html': 'home/news.html',
  'about/index.html': 'home/about.html',
  'archive/index.html': 'home/archive.html',
  'home/journal/index.html': 'home/journal.html'
};
const fragments = {
  '<!-- MODEL_COLLECTION -->': read('models/collection.html'),
  '<!-- PAGE_HEADER -->': read('home/page-header.html'),
  '<!-- PAGE_FOOTER -->': read('home/page-footer.html')
};
const MODEL_PAGES = { 'models/sumi/index.html': 'sumi', 'models/akira/index.html': 'akira' };
for (const [destination, source] of Object.entries(pages)) {
  let html = read(source).replace(/\s*<meta name="robots" content="noindex,\s*nofollow"\s*\/?>/g, '');
  for (const [marker, fragment] of Object.entries(fragments)) html = html.replaceAll(marker, fragment);
  const modelName = MODEL_PAGES[destination];
  if (modelName) {
    const config = JSON.stringify(modelConfigs[modelName]).replaceAll('<', '\\u003c');
    html = html.replace('<body>', `<body data-model-storage="encrypted">\n  <script id="modelAccess" type="application/json">${config}</script>`);
    if (modelName === 'sumi') {
      html = html.replace('本地测试案例', 'VTuber / 角色模型')
        .replace('网页测试格式', '网页展示格式').replace('VRM 0.x', 'GLB');
    }
  }
  const canonical = 'https://dongyunmegumi.github.io/' + destination.replace(/index\.html$/, '');
  html = html.replace('</head>', `  <link rel="canonical" href="${canonical}">\n</head>`);
  write(destination, html);
}
const files = [
  'style.css', 'viewer.js', 'model-crypto.js', 'scroll-reveal.js', 'akira-viewer.js',
  'home/style.css', 'home/frame.css', 'home/frame.js', 'home/brand.css', 'home/brand.js',
  'home/type.css', 'home/clipboard.js', 'home/pages.css', 'home/pages.js', 'home/journal.js',
  'home/fonts/jost.woff2', 'home/fonts/noto-sans-jp.woff2', 'home/fonts/noto-sans-sc.woff2',
  'models/style.css', 'models/models.js', 'models/collection.js', 'models/case.css',
  'models/nameplate-top.svg', 'models/nameplate-bottom.svg', 'models/portrait-panel.svg', 'models/portrait-art-mask.svg',
  'commission/style.css', 'commission/commission.js', 'commission/apply/apply.js'
];
for (const file of files) write(file, fs.readFileSync(path.join(preview, file)));

// Only these reviewed display assets are published; never copy the preview's local directory.
const assets = [
  'home/assets/header-art.jpg', 'home/assets/about-portrait.jpg', 'home/assets/brand.png',
  'home/assets/sumi-full.png', 'home/assets/sumi-portrait.png', 'home/assets/sumi-clay.png',
  'home/assets/kaito-concept.png', 'home/assets/akira-concept.png',
  'home/assets/textures/kaito/', 'home/assets/textures/akira/',
  'home/assets/large/',
  'home/assets/motion/',
  'asset/reference.png', 'asset/motion.gif', 'asset/matcap.png',
  ...Object.values(modelConfigs).map(config => config.url.slice(1))
];
// A trailing slash means a whole directory of reviewed display assets.
for (const file of assets) {
  const source = path.join(root, 'portfolio-assets', file);
  if (file.endsWith('/')) fs.cpSync(source, path.join(output, file), { recursive: true });
  else write(file, fs.readFileSync(source));
}
// 重新加密后哈希会变，把不再被配置引用的旧加密模型删掉，避免遗留大文件。
const keepCiphers = new Set(Object.values(modelConfigs).map(config => path.basename(config.url)));
const assetDir = path.join(output, 'asset');
for (const file of fs.readdirSync(assetDir)) {
  if (/-display\.[a-f0-9]{16}\.enc$/.test(file) && !keepCiphers.has(file)) {
    fs.rmSync(path.join(assetDir, file));
    console.log(`Removed stale encrypted model: ${file}`);
  }
}
// Retire the old plain model endpoint on incremental builds as well as clean builds.
for (const file of ['asset/sumi-display.glb', 'asset/model.vrm']) fs.rmSync(path.join(output, file), { force: true });

const vendor = path.join(preview, 'node_modules');
for (const directory of ['build', 'examples/jsm']) {
  fs.cpSync(path.join(vendor, 'three', directory), path.join(output, 'vendor/three', directory), { recursive: true });
}
write('vendor/three-vrm.js', fs.readFileSync(path.join(vendor, '@pixiv/three-vrm/lib/three-vrm.module.min.js')));
write('vendor/three/LICENSE', fs.readFileSync(path.join(vendor, 'three/LICENSE')));
write('vendor/three-vrm-LICENSE', fs.readFileSync(path.join(vendor, '@pixiv/three-vrm/LICENSE')));
for (const slug of ['hello-portfolio', 'blender-bmesh-free', 'xin-yue-hu-texture-model-guide', 'hair-hn-hm-plugin', 'gem-mask-uv-texture', 'character-render-pipeline']) {
  const article = frontMatter.parse(fs.readFileSync(path.join(root, 'source/_posts', slug + '.md'), 'utf8').replace(/\r\n/g, '\n'));
  const date = new Date(article.date).toISOString().slice(0, 10).replaceAll('-', '.');
  write(`home/post/${slug}.json`, JSON.stringify({ title: article.title, date, html: marked.parse(article._content) }));
}
write('.nojekyll', '');
function assertNoPlainModels(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) assertNoPlainModels(file);
    else if (/\.(glb|gltf|vrm|fbx|blend)$/i.test(entry.name)) {
      throw new Error(`Plain model must not be published: ${path.relative(output, file)}`);
    }
  }
}
assertNoPlainModels(output);
console.log(`Published ${Object.keys(pages).length} portfolio pages with an encrypted display model; no plain model endpoint.`);
