const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { JSDOM, VirtualConsole } = require('jsdom');

const preview = path.resolve(__dirname, '../preview/portfolio-case');
const read = file => fs.readFileSync(path.join(preview, file), 'utf8');
const tick = () => new Promise(resolve => setImmediate(resolve));

function page(file, script, lang = 'zh') {
  const dom = new JSDOM(read(file), {
    url: `http://127.0.0.1:4012/?lang=${lang}`,
    runScripts: 'outside-only',
    pretendToBeVisual: true,
    virtualConsole: new VirtualConsole(),
  });
  const { window } = dom;
  window.prepareBrand = () => Promise.resolve();
  window.setupScrollReveal = () => {};
  window.setupModelCollection = () => {};
  window.IntersectionObserver = class { observe() {} };
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  window.HTMLDialogElement.prototype.close = function () { this.open = false; };
  const timers = new Map();
  let nextTimer = 0;
  window.setTimeout = fn => { timers.set(++nextTimer, fn); return nextTimer; };
  window.clearTimeout = id => timers.delete(id);
  // Only module imports/exports are removed; the real production functions run unchanged.
  const execute = source => window.eval(source.replace(/^import .*;\r?$/gm, '').replace(/^export /gm, ''));
  execute(read('home/clipboard.js'));
  execute(read(script));
  return {
    window, document: window.document,
    runTimers() { for (const fn of [...timers.values()]) fn(); timers.clear(); },
    close() { dom.window.close(); },
  };
}

function clipboard(window, outcome, fallback = false) {
  let calls = 0;
  let value;
  Object.defineProperty(window.navigator, 'clipboard', {
    configurable: true,
    value: outcome === 'absent' ? undefined : {
      writeText: async text => {
        calls++;
        value = text;
        if (outcome === 'reject') throw new Error('Denied');
      },
    },
  });
  window.document.execCommand = () => {
    if (fallback === 'throw') throw new Error('Copy disabled');
    return fallback;
  };
  return { get calls() { return calls; }, get value() { return value; } };
}

for (const [outcome, fallback, success] of [
  ['resolve', false, true], ['reject', true, true],
  ['reject', false, false], ['absent', 'throw', false],
]) {
  test(`Discord reports actual copy outcome: ${outcome}/${fallback}`, async () => {
    const env = page('home/frame.html', 'home/frame.js');
    const state = clipboard(env.window, outcome, fallback);
    const button = env.document.querySelector('[data-copy-discord]');
    button.focus();
    button.click();
    await tick();
    const status = env.document.querySelector('.social-copy-status').textContent;
    assert.match(status, success ? /已复制 Discord/ : /复制失败.*sinonomemegumi/);
    if (!success) assert.ok(!status.includes('已复制'));
    assert.equal(button.hasAttribute('aria-busy'), false);
    assert.equal(env.document.querySelectorAll('body > textarea').length, 0);
    assert.equal(env.document.activeElement, button);
    if (outcome === 'resolve') assert.equal(state.value, 'sinonomemegumi');
    env.close();
  });
}

test('repeated Discord clicks restore the original label', async () => {
  const env = page('home/frame.html', 'home/frame.js');
  const state = clipboard(env.window, 'resolve');
  const button = env.document.querySelector('[data-copy-discord]');
  button.click();
  button.click();
  await tick();
  assert.equal(state.calls, 1);
  button.click();
  await tick();
  assert.equal(state.calls, 2);
  env.runTimers();
  assert.equal(button.querySelector('span').textContent, 'Discord');
  env.close();
});

test('contact copy failures are visible at the contact section', async () => {
  const env = page('home/frame.html', 'home/frame.js');
  clipboard(env.window, 'reject', false);
  env.document.querySelector('.frame-contact [data-copy-discord]').click();
  await tick();
  assert.match(env.document.querySelector('.contact-copy-status').textContent, /复制失败.*sinonomemegumi/);
  assert.equal(env.document.querySelector('.social-copy-status').textContent, '');
  env.close();
});

