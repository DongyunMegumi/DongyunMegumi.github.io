// 晶的模型预览。交互与 Sumi 页的 viewer.js 保持一致：
// 「立绘与模型 / 白模与贴图」两个模式 tab、拖拽分界线做白模↔贴图对比、
// 自动旋转、恢复正面、全屏、加载进度。
// 与 Sumi 的区别只是不绑定立绘视角切换、动态 GIF 和细节截图（晶这些由页面上的图片承担）。
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { loadEncryptedModel } from '/model-crypto.js';

const $ = id => document.getElementById(id);
const viewport = $('modelCanvas');
if (!viewport) throw new Error('modelCanvas missing');

const state = { mode: 'pair', split: 50, ready: false, rotating: false, loading: false };
let renderer, camera, controls, scene, records = [], home = null, matcap = null, frameRequest = 0;

const panel = $('showcasePanel');
const modeButtons = [...document.querySelectorAll('[data-mode][role="tab"]')];
const loadState = $('loadState');
const progress = $('loadProgress');
const retryButton = $('retryModel');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// ---------- 材质变体：贴图版与白模版 ----------
function materialVariants(original, matcapTexture) {
  const map = original.map || null;
  if (map) map.colorSpace = THREE.SRGBColorSpace;
  const common = {
    map,
    color: 0xffffff,
    side: original.side ?? THREE.FrontSide,
    transparent: original.transparent,
    opacity: original.opacity,
    alphaTest: original.alphaTest,
    depthWrite: original.depthWrite,
  };
  const base = new THREE.MeshBasicMaterial(common);
  const clay = new THREE.MeshMatcapMaterial({ ...common, matcap: matcapTexture });
  // 白模只借贴图的 alpha（睫毛、镂空），RGB 全部压成白色。
  clay.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <map_fragment>',
      '#include <map_fragment>\n  diffuseColor.rgb = vec3(1.0);',
    );
  };
  clay.customProgramCacheKey = () => 'akira-clay-v1';
  return { base, clay };
}

function applyMaterials(kind) {
  for (const record of records) record.mesh.material = record[kind];
}

// ---------- 渲染 ----------
function renderScene() {
  if (!state.ready) return;
  renderer.setScissorTest(false);
  renderer.clear();
  if (state.mode === 'compare') {
    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    const split = Math.round((width * state.split) / 100);
    renderer.setScissorTest(true);
    applyMaterials('clay');
    if (split > 0) {
      renderer.setScissor(0, 0, split, height);
      renderer.render(scene, camera);
    }
    applyMaterials('base');
    if (split < width) {
      renderer.setScissor(split, 0, width - split, height);
      renderer.render(scene, camera);
    }
    renderer.setScissorTest(false);
    applyMaterials('base');
  } else {
    applyMaterials('base');
    renderer.render(scene, camera);
  }
}

function animate() {
  frameRequest = 0;
  controls.autoRotate = state.rotating;
  controls.update();
  renderScene();
}

function requestFrame() {
  if (frameRequest || document.hidden) return;
  frameRequest = requestAnimationFrame(animate);
}

// ---------- 模式与分界线 ----------
function setMode(mode, updateUrl = true) {
  state.mode = mode;
  panel.dataset.mode = mode;
  modeButtons.forEach(button => {
    const selected = button.dataset.mode === mode;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  $('comparisonOverlay').hidden = mode !== 'compare';
  $('splitRange').hidden = mode !== 'compare';
  $('modelCaption').textContent = mode === 'compare' ? '白模 / 基础贴图' : '3D 模型 · base color';
  if (updateUrl) {
    const url = new URL(location.href);
    url.searchParams.set('mode', mode);
    history.replaceState(null, '', url);
  }
  // 从对比切回单栏时重新算一次尺寸
  resize();
  requestFrame();
}

function setSplit(value) {
  state.split = THREE.MathUtils.clamp(Number(value), 0, 100);
  $('splitRange').value = String(Math.round(state.split));
  $('splitRange').setAttribute('aria-valuetext', `白模 ${Math.round(state.split)}%，贴图 ${Math.round(100 - state.split)}%`);
  $('comparisonOverlay').style.setProperty('--split', `${state.split}%`);
  requestFrame();
}

modeButtons.forEach((button, index) => {
  button.addEventListener('click', () => setMode(button.dataset.mode));
  button.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? modeButtons.length - 1
        : (index + (event.key === 'ArrowRight' ? 1 : -1) + modeButtons.length) % modeButtons.length;
    setMode(modeButtons[next].dataset.mode);
    modeButtons[next].focus();
  });
});

$('splitRange').addEventListener('input', event => setSplit(event.target.value));

