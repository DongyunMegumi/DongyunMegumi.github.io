// 晶的模型预览。交互与 Sumi 页的 viewer.js 保持一致：
// 正交相机平铺无光照纹理、鼠标中心缩放、平移与重置、
// 「立绘与模型 / 白模与贴图」两个模式 tab、拖拽分界线对比、全屏、加载进度。
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { setupScrollReveal } from './scroll-reveal.js';
import { prepareBrand } from '/home/brand.js';
import { loadEncryptedModel } from '/model-crypto.js';

setupScrollReveal();
prepareBrand();

const $ = id => document.getElementById(id);
const viewport = $('modelCanvas');
if (!viewport) throw new Error('modelCanvas missing');

const state = { mode: 'pair', split: 50, ready: false, rotating: false, loading: false };
let renderer, camera, controls, scene, records = [], home = null, matcap = null, frameRequest = 0, lastTime = 0;

const panel = $('showcasePanel');
const modeButtons = [...document.querySelectorAll('[data-mode][role="tab"]')];
const loadState = $('loadState');
const progress = $('loadProgress');
const retryButton = $('retryModel');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

// ---------- 材质变体：贴图版与白模版 ----------
function materialVariants(original, matcapTexture) {
  const map = original?.map || null;
  if (map) map.colorSpace = THREE.SRGBColorSpace;
  const common = {
    map,
    color: 0xffffff,
    side: original?.side ?? THREE.FrontSide,
    transparent: Boolean(original?.transparent),
    opacity: original?.opacity ?? 1,
    alphaTest: original?.alphaTest ?? 0,
    depthWrite: original?.depthWrite ?? true,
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
  if (original?.isOutline) {
    base.visible = false;
    clay.visible = false;
  }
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

function animate(time) {
  frameRequest = 0;
  const delta = Math.min((time - lastTime) / 1000 || 0, 0.05);
  lastTime = time;
  controls.autoRotate = state.rotating;
  const changed = controls.update(delta);
  renderScene();
  if (state.rotating || changed) requestFrame();
}

function requestFrame() {
  if (!renderer || frameRequest || document.hidden) return;
  frameRequest = requestAnimationFrame(animate);
}

// ---------- 模式与分界线 ----------
function setRotating(value) {
  state.rotating = value;
  if (controls) controls.autoRotate = value;
  $('autoRotate').setAttribute('aria-pressed', String(value));
  $('autoRotate').title = value ? '暂停自动旋转' : '自动旋转';
  $('autoRotate').setAttribute('aria-label', $('autoRotate').title);
  requestFrame();
}

function setMode(mode, updateUrl = true) {
  state.mode = mode;
  panel.dataset.mode = mode;
  modeButtons.forEach(button => {
    const selected = button.dataset.mode === mode;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', `mode-${mode}`);
  $('comparisonOverlay').hidden = mode !== 'compare';
  $('splitRange').hidden = mode !== 'compare';
  $('modelCaption').textContent = mode === 'compare' ? '白模 / 基础贴图' : '3D 模型 · base color';
  if (updateUrl) {
    const url = new URL(location.href);
    url.searchParams.set('mode', mode);
    history.replaceState(null, '', url);
  }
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
  if (event.button !== 0) return;
  event.preventDefault();
  event.stopPropagation();
  splitLine.setPointerCapture(event.pointerId);
  splitFromPointer(event);
});
splitLine.addEventListener('pointermove', event => {
  if (splitLine.hasPointerCapture(event.pointerId)) splitFromPointer(event);
});
splitLine.addEventListener('pointerup', event => {
  if (splitLine.hasPointerCapture(event.pointerId)) splitLine.releasePointerCapture(event.pointerId);
});

// ---------- 场景（与 viewer.js 对齐为正交相机 + 鼠标中心缩放） ----------
function buildScene() {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setClearColor(0xeaecef);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.autoClear = false;
  renderer.domElement.setAttribute('aria-label', '晶 可交互三维模型');
  renderer.domElement.tabIndex = 0;
  viewport.prepend(renderer.domElement);

  scene = new THREE.Scene();
  camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 100);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.enablePan = true;
  controls.zoomToCursor = true;
  controls.rotateSpeed = 0.72;
  controls.autoRotate = state.rotating;
  controls.autoRotateSpeed = 1.1;
  controls.minPolarAngle = Math.PI * 0.12;
  controls.maxPolarAngle = Math.PI * 0.88;
  controls.addEventListener('change', requestFrame);
  controls.addEventListener('start', () => setRotating(false));

  renderer.domElement.addEventListener('keydown', event => {
    if (!state.ready) return;
    if (['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      const offset = camera.position.clone().sub(controls.target);
      offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), event.key === 'ArrowLeft' ? -0.1 : 0.1);
      camera.position.copy(controls.target).add(offset);
      controls.update();
      requestFrame();
    }
    if (event.key === 'Home') {
      event.preventDefault();
      resetCamera();
    }
  });

  new ResizeObserver(resize).observe(viewport);
  resize();
}

function updateProjection() {
  if (!home) return;
  const span = home.span * 1.1 * Math.max(1, 0.47 / camera.aspect);
  camera.top = span / 2;
  camera.bottom = -span / 2;
  camera.left = (-span * camera.aspect) / 2;
  camera.right = (span * camera.aspect) / 2;
  camera.updateProjectionMatrix();
}

function resize() {
  if (!renderer) return;
  const width = Math.max(1, viewport.clientWidth);
  const height = Math.max(1, viewport.clientHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  updateProjection();
  requestFrame();
}

function frame(object) {
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  object.position.sub(center);
  const height = Math.max(size.y, size.x, 0.1);
  const distance = height * 3;
  home = {
    span: height,
    distance,
    targetY: size.y * 0.02,
  };
  resetCamera();
}

function resetCamera() {
  if (!home || !controls) return;
  setRotating(false);
  const damping = controls.enableDamping;
  controls.enableDamping = false;
  camera.zoom = 1;
  updateProjection();
  controls.target.set(0, home.targetY, 0);
  camera.position.set(0, home.targetY, home.distance);
  camera.lookAt(controls.target);
  controls.minZoom = 0.5;
  controls.maxZoom = 5;
  controls.update();
  controls.enableDamping = damping;
  requestFrame();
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
      $('loadText').textContent = progress.value >= 100 ? '正在准备材质' : `正在加载模型 ${progress.value}%`;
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
      const original = node.material;
      const materials = Array.isArray(original) ? original : [original];
      const variants = materials.map(mat => materialVariants(mat, matcap));
      records.push({
        mesh: node,
        base: Array.isArray(original) ? variants.map(v => v.base) : variants[0].base,
        clay: Array.isArray(original) ? variants.map(v => v.clay) : variants[0].clay,
      });
      node.material = records[records.length - 1].base;
    });
    scene.add(model);
    frame(model);
    state.ready = true;
    viewport.dataset.ready = 'true';
    loadState.hidden = true;
    $('liveLabel').hidden = false;
    ['autoRotate', 'resetView', 'fullscreen'].forEach(id => {
      $(id).disabled = false;
    });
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
$('autoRotate').addEventListener('click', () => setRotating(!state.rotating));
$('resetView').addEventListener('click', resetCamera);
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
document.addEventListener('fullscreenchange', () => {
  $('fullscreen').setAttribute('aria-pressed', String(Boolean(document.fullscreenElement)));
  requestAnimationFrame(resize);
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    lastTime = performance.now();
    requestFrame();
  }
});
reduced.addEventListener('change', () => {
  if (reduced.matches) setRotating(false);
});

buildScene();
setSplit(state.split);
const initialMode = new URLSearchParams(location.search).get('mode');
setMode(initialMode === 'compare' ? 'compare' : 'pair', false);
load();
window.lucide?.createIcons();

window.casePreview = {
  get state() { return { ...state }; },
  get camera() { return camera ? camera.position.toArray() : null; },
  get zoom() { return camera?.zoom; },
  get target() { return controls?.target.toArray(); },
  get projection() { return camera?.type; },
  snapshot() { renderScene(); return renderer?.domElement.toDataURL('image/png'); },
};
