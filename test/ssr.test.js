import test from 'node:test';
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

test('SSR: runs cleanly in pure Node.js where document and HTMLElement are strictly undefined', async () => {
  assert.equal(typeof globalThis.document, 'undefined');
  assert.equal(typeof globalThis.HTMLElement, 'undefined');

  const { createLithaLoader, createCoffeePreview, defineLithaLoader } = await import(resolveEntryUrl());

  let completed = false;
  const loader = createLithaLoader({
    theme: 'auto',
    beverage: 'espresso',
    onComplete: () => { completed = true; },
  });

  loader.show(10);
  loader.setProgress(50);
  loader.setTheme('dark');
  loader.setBeverage('cappuccino');
  loader.setReducedMotion(true);

  const result = await loader.track(async (update, signal) => {
    assert.equal(signal.aborted, false);
    update(80);
    return 'ssr-ok';
  }, 0);

  assert.equal(result, 'ssr-ok');
  assert.equal(completed, true);

  // Pre-aborted AbortSignal in SSR must reject cleanly without hanging
  const preAborted = AbortSignal.abort(new DOMException('Pre-aborted', 'AbortError'));
  await assert.rejects(
    () => loader.track(async () => 'never', { signal: preAborted }),
    { name: 'AbortError' }
  );

  // Custom reason abort in SSR
  const ac = new AbortController();
  ac.abort(new Error('ssr-aborted'));
  await assert.rejects(
    () => loader.track(async () => 'never', { signal: ac.signal }),
    /ssr-aborted/
  );

  loader.destroy();

  const preview = createCoffeePreview({ level: 0.7 });
  assert.equal(typeof preview.update, 'function');
  preview.update({ level: 1 });
  assert.doesNotThrow(() => defineLithaLoader());
});
