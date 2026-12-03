import test, { beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';

function resolveEntryUrl() {
  const distUrl = new URL('../dist/litha.js', import.meta.url);
  if (!existsSync(distUrl)) return '../src/index.js';
  const distMtime = statSync(distUrl).mtimeMs;
  const srcFiles = ['../src/index.js', '../src/loader.js', '../src/audio.js', '../src/svg.js', '../src/styles.js', '../src/preview.js'];
  const newestSrc = Math.max(...srcFiles.map((f) => statSync(new URL(f, import.meta.url)).mtimeMs));
  return distMtime >= newestSrc ? '../dist/litha.js' : '../src/index.js';
}

const mod = await import(resolveEntryUrl());
const { createLithaLoader, LithaCoffeeLoaderElement } = mod;

// ---------------------------------------------------------------------------
// Lightweight DOM + Web Audio + matchMedia shim (scoped per test)
// ---------------------------------------------------------------------------
function installDomShim() {
  class MockClassList {
    constructor() { this._set = new Set(); }
    add(...cls) { cls.forEach(c => this._set.add(c)); }
    remove(...cls) { cls.forEach(c => this._set.delete(c)); }
    toggle(c, force) {
      if (force === undefined) {
        if (this._set.has(c)) this._set.delete(c); else this._set.add(c);
      } else if (force) this._set.add(c);
      else this._set.delete(c);
    }
    contains(c) { return this._set.has(c); }
  }

  class MockElement {
    constructor(tag) {
      this.tagName = tag.toUpperCase();
      this.children = [];
      this.attributes = new Map();
      this.dataset = {};
      this.classList = new MockClassList();
      this.listeners = new Map();
      this.hidden = false;
      this.inert = false;
      this.open = false;
      this.isConnected = true;
      this.textContent = '';
      this._innerHTML = '';
      this.value = 0;
      this.tabIndex = 0;
      this.showModalCount = 0;
      this.closeCount = 0;
      this.style = {
        _props: new Map(),
        opacity: '',
        setProperty(k, v) { this._props.set(k, String(v)); },
        getPropertyValue(k) { return this._props.get(k) || ''; },
      };
    }
    set className(val) {
      this._className = val;
      val.split(/\s+/).filter(Boolean).forEach(c => this.classList.add(c));
    }
    get className() { return this._className || ''; }
    set innerHTML(val) { this._innerHTML = val; }
    get innerHTML() { return this._innerHTML; }
    setAttribute(k, v) { this.attributes.set(k, String(v)); }
    getAttribute(k) { return this.attributes.get(k) ?? null; }
    removeAttribute(k) { this.attributes.delete(k); }
    hasAttribute(k) { return this.attributes.has(k); }
    append(...nodes) {
      for (const n of nodes) {
        if (!n) continue;
        this.children.push(n);
      }
    }
    remove() { this.isConnected = false; }
    addEventListener(type, fn) {
      if (!this.listeners.has(type)) this.listeners.set(type, new Set());
      this.listeners.get(type).add(fn);
    }
    removeEventListener(type, fn) {
      this.listeners.get(type)?.delete(fn);
    }
    dispatchEvent(evt) {
      for (const fn of [...(this.listeners.get(evt.type) || [])]) fn(evt);
      return true;
    }
    focus() {}
    showModal() {
      this.open = true;
      this.showModalCount++;
    }
    close() {
      this.open = false;
      this.closeCount++;
    }
    attachShadow() {
      const root = new MockElement('#shadow-root');
      root.activeElement = null;
      const cache = new Map();
      root.querySelector = (sel) => {
        if (!cache.has(sel)) cache.set(sel, new MockElement('div'));
        return cache.get(sel);
      };
      this.shadowRoot = root;
      return root;
    }
    querySelector(sel) {
      if (!this._qCache) this._qCache = new Map();
      if (!this._qCache.has(sel)) this._qCache.set(sel, new MockElement('div'));
      return this._qCache.get(sel);
    }
  }

  const docListeners = new Map();
  const body = new MockElement('body');
  globalThis.document = {
    body,
    hidden: false,
    activeElement: null,
    createElement: (tag) => new MockElement(tag),
    addEventListener(type, fn) {
      if (!docListeners.has(type)) docListeners.set(type, new Set());
      docListeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      docListeners.get(type)?.delete(fn);
    },
    dispatchEvent(evt) {
      for (const fn of [...(docListeners.get(evt.type) || [])]) fn(evt);
      return true;
    },
    _listenerCount(type) {
      return docListeners.get(type)?.size ?? 0;
    },
  };

  if (typeof globalThis.CustomEvent === 'undefined') {
    globalThis.CustomEvent = class CustomEvent {
      constructor(type, init = {}) {
        this.type = type;
        this.detail = init.detail;
        this.bubbles = Boolean(init.bubbles);
      }
    };
  }

  const audioStats = { contexts: [], startedSources: 0, stoppedSources: 0, closedContexts: 0, freqTargets: [], oscTypes: [], chimeFreqs: [] };
  globalThis.AudioContext = class MockAudioContext {
    constructor() {
      this.sampleRate = 44100;
      this.currentTime = 0;
      this.state = 'running';
      this.destination = {};
      audioStats.contexts.push(this);
    }
    resume() { this.state = 'running'; }
    createGain() {
      return {
        gain: {
          value: 0.032,
          setValueAtTime() {},
          exponentialRampToValueAtTime() {},
          cancelScheduledValues() {},
        },
        connect(dest) { return dest; },
      };
    }
    createBuffer(ch, len, sr) {
      const data = new Float32Array(len);
      return { sampleRate: sr, getChannelData: () => data };
    }
    createBufferSource() {
      return {
        buffer: null,
        loop: false,
        connect() {},
        start() { audioStats.startedSources++; },
        stop() { audioStats.stoppedSources++; },
        disconnect() {},
      };
    }
    createBiquadFilter() {
      const mkParam = (name) => ({
        value: 0,
        setTargetAtTime(v) { this.value = v; audioStats.freqTargets.push({ name, v }); },
        setValueAtTime(v) { this.value = v; },
      });
      return { type: '', frequency: mkParam('freq'), Q: mkParam('Q'), connect() {} };
    }
    createOscillator() {
      const osc = {
        type: 'sine',
        frequency: {
          value: 0,
          setValueAtTime(v) { this.value = v; audioStats.chimeFreqs.push(v); },
        },
        connect(dest) { return dest; },
        start() { audioStats.startedSources++; audioStats.oscTypes.push(osc.type); },
        stop() { audioStats.stoppedSources++; },
        disconnect() {},
      };
      return osc;
    }
    close() {
      this.state = 'closed';
      audioStats.closedContexts++;
    }
  };

  const mediaState = { matches: false, listeners: new Set() };
  globalThis.matchMedia = () => ({
    get matches() { return mediaState.matches; },
    addEventListener(type, fn) {
      if (type === 'change') mediaState.listeners.add(fn);
    },
    removeEventListener(type, fn) {
      if (type === 'change') mediaState.listeners.delete(fn);
    },
  });

  return { MockElement, audioStats, mediaState };
}

let audioStats;
let mediaState;
let restoreGlobals = null;

function withCleanDomShim() {
  const prevDoc = Object.getOwnPropertyDescriptor(globalThis, 'document');
  const prevAudio = Object.getOwnPropertyDescriptor(globalThis, 'AudioContext');
  const prevMatch = Object.getOwnPropertyDescriptor(globalThis, 'matchMedia');
  const env = installDomShim();
  audioStats = env.audioStats;
  mediaState = env.mediaState;
  return () => {
    if (prevDoc) Object.defineProperty(globalThis, 'document', prevDoc);
    else delete globalThis.document;
    if (prevAudio) Object.defineProperty(globalThis, 'AudioContext', prevAudio);
    else delete globalThis.AudioContext;
    if (prevMatch) Object.defineProperty(globalThis, 'matchMedia', prevMatch);
    else delete globalThis.matchMedia;
  };
}

beforeEach(() => { restoreGlobals = withCleanDomShim(); });
afterEach(() => { restoreGlobals?.(); restoreGlobals = null; });

function createTestableElementClass() {
  return class TestableLithaElement extends LithaCoffeeLoaderElement {
    constructor() {
      super();
      this._attrs = new Map();
      this._events = [];
    }
    hasAttribute(k) { return this._attrs.has(k); }
    getAttribute(k) { return this._attrs.get(k) ?? null; }
    setAttribute(k, v) {
      const old = this._attrs.get(k) ?? null;
      const next = String(v);
      this._attrs.set(k, next);
      this.attributeChangedCallback(k, old, next);
    }
    removeAttribute(k) {
      const old = this._attrs.get(k) ?? null;
      this._attrs.delete(k);
      this.attributeChangedCallback(k, old, null);
    }
    dispatchEvent(evt) {
      this._events.push({ type: evt.type, detail: evt.detail });
      return true;
    }
  };
}

// ---------------------------------------------------------------------------
// Case 1: Progress bounds & TypeError
// ---------------------------------------------------------------------------
test('1. Clamps progress bounds (0..100), supports null, and rejects non-finite numbers', () => {
  const mount = document.createElement('div');
  const loader = createLithaLoader({ mount, showDelay: 0, autoClose: false });
  const valueEl = mount.children[0].shadowRoot.querySelector('.value');

  loader.show(0);
  loader.setProgress(-25);
  assert.equal(valueEl.textContent, '0 %');

  loader.setProgress(180);
  assert.equal(valueEl.textContent, '100 %');

  loader.setProgress(null);
  assert.equal(valueEl.textContent, '···');

  assert.throws(() => loader.setProgress(NaN), TypeError);
  assert.throws(() => loader.setProgress(Infinity), TypeError);
  assert.throws(() => loader.setProgress(-Infinity), TypeError);

  loader.destroy();
});

// ---------------------------------------------------------------------------
// Case 2: Adaptive mode 99% cap & dock data-open / inert
// ---------------------------------------------------------------------------
test('2. Adaptive mode caps progress at 99% until complete() and toggles dock data-open/inert', () => {
  const mount = document.createElement('div');
  const loader = createLithaLoader({
    mount,
    presentation: 'adaptive',
    showDelay: 0,
    autoClose: false,
  });

  const host = mount.children[0];
  const root = host.shadowRoot;
  const valueEl = root.querySelector('.value');
  const dock = root.children.find((el) => el.classList.contains('dock'));

  assert.equal(dock.dataset.open, 'false');
  assert.equal(dock.inert, true);
  assert.equal(dock.getAttribute('role'), 'region');

  loader.show(0);
  loader.setProgress(100);
  assert.equal(valueEl.textContent, '99 %');

  loader.complete();
  assert.equal(dock.dataset.open, 'true');
  assert.equal(dock.inert, false);

  loader.hide();
  assert.equal(dock.dataset.open, 'false');
  assert.equal(dock.inert, true);

  loader.destroy();
});

// ---------------------------------------------------------------------------
// Case 3: Overlapping track() generation ticket isolation
// ---------------------------------------------------------------------------
test('3. Generation tickets isolate overlapping track() operations cleanly', async () => {
  const mount = document.createElement('div');
  const loader = createLithaLoader({ mount, showDelay: 0, autoClose: false });
  const valueEl = mount.children[0].shadowRoot.querySelector('.value');

  let updateFirst;
  let firstSignal;
  const firstPromise = loader.track(
    (update, signal) => new Promise(() => {
      updateFirst = update;
      firstSignal = signal;
    }),
    10
  );

  const secondResult = await loader.track(async (update) => {
    assert.equal(firstSignal.aborted, true);
    update(65);
    assert.equal(valueEl.textContent, '65 %');
    updateFirst(12);
    assert.equal(valueEl.textContent, '65 %');
    return 'second-ok';
  }, 20);

  assert.equal(secondResult, 'second-ok');
  await assert.rejects(() => firstPromise, { name: 'AbortError' });

  loader.destroy();
});

// ---------------------------------------------------------------------------
// Case 4: Error propagation & clean closure
// ---------------------------------------------------------------------------
test('4. Propagates errors and closes cleanly when tracked promise rejects', async () => {
  const mount = document.createElement('div');
  const loader = createLithaLoader({ mount, showDelay: 0, autoClose: false });
  const dialog = mount.children[0].shadowRoot.children.find((el) => el.tagName === 'DIALOG');

  await assert.rejects(
    () => loader.track(async () => { throw new Error('Network interrupted'); }, 0),
    /Network interrupted/
  );
  assert.equal(dialog.open, false);

  loader.destroy();
});

// ---------------------------------------------------------------------------
// Case 5: destroy() during active stream & active audio
// ---------------------------------------------------------------------------
test('5. destroy() during active stream and sound cleans up AudioContext, listeners, and rejects cleanly', async () => {
  const mount = document.createElement('div');
  const visBefore = document._listenerCount('visibilitychange');
  const closedBefore = audioStats.closedContexts;
  const stoppedBefore = audioStats.stoppedSources;

  const loader = createLithaLoader({ mount, showDelay: 0, sound: true, autoClose: false });
  assert.equal(document._listenerCount('visibilitychange'), visBefore + 1);

  let internalSignal;
  const pending = loader.track(
    (_update, signal) => new Promise(() => {
      internalSignal = signal;
    }),
    15
  );

  assert.equal(internalSignal.aborted, false);
  const host = mount.children[0];
  assert.equal(host.isConnected, true);

  loader.destroy();

  assert.equal(host.isConnected, false);
  assert.equal(internalSignal.aborted, true);
  assert.equal(document._listenerCount('visibilitychange'), visBefore);
  assert.equal(audioStats.closedContexts, closedBefore + 1);
  assert.ok(audioStats.stoppedSources >= stoppedBefore + 2);
  assert.throws(() => loader.show(10), /destroyed/);

  await assert.rejects(() => pending, { name: 'AbortError' });
});

// ---------------------------------------------------------------------------
// Case 6: <litha-coffee-loader> progress updates 4x with showModal() called ONCE
// ---------------------------------------------------------------------------
test('6. LithaCoffeeLoaderElement updates progress 4 times while calling showModal() only once', () => {
  const TestableLithaElement = createTestableElementClass();
  const el = new TestableLithaElement();
  el._attrs.set('auto-close', 'false');
  el._attrs.set('show-delay', '0');
  el.connectedCallback();

  const host = document.body.children[document.body.children.length - 1];
  const dialog = host.shadowRoot.children.find((n) => n.tagName === 'DIALOG');

  el.open = true;
  el.progress = 10;
  el.progress = 35;
  el.progress = 70;
  el.progress = 100;

  assert.equal(dialog.showModalCount, 1, 'showModal() must be called exactly once');
  assert.equal(dialog.closeCount, 0, 'dialog must not close/reopen on progress updates');
  assert.equal(el._events.filter((e) => e.type === 'litha-open').length, 1);
  assert.equal(el._events.filter((e) => e.type === 'litha-ready').length, 1);
  assert.deepEqual(
    el._events.filter((e) => e.type === 'litha-progress').map((e) => e.detail.progress),
    [10, 35, 70, 100]
  );

  el._loader.hide();
  assert.equal(el.open, false);
  assert.equal(el._events.filter((e) => e.type === 'litha-close').length, 1);

  el.disconnectedCallback();
});

// ---------------------------------------------------------------------------
// Case 7: AbortSignal (external + internal + listener cleanup), setTheme('auto'), setBeverage()
// ---------------------------------------------------------------------------
test('7. AbortSignal cancellation/cleanup, setTheme("auto") matchMedia binding, and setBeverage()', async () => {
  const mount = document.createElement('div');
  const loader = createLithaLoader({ mount, showDelay: 0, autoClose: false });
  const host = mount.children[0];
  const scene = host.shadowRoot.querySelector('.scene');

  // 7a. External AbortSignal cancels tracked operation & cleans up its listener
  let activeAbortListeners = 0;
  const externalAc = new AbortController();
  const origAdd = externalAc.signal.addEventListener.bind(externalAc.signal);
  const origRemove = externalAc.signal.removeEventListener.bind(externalAc.signal);
  externalAc.signal.addEventListener = (...args) => { activeAbortListeners++; return origAdd(...args); };
  externalAc.signal.removeEventListener = (...args) => { activeAbortListeners = Math.max(0, activeAbortListeners - 1); return origRemove(...args); };

  let observedInternalSignal;
  const tracked = loader.track(
    (_update, signal) => new Promise((_resolve, reject) => {
      observedInternalSignal = signal;
      signal.addEventListener('abort', () => reject(signal.reason), { once: true });
    }),
    { initialPercent: 10, signal: externalAc.signal }
  );

  externalAc.abort(new Error('user-timeout'));
  await assert.rejects(() => tracked, /user-timeout/);
  assert.equal(observedInternalSignal.aborted, true);
  assert.equal(activeAbortListeners, 0, 'External abort listener must be removed in finally');

  // 7b. Listener cleanup on normal completion
  const cleanAc = new AbortController();
  let cleanListeners = 0;
  const addClean = cleanAc.signal.addEventListener.bind(cleanAc.signal);
  const remClean = cleanAc.signal.removeEventListener.bind(cleanAc.signal);
  cleanAc.signal.addEventListener = (...a) => { cleanListeners++; return addClean(...a); };
  cleanAc.signal.removeEventListener = (...a) => { cleanListeners = Math.max(0, cleanListeners - 1); return remClean(...a); };
  await loader.track(async (update) => { update(100); return 'done'; }, { initialPercent: 0, signal: cleanAc.signal });
  assert.equal(cleanListeners, 0, 'Abort listener must be removed after normal completion');

  // 7c. Internal abort triggered by loader.hide() on an unresponsive operation (never hangs)
  let hideSignal;
  const hidePending = loader.track(
    (_update, signal) => new Promise(() => {
      hideSignal = signal;
    }),
    0
  );
  loader.hide();
  assert.equal(hideSignal.aborted, true);
  await assert.rejects(() => hidePending, { name: 'AbortError' });

  // 7d. setTheme('auto') binds/unbinds matchMedia listener dynamically
  mediaState.matches = false;
  assert.equal(mediaState.listeners.size, 0);
  loader.setTheme('auto');
  assert.equal(host.getAttribute('data-theme'), 'light');
  assert.equal(mediaState.listeners.size, 1);

  mediaState.matches = true;
  for (const fn of mediaState.listeners) fn({ matches: true });
  assert.equal(host.getAttribute('data-theme'), 'dark');

  loader.setTheme('light');
  assert.equal(mediaState.listeners.size, 0);
  assert.equal(host.getAttribute('data-theme'), 'light');

  // 7e. setBeverage() updates scene dataset cleanly & ignores invalid values
  loader.setBeverage('cappuccino');
  assert.equal(scene.dataset.beverage, 'cappuccino');
  loader.setBeverage('lungo');
  assert.equal(scene.dataset.beverage, 'lungo');
  loader.setBeverage('matcha-invalid');
  assert.equal(scene.dataset.beverage, 'lungo');

  loader.destroy();
});

// ---------------------------------------------------------------------------
// Case 8: visibilitychange pauses animation/audio on hidden tab and resumes
// ---------------------------------------------------------------------------
test('8. visibilitychange sets data-paused="true" and stops/resumes audio cleanly', () => {
  const mount = document.createElement('div');
  const loader = createLithaLoader({ mount, showDelay: 0, sound: true, autoClose: false });
  const host = mount.children[0];

  loader.show(20);
  assert.equal(host.getAttribute('data-paused'), null);
  const startedBefore = audioStats.startedSources;

  document.hidden = true;
  document.dispatchEvent({ type: 'visibilitychange' });
  assert.equal(host.getAttribute('data-paused'), 'true');

  document.hidden = false;
  document.dispatchEvent({ type: 'visibilitychange' });
  assert.equal(host.getAttribute('data-paused'), null);
  assert.ok(audioStats.startedSources > startedBefore, 'Audio should resume when tab becomes visible');

  loader.destroy();
});

// ---------------------------------------------------------------------------
// Case 9: LithaCoffeeLoaderElement.track() synchronizes open attribute & DOM events
// ---------------------------------------------------------------------------
test('9. LithaCoffeeLoaderElement.track() syncs open attribute and emits litha-open, litha-progress, litha-ready, litha-close', async () => {
  const TestableLithaElement = createTestableElementClass();
  const el = new TestableLithaElement();
  el._attrs.set('auto-close', 'false');
  el._attrs.set('show-delay', '0');
  el.connectedCallback();

  const res = await el.track(async (update) => {
    assert.equal(el.open, true);
    update(45);
    update(90);
    return 'wc-tracked';
  }, 10);

  assert.equal(res, 'wc-tracked');
  assert.equal(el._events.filter((e) => e.type === 'litha-open').length, 1);
  assert.equal(el._events.filter((e) => e.type === 'litha-ready').length, 1);
  assert.deepEqual(
    el._events.filter((e) => e.type === 'litha-progress').map((e) => e.detail.progress),
    [10, 45, 90]
  );

  el._loader.hide();
  assert.equal(el.open, false);
  assert.equal(el._events.filter((e) => e.type === 'litha-close').length, 1);

  el.disconnectedCallback();
});

// ---------------------------------------------------------------------------
// Case 10: Procedural Web Audio physics (triangle pump, progress cavity modulation, D5->G5 ready chime)
// ---------------------------------------------------------------------------
test('10. Procedural audio uses triangle pump, modulates filters with progress, and plays D5->G5 chime only when unmuted', () => {
  const mount = document.createElement('div');

  // 10a. Muted by default (sound: false) must never instantiate AudioContext or play chime
  const mutedLoader = createLithaLoader({ mount, showDelay: 0, sound: false, autoClose: false });
  const ctxBeforeMuted = audioStats.contexts.length;
  mutedLoader.show(10);
  mutedLoader.setProgress(60);
  mutedLoader.complete();
  assert.equal(audioStats.contexts.length, ctxBeforeMuted, 'Muted loader must not create AudioContext');
  mutedLoader.destroy();

  // 10b. Unmuted (sound: true) uses triangle pump, modulates filter frequencies, and plays 588 Hz -> 784 Hz chime on complete()
  const loader = createLithaLoader({ mount, showDelay: 0, sound: true, autoClose: false });
  loader.show(5);
  loader.setProgress(45);
  loader.setProgress(85);
  assert.ok(audioStats.oscTypes.includes('triangle'), 'Pump oscillator must use triangle wave for Missing Fundamental harmonics');
  assert.ok(audioStats.freqTargets.length >= 4, 'Filter frequencies must modulate smoothly with progress');

  loader.complete();
  assert.ok(audioStats.chimeFreqs.includes(588), 'Ready chime must play D5 (588 Hz)');
  assert.ok(audioStats.chimeFreqs.includes(784), 'Ready chime must play G5 (784 Hz)');

  loader.destroy();
});

// ---------------------------------------------------------------------------
// Case 11: messageMode ('fun' | 'rse' | 'mixed') & custom accent/paper/labels
// ---------------------------------------------------------------------------
test('11. Supports messageMode (fun, rse, mixed) and custom accent, paper, and labels', () => {
  const mount = document.createElement('div');

  // 11a. Fun mode displays humorous dev-coffee message immediately
  const funLoader = createLithaLoader({
    mount,
    showDelay: 0,
    autoClose: false,
    messageMode: 'fun',
    accent: '#D97706',
    paper: '#FFFDF7',
    labels: { title: 'Pause café personnalisée' },
  });
  const funHost = mount.children[0];
  const funText = funHost.shadowRoot.querySelector('.eco-text').textContent;
  const funTitle = funHost.shadowRoot.querySelector('h2');
  funLoader.show(20);
  assert.ok(
    /9 bars|arabica|caféine|npm install/i.test(funText),
    `Expected humorous dev-coffee message in fun mode, got: ${funText}`
  );
  assert.equal(funHost.style.getPropertyValue('--litha-accent'), '#D97706');
  assert.equal(funHost.style.getPropertyValue('--litha-paper'), '#FFFDF7');
  assert.equal(funTitle.textContent, 'Pause café personnalisée');
  funLoader.destroy();

  // 11b. RSE mode starts with motto or official Litha RSE copy
  const rseLoader = createLithaLoader({ mount, showDelay: 0, autoClose: false, messageMode: 'rse' });
  const rseHost = mount.children[1];
  const rseText = rseHost.shadowRoot.querySelector('.eco-text').textContent;
  assert.ok(rseText.length > 10);
  assert.equal(/npm install|arabica compilé/i.test(rseText), false);
  rseLoader.destroy();

  // 11c. Web Component supports message-mode="fun" attribute
  const TestableLithaElement = createTestableElementClass();
  const el = new TestableLithaElement();
  el._attrs.set('message-mode', 'fun');
  el._attrs.set('auto-close', 'false');
  el.connectedCallback();
  const wcHost = document.body.children[document.body.children.length - 1];
  const wcEco = wcHost.shadowRoot.querySelector('.eco-text').textContent;
  assert.ok(/9 bars|arabica|caféine|npm install/i.test(wcEco), `Expected fun message on Web Component, got: ${wcEco}`);
  el.disconnectedCallback();
});
