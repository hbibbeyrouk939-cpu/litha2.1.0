import { applyStyles } from './styles.js';
import {
  ECO_ICONS, DEFAULT_ECO_TIPS, DEFAULT_FUN_TIPS, SOUND_ICON_OFF, SOUND_ICON_ON,
  buildIllustration, buildMiniGlass, cloneIllustration, cloneMiniGlass, nextUid,
} from './svg.js';
import { createAudioEngine, unrefTimer } from './audio.js';

export const defaultLabels = {
  brand: 'Litha Espresso',
  tagline: 'Made with respect',
  motto: 'Parce que derrière chaque ligne de code se cache parfois une bonne tasse de café !',
  title: 'Votre espresso se prépare',
  ready: 'Votre café est prêt à être dégusté !',
  waiting: 'Mouture et pré-infusion en cours…',
  pouring: 'Extraction en cours…',
  finalizing: 'Formation de la crema…',
  served: 'Chargement terminé.',
  readyNote: 'Prêt à déguster',
  dismiss: 'Masquer l’animation',
  continue: 'Déguster',
  progress: 'Progression du chargement',
  dockRegion: 'Progression du chargement Litha',
  minimize: 'En arrière-plan',
  restore: 'Afficher',
  dismissReceipt: 'Fermer',
  soundOn: 'Désactiver le son d’extraction',
  soundOff: 'Activer le son d’extraction',
};

const DRINKS = ['espresso', 'lungo', 'cappuccino'];
const sa = (el, k, v) => el.setAttribute(k, v);
const st = (el, t) => { if (el.textContent !== t) el.textContent = t; };

function abortErr(msg = 'The operation was aborted.') {
  if (typeof DOMException === 'function') return new DOMException(msg, 'AbortError');
  const e = new Error(msg); e.name = 'AbortError'; return e;
}

function getDeepActiveElement(doc = typeof document !== 'undefined' ? document : null) {
  let el = doc?.activeElement ?? null;
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
  return el;
}

async function runAbortable(op, cfg, onUp, h) {
  const o = typeof cfg === 'object' && cfg !== null ? cfg : { initialPercent: cfg };
  const ext = o.signal;
  if (ext?.aborted) throw ext.reason ?? abortErr();
  h?.s?.(o.initialPercent ?? null);
  const c = new AbortController();
  h?.c?.(c);

  let onInternalAbort;
  const abortPromise = new Promise((_, reject) => {
    onInternalAbort = () => reject(c.signal.reason ?? abortErr());
    if (c.signal.aborted) {
      onInternalAbort();
    } else {
      c.signal.addEventListener('abort', onInternalAbort, { once: true });
    }
  });

  const onExternalAbort = () => {
    const r = ext.reason ?? abortErr();
    if (!c.signal.aborted) c.abort(r);
    h?.a?.();
  };
  ext?.addEventListener('abort', onExternalAbort, { once: true });

  let opPromise;
  try {
    try {
      opPromise = Promise.resolve(typeof op === 'function' ? op(onUp, c.signal) : op);
    } catch (syncErr) {
      opPromise = Promise.reject(syncErr);
    }
    opPromise.catch(() => {});
    const res = await Promise.race([opPromise, abortPromise]);
    h?.ok?.(c);
    return res;
  } catch (e) {
    h?.err?.(c);
    throw e;
  } finally {
    ext?.removeEventListener('abort', onExternalAbort);
    c.signal.removeEventListener('abort', onInternalAbort);
    h?.end?.(c);
  }
}