const splitLine = $('splitLine');
function splitFromPointer(event) {
  const box = viewport.getBoundingClientRect();
  setSplit(((event.clientX - box.left) / box.width) * 100);
}
splitLine.addEventListener('pointerdown', event => {
  event.preventDefault();
  splitLine.setPointerCapture(event.pointerId);
  splitFromPointer(event);
});
splitLine.addEventListener('pointermove', event => {
  if (splitLine.hasPointerCapture(event.pointerId)) splitFromPointer(event);
});
splitLine.addEventListener('pointerup', event => {
  if (splitLine.hasPointerCapture(event.pointerId)) splitLine.releasePointerCapture(event.pointerId);
});

// ---------- 场景 ----------
function buildScene() {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  viewport.prepend(renderer.domElement);

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(30, 1, .01, 100);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xdfe3ee, 1.4));

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = .08;
  controls.enablePan = false;
  controls.rotateSpeed = .72;
  controls.autoRotate = state.rotating;
  controls.autoRotateSpeed = .9;
  controls.addEventListener('change', requestFrame);

  new ResizeObserver(resize).observe(viewport);
  resize();
}

function resize() {
  if (!renderer) return;
  const width = viewport.clientWidth;
  const height = viewport.clientHeight;
  if (!width || !height) return;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  requestFrame();
}

function frame(object) {
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  object.position.sub(center);
  const radius = Math.max(size.x, size.y, size.z) * .5;
  const distance = (radius / Math.sin((camera.fov * Math.PI) / 360)) * 1.26;
  home = { distance };
  camera.position.set(0, size.y * .04, distance);
  camera.near = Math.max(.01, distance / 100);
  camera.far = distance * 20;
  camera.updateProjectionMatrix();
  controls.target.set(0, 0, 0);
  controls.minDistance = radius * .85;
  controls.maxDistance = distance * 3;
  controls.update();
}

// ---------- 加载 ----------
async function load() {
  state.loading = true;
  loadState.hidden = false;
  loadState.classList.remove('is-error');
  $('loadText').textContent = '正在加载模型';
  progress.hidden = false;
  progress.value = 0;
  retryButton.hidden = true;
  try {
    const config = JSON.parse($('modelAccess').textContent);
    const bytes = await loadEncryptedModel(config, event => {
      if (!event.total) return;
      progress.value = Math.round((event.loaded / event.total) * 100);
      $('loadText').textContent = `正在加载模型 ${progress.value}%`;
    });
    if (!matcap) {
      matcap = await new THREE.TextureLoader().loadAsync('/asset/matcap.png');
      matcap.colorSpace = THREE.SRGBColorSpace;
    }
    const loader = new GLTFLoader();
    const objectUrl = URL.createObjectURL(new Blob([bytes], { type: 'model/gltf-binary' }));
    const gltf = await new Promise((resolve, reject) => loader.load(objectUrl, resolve, undefined, reject));
    URL.revokeObjectURL(objectUrl);

    const model = gltf.scene;
    records = [];
    model.traverse(node => {
      if (!node.isMesh) return;
      node.frustumCulled = false;
      const materials = Array.isArray(node.material) ? node.material : [node.material];
      // 一个 mesh 只有一个材质时直接生成两套；多材质的情况逐个拆开不现实，取第一个。
      const original = materials[0];
      const variants = materialVariants(original, matcap);
      records.push({ mesh: node, base: variants.base, clay: variants.clay });
      node.material = variants.base;
    });
    scene.add(model);
    frame(model);
    state.ready = true;
    loadState.hidden = true;
    if (!reduced.matches) {
      state.rotating = true;
      $('autoRotate').setAttribute('aria-pressed', 'true');
    }
    applyMaterials('base');
    renderScene();
  } catch (error) {
    console.error(error);
    loadState.classList.add('is-error');
    $('loadText').textContent = '模型加载失败';
    progress.hidden = true;
    retryButton.hidden = false;
  } finally {
    state.loading = false;
  }
}

// ---------- 工具按钮 ----------
$('autoRotate').addEventListener('click', event => {
  const button = event.currentTarget;
  state.rotating = !state.rotating;
  button.setAttribute('aria-pressed', String(state.rotating));
  requestFrame();
});
$('resetView').addEventListener('click', () => {
  if (!home) return;
  camera.position.set(0, 0, home.distance);
  controls.target.set(0, 0, 0);
  controls.update();
  requestFrame();
});
$('fullscreen').addEventListener('click', async () => {
  const figure = viewport.closest('.model-figure');
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await figure.requestFullscreen();
  } catch {
    /* 全屏被拒绝时保持原样 */
  }
});
retryButton.addEventListener('click', load);
document.addEventListener('fullscreenchange', () => setTimeout(resize, 60));

buildScene();
setSplit(state.split);
const initialMode = new URLSearchParams(location.search).get('mode');
setMode(initialMode === 'compare' ? 'compare' : 'pair', false);
load();
window.lucide?.createIcons();