for (const lang of ['zh', 'ja', 'en']) {
  test(`${lang}: localized attributes, quote and contract remain functional`, async () => {
    const env = page('commission/apply/index.html', 'commission/apply/apply.js', lang);
    const { document } = env;
    clipboard(env.window, 'resolve');
    assert.equal(document.documentElement.lang, lang === 'zh' ? 'zh-CN' : lang);
    assert.match(document.title, lang === 'ja' ? /直接ご依頼/ : lang === 'zh' ? /直接委托/ : /Direct Application/);
    for (const attribute of ['placeholder', 'aria-label']) {
      for (const element of document.querySelectorAll(`[data-i18n-${attribute}]`)) {
        assert.ok(element.getAttribute(attribute));
        if (lang !== 'en') assert.doesNotMatch(element.getAttribute(attribute), /e\.g\.|Target app|Decrease|Increase|Site navigation/);
      }
    }
    assert.equal(document.getElementById('quoteTotal').textContent, '$1,500 USD');
    document.querySelector('input[name="addon"][value="mc2"]').click();
    document.getElementById('exprPlus').click();
    assert.equal(document.getElementById('quoteTotal').textContent, '$1,610 USD');
    assert.equal(document.getElementById('quoteTotal').classList.contains('is-updated'), true);
    document.getElementById('clientName').value = 'Artist <test>';
    document.getElementById('contractBtn').click();
    assert.ok(document.getElementById('contractDialog').open);
    assert.ok(document.getElementById('contractDocTitle'));
    const contract = document.getElementById('contractDocument');
    assert.match(contract.textContent, lang === 'ja' ? /業務委託契約書/ : lang === 'zh' ? /合同/ : /COMMISSION AGREEMENT/);
    assert.equal(contract.querySelector('test'), null);
    document.getElementById('copyBtn').click();
    await tick();
    assert.equal(document.getElementById('manualCopyBlock').hidden, true);
    assert.match(document.getElementById('copyFeedback').textContent, lang === 'ja' ? /コピーしました/ : lang === 'zh' ? /已复制/ : /Copied/);
    const mail = new URL(document.getElementById('emailBtn').href);
    assert.ok(mail.searchParams.get('body').includes('1,610'));
    env.close();
  });

  test(`${lang}: failed copy exposes selectable text instead of success`, async () => {
    const env = page('commission/apply/index.html', 'commission/apply/apply.js', lang);
    clipboard(env.window, 'reject', false);
    env.document.getElementById('copyBtn').click();
    await tick();
    assert.equal(env.document.getElementById('manualCopyBlock').hidden, false);
    const field = env.document.getElementById('manualCopyText');
    assert.match(field.value, /1,500/);
    assert.ok(field.readOnly);
    assert.equal(env.document.activeElement, field);
    assert.equal(field.selectionEnd, field.value.length);
    assert.match(env.document.getElementById('copyFeedback').textContent, lang === 'ja' ? /できませんでした/ : lang === 'zh' ? /复制失败/ : /Copy failed/);
    env.close();
  });
}

test('an older copy request cannot overwrite newer feedback', async () => {
  const env = page('commission/apply/index.html', 'commission/apply/apply.js', 'en');
  let finishFirst;
  let calls = 0;
  Object.defineProperty(env.window.navigator, 'clipboard', {
    value: { writeText: () => ++calls === 1 ? new Promise(resolve => { finishFirst = resolve; }) : Promise.resolve() },
  });
  env.document.getElementById('copyBtn').click();
  env.document.getElementById('copyEmailBtn').click();
  await tick();
  finishFirst();
  await tick();
  assert.match(env.document.getElementById('copyFeedback').textContent, /Email address.*copied/);
  env.close();
});

test('changing language discards stale copy feedback without clearing entered fields', async () => {
  const env = page('commission/apply/index.html', 'commission/apply/apply.js', 'en');
  let finishCopy;
  Object.defineProperty(env.window.navigator, 'clipboard', {
    value: { writeText: () => new Promise(resolve => { finishCopy = resolve; }) },
  });
  env.document.getElementById('clientName').value = 'My character';
  env.document.getElementById('copyBtn').click();
  env.document.querySelector('[data-lang-btn="ja"]').click();
  finishCopy();
  await tick();
  assert.match(env.document.title, /直接ご依頼/);
  assert.equal(env.document.getElementById('clientName').value, 'My character');
  assert.equal(env.document.getElementById('copyFeedback').textContent, '');
  assert.equal(env.document.getElementById('manualCopyBlock').hidden, true);
  env.close();
});