export function resolveTheme(t) {
  if (t === 'dark' || t === 'light') return t;
  return typeof globalThis !== 'undefined' && typeof globalThis.matchMedia === 'function' && globalThis.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function createLithaLoader(options = {}) {
  if (typeof document === 'undefined') {
    const n = () => {};
    return {
      show: n, setProgress: n, complete: n, hide: n, destroy: n, setTheme: n, setBeverage: n, setReducedMotion: n,
      async track(op, cfg = null) { const r = await runAbortable(op, cfg, n); options.onComplete?.(); return r; },
    };
  }

  const uid = nextUid('litha');
  const L = { ...defaultLabels, ...options.labels };
  const hasCus = Array.isArray(options.ecoTips) && options.ecoTips.length > 0;
  const msgMode = options.messageMode === 'fun' || options.messageMode === 'rse' ? options.messageMode : 'mixed';
  const buildTips = () => {
    if (hasCus) return options.ecoTips;
    if (msgMode === 'fun') return DEFAULT_FUN_TIPS;
    const base = L.motto ? [{ icon: 'cup', text: L.motto }] : [];
    if (msgMode === 'rse') return [...base, ...DEFAULT_ECO_TIPS];
    const mixed = [...base];
    const maxLen = Math.max(DEFAULT_FUN_TIPS.length, DEFAULT_ECO_TIPS.length);
    for (let i = 0; i < maxLen; i++) {
      if (DEFAULT_FUN_TIPS[i]) mixed.push(DEFAULT_FUN_TIPS[i]);
      if (DEFAULT_ECO_TIPS[i]) mixed.push(DEFAULT_ECO_TIPS[i]);
    }
    return mixed;
  };
  const eco = buildTips();
  const showEco = options.showEcoTips !== false;
  const adaptive = options.presentation === 'adaptive';
  const closeDelay = Number.isFinite(options.closeDelay) ? Math.max(0, options.closeDelay) : 1250;
  const showDelay = Number.isFinite(options.showDelay) ? Math.max(0, options.showDelay) : 120;
  const onComplete = typeof options.onComplete === 'function' ? options.onComplete : null;
  const onDismiss = typeof options.onDismiss === 'function' ? options.onDismiss : null;
  const onHide = typeof options._onHide === 'function' ? options._onHide : null;

  let thm = options.theme ?? 'light';
  let bev = DRINKS.includes(options.beverage) ? options.beverage : 'espresso';
  let snd = options.sound === true;
  let rm = options.reducedMotion === true;

  const host = document.createElement('div');
  const mount = options.mount ?? document.body;
  const root = host.attachShadow({ mode: 'open' });
  applyStyles(root, options.nonce);

  const sFrag = cloneIllustration(uid);
  const dlg = document.createElement('dialog');
  dlg.className = 'panel';
  sa(dlg, 'aria-labelledby', `${uid}-title`);
  sa(dlg, 'aria-describedby', `${uid}-status`);
  dlg.innerHTML = `<div class="top"><div class="brand-lockup"><span class="brand-dot" aria-hidden="true"></span><div class="brand-copy"><b class="top-brand"></b><span class="top-tagline"></span></div></div><div class="top-actions"><button class="icon-btn sound-btn" type="button" aria-pressed="false"></button><button class="dismiss-btn" type="button" autofocus></button></div></div>${sFrag ? '<div class="scene-mount"></div>' : buildIllustration(uid)}<div class="status"><div class="line"><h2 id="${uid}-title"></h2><span class="value" aria-hidden="true"></span></div><div class="progress-wrap" data-unknown="false"><progress class="progress-native" max="100"></progress><div class="progress-fill"></div></div><p id="${uid}-status" class="label" role="status" aria-live="polite" aria-atomic="true"></p><div class="footer-slot"><div class="eco-bar" aria-live="off"><span class="eco-icon-slot"></span><p class="eco-text"></p></div><div class="action-wrap"><p class="ready-note"></p><button class="action" type="button"></button></div></div></div>`;
  if (sFrag) dlg.querySelector('.scene-mount')?.replaceWith(sFrag);

  const mFrag = adaptive ? cloneMiniGlass(uid) : null;
  const dock = document.createElement('div');
  dock.className = 'dock';
  sa(dock, 'role', 'region');
  sa(dock, 'aria-label', L.dockRegion);
  dock.dataset.open = 'false';
  dock.inert = true;
  sa(dock, 'inert', '');
  dock.innerHTML = `${mFrag ? '<span class="mini-mount"></span>' : buildMiniGlass(uid)}<div class="dock-copy"><span class="dock-title"></span><span class="dock-label"></span></div><button type="button"></button>`;
  if (mFrag) dock.querySelector('.mini-mount')?.replaceWith(mFrag);

  const ann = document.createElement('span');
  ann.className = 'announcement';
  sa(ann, 'role', 'status');
  sa(ann, 'aria-live', 'polite');

  root.append(dlg);
  if (adaptive) root.append(dock, ann);
  if (options.accent) host.style.setProperty('--litha-accent', options.accent);
  if (options.paper) host.style.setProperty('--litha-paper', options.paper);

  const q = (s, b = root) => b.querySelector(s);
  const sc = q('.scene'), cf = q('.crema-fill'), ttl = q('h2'), pw = q('.progress-wrap'),
    pr = q('.progress-native'), vl = q('.value'), sts = q('.label'), sb = q('.sound-btn'),
    dm = q('.dismiss-btn'), eb = q('.eco-bar'), eis = q('.eco-icon-slot'), et = q('.eco-text'),
    aw = q('.action-wrap'), rn = q('.ready-note'), act = q('.action'),
    dt = q('.dock-title', dock), dl = q('.dock-label', dock), db = q('button', dock);

  const audio = createAudioEngine();
  let state = 'idle', pct = null, opener, dockOpen = false, openT, closeT,
    ecoT = null, ecoSwapT = null, ecoI = 0, gen = 0, actCtrl = null, mq, mqFn, paused = false;

  q('.top-brand').textContent = L.brand;
  q('.top-tagline').textContent = L.tagline;
  act.textContent = L.continue;
  rn.textContent = L.readyNote;
  sa(pr, 'aria-label', L.progress);
  if (adaptive) dm.textContent = L.minimize;
  else { dm.classList.add('is-icon'); dm.textContent = '×'; sa(dm, 'aria-label', L.dismiss); }

  const applyTheme = () => sa(host, 'data-theme', resolveTheme(thm));
  function syncThemeListener() {
    if (mq && mqFn) { mq.removeEventListener?.('change', mqFn); mq = mqFn = undefined; }
    if (thm === 'auto' && typeof globalThis !== 'undefined' && typeof globalThis.matchMedia === 'function') {
      mq = globalThis.matchMedia('(prefers-color-scheme: dark)');
      mqFn = () => applyTheme();
      mq.addEventListener?.('change', mqFn);
    }
  }
  const applyBev = () => { sc.dataset.beverage = bev; cf?.setAttribute('fill', bev === 'cappuccino' ? `url(#${uid}-foam)` : `url(#${uid}-crema)`); };
  const applyRm = () => { if (rm) sa(host, 'data-reduced-motion', 'true'); else host.removeAttribute('data-reduced-motion'); };
  const renderSnd = () => { sa(sb, 'aria-pressed', String(snd)); sa(sb, 'aria-label', snd ? L.soundOn : L.soundOff); sb.innerHTML = snd ? SOUND_ICON_ON : SOUND_ICON_OFF; };
  const setDock = (v) => { dockOpen = Boolean(v); dock.dataset.open = dockOpen ? 'true' : 'false'; dock.inert = !dockOpen; if (dockOpen) dock.removeAttribute('inert'); else sa(dock, 'inert', ''); };
  const renderEco = () => { if (!showEco || !eco.length) return; const t = eco[ecoI % eco.length]; eis.innerHTML = ECO_ICONS[t.icon && ECO_ICONS[t.icon] ? t.icon : 'leaf']; et.textContent = t.text; };
  const stopEco = () => { clearInterval(ecoT); clearTimeout(ecoSwapT); ecoT = ecoSwapT = null; et.style.opacity = eis.style.opacity = '1'; };
  const startEco = () => {
    stopEco();
    if (!showEco || eco.length <= 1) return;
    ecoT = unrefTimer(setInterval(() => {
      clearTimeout(ecoSwapT);
      et.style.opacity = eis.style.opacity = '0';
      ecoSwapT = unrefTimer(setTimeout(() => { ecoSwapT = null; if (state !== 'running') return; ecoI = (ecoI + 1) % eco.length; renderEco(); et.style.opacity = eis.style.opacity = '1'; }, 180));
    }, 3400));
  };

  applyTheme(); syncThemeListener(); applyBev(); applyRm(); renderSnd(); renderEco();

  const onVis = () => {
    if (typeof document === 'undefined') return;
    if (document.hidden) { paused = true; sa(host, 'data-paused', 'true'); audio.stop(); }
    else if (paused) { paused = false; host.removeAttribute('data-paused'); if (snd && state === 'running' && (dlg.open || dockOpen)) audio.start(pct ?? 20); }
  };
  document.addEventListener?.('visibilitychange', onVis);

  sb.addEventListener('click', () => { snd = !snd; renderSnd(); if (snd && state === 'running' && !document.hidden) audio.start(pct ?? 20); else audio.stop(); });
  dm.addEventListener('click', dismissDlg);
  act.addEventListener('click', () => hideInt('action'));
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); dismissDlg(); });
  db.addEventListener('click', () => { if (state === 'ready') hideInt('action'); else if (state === 'running') { setDock(false); dlg.showModal(); render(); } });
  mount.append(host);

  function render() {
    const rdy = state === 'ready', unk = pct === null, hd = rdy ? L.ready : L.title;
    const dp = unk ? '···' : `${Math.round(pct)} %`, ratio = unk ? 0.18 : pct / 100;
    if (dockOpen) {
      dock.dataset.state = state; dock.dataset.unknown = String(unk); dock.style.setProperty('--p', String(ratio));
      st(dt, hd); st(dl, rdy ? L.served : unk ? L.pouring : dp); st(db, rdy ? L.dismissReceipt : L.restore);
      return;
    }
    sc.dataset.state = state; sc.dataset.unknown = String(unk); sc.dataset.phase = !unk && pct <= 15 ? 'grind' : 'pour';
    sc.style.setProperty('--p', String(ratio));
    pw.dataset.unknown = String(unk); pw.style.setProperty('--p', String(unk ? 0 : pct / 100));
    st(ttl, hd); st(vl, dp);
    if (unk) pr.removeAttribute('value'); else pr.value = pct;
    st(sts, rdy ? L.served : unk || pct < 20 ? L.waiting : pct < 78 ? L.pouring : L.finalizing);
    aw.classList.toggle('is-visible', rdy); act.tabIndex = rdy ? 0 : -1; eb.classList.toggle('is-hidden', rdy || !showEco);
    if (snd && state === 'running' && !document.hidden) audio.setProgress(pct ?? 20);
  }

  function show(init = null) {
    if (state === 'destroyed') throw new Error('This Litha loader has been destroyed.');
    hideInt('reset', true);
    state = 'running'; ecoI = 0; renderEco(); setProgress(init); startEco();
    const open = () => {
      if (state !== 'running') return;
      opener = getDeepActiveElement(); dlg.showModal(); render();
      if (document.hidden) { paused = true; sa(host, 'data-paused', 'true'); } else if (snd) audio.start(pct ?? 20);
    };
    if (showDelay === 0) open(); else openT = unrefTimer(setTimeout(open, showDelay));
  }

  function setProgress(next) {
    if (state !== 'running') return;
    if (next !== null && !Number.isFinite(next)) throw new TypeError('Progress must be a finite number or null.');
    pct = next === null ? null : Math.min(adaptive ? 99 : 100, Math.max(0, next));
    render();
  }

  function complete() {
    if (state !== 'running') return;
    stopEco(); actCtrl = null;
    if (!dlg.open && !dockOpen) { audio.stop(); hideInt('complete-fast', true); onComplete?.(); onHide?.('complete-fast'); return; }
    if (snd && !document.hidden) audio.playReady(); else audio.stop();
    pct = 100; state = 'ready';
    if (adaptive) { closeDlg(); setDock(true); ann.textContent = L.ready; }
    render(); onComplete?.();
    if (options.autoClose !== false) closeT = unrefTimer(setTimeout(() => hideInt('auto-close'), closeDelay));
  }

  function hideInt(reason = 'programmatic', silent = false) {
    clearTimeout(openT); clearTimeout(closeT); openT = closeT = undefined;
    stopEco(); audio.stop();
    const was = state === 'running' || state === 'ready', c = actCtrl; actCtrl = null;
    if (c && !c.signal.aborted) c.abort(abortErr(`Litha loader closed (${reason}).`));
    gen++; if (state !== 'destroyed') state = 'idle';
    closeDlg();
    if ((root.activeElement === db || getDeepActiveElement() === db) && opener?.isConnected && typeof opener.focus === 'function') opener.focus({ preventScroll: true });
    setDock(false); ann.textContent = ''; opener = undefined;
    if (!silent && was) { if (reason === 'dismiss' || reason === 'action') onDismiss?.({ reason }); onHide?.(reason); }
  }

  function closeDlg() {
    if (!dlg.open) return;
    dlg.close();
    if (opener?.isConnected && typeof opener.focus === 'function') opener.focus({ preventScroll: true });
  }

  function dismissDlg() {
    if (!adaptive || state !== 'running') { hideInt('dismiss'); return; }
    closeDlg(); setDock(true); render();
  }

  function track(op, cfg = null) {
    let tk;
    return runAbortable(op, cfg, (x) => { if (tk === gen) setProgress(x); }, {
      s(i) { show(i); tk = gen; },
      c(x) { actCtrl = x; },
      a() { if (tk === gen) hideInt('abort'); },
      ok(x) { if (tk === gen) { if (actCtrl === x) actCtrl = null; complete(); } },
      err(x) { if (tk === gen) { if (actCtrl === x) actCtrl = null; hideInt('error'); } },
      end(x) { if (actCtrl === x) actCtrl = null; },
    });
  }

  function destroy() {
    hideInt('destroy', true); audio.destroy();
    document.removeEventListener?.('visibilitychange', onVis);
    thm = 'light'; syncThemeListener(); state = 'destroyed'; host.remove();
  }

  return {
    show, setProgress, complete, hide: () => hideInt('programmatic'), track, destroy,
    setTheme(t) { thm = t; applyTheme(); syncThemeListener(); },
    setBeverage(b) { if (DRINKS.includes(b)) { bev = b; applyBev(); } },
    setReducedMotion(f) { rm = Boolean(f); applyRm(); },
  };
}