function sheet(file) {
  const dom = new JSDOM(`<style>${read(file)}</style>`);
  assert.ok(dom.window.document.styleSheets.length, `CSS parse: ${file}`);
  const rules = [...dom.window.document.styleSheets[0].cssRules];
  const rule = selector => rules.find(entry => entry.selectorText === selector)?.style;
  return { dom, rules, rule };
}

function contrast(a, b) {
  const luminance = hex => {
    const values = hex.replace('#', '').match(/../g).map(value => parseInt(value, 16) / 255)
      .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
  };
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test('desktop heading sizes have no 1060px jump or viewport-based scaling', () => {
  const css = sheet('commission/style.css');
  assert.equal(css.rule('.order-title h1').font, '400 58px/1.08 var(--latin)');
  for (const rule of css.rules.filter(rule => rule.media && /1060/.test(rule.conditionText))) {
    for (const child of rule.cssRules) assert.notEqual(child.selectorText, '.order-title h1');
  }
  for (const file of ['commission/style.css', 'home/pages.css', 'models/style.css']) {
    assert.doesNotMatch(read(file), /font(?:-size)?\s*:[^;]*\b\d*\.?\d+vw/);
  }
  assert.ok(css.rule('.choice-card:has(input:focus-visible)').outline);
  assert.ok(css.rules.some(rule => rule.conditionText?.includes('prefers-reduced-motion')));
  css.dom.window.close();
});

test('commission muted text meets 4.5:1 on the known flat backgrounds', () => {
  const css = sheet('commission/style.css');
  const muted = css.rule('.order-page').getPropertyValue('--muted');
  for (const background of ['#f4f4f4', '#e9ecf2', '#e8eaf0', '#ffffff']) {
    assert.ok(contrast(muted, background) >= 4.5, `${muted} on ${background}`);
  }
  assert.equal(css.rule('.order-kicker').color, 'var(--muted)');
  assert.ok(contrast('#ffffff', '#876572') >= 4.5);
  assert.ok(contrast('#49659c', '#ffffff') >= 3);
  css.dom.window.close();
});

test('published pages have valid direct resource references, IDs and synchronized fixes', () => {
  const output = path.resolve(preview, '../../public');
  const pages = ['index.html', 'home/index.html', 'models/index.html',
    'models/sumi/index.html', 'models/akira/index.html', 'models/kaitou-shoujo/index.html',
    'commission/index.html', 'commission/apply/index.html', 'news/index.html',
    'about/index.html', 'archive/index.html', 'home/journal/index.html'];
  for (const page of pages) {
    const dom = new JSDOM(fs.readFileSync(path.join(output, page), 'utf8'), {
      url: `http://127.0.0.1:4012/${page}`,
    });
    const document = dom.window.document;
    const ids = [...document.querySelectorAll('[id]')].map(element => element.id);
    assert.equal(new Set(ids).size, ids.length, `duplicate IDs: ${page}`);
    assert.ok(!document.querySelector('meta[name="robots"]')?.content.includes('noindex'), page);
    for (const element of document.querySelectorAll('script[src],link[rel="stylesheet"],img[src],source[src]')) {
      const attribute = element.tagName === 'LINK' ? 'href' : 'src';
      const url = new URL(element.getAttribute(attribute), dom.window.location.href);
      if (url.origin !== dom.window.location.origin) continue;
      assert.ok(fs.existsSync(path.join(output, decodeURIComponent(url.pathname))), `${page}: ${url.pathname}`);
    }
    dom.window.close();
  }
  for (const file of ['home/clipboard.js', 'home/frame.js', 'home/frame.css', 'home/pages.css',
    'models/style.css', 'commission/style.css', 'commission/apply/apply.js']) {
    assert.deepEqual(fs.readFileSync(path.join(output, file)), fs.readFileSync(path.join(preview, file)), file);
  }
  const home = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
  for (const marker of ['id="featured"', 'id="works"', 'hero-brand', 'frame-identity', 'id="craft"']) {
    assert.ok(home.includes(marker), `preserved homepage structure: ${marker}`);
  }
});
