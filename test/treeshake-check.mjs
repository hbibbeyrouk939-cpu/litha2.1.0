import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

async function main() {
  const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
  const coreBuf = await readFile(path.join(root, 'dist/litha.js'));
  const elementBuf = await readFile(path.join(root, 'dist/element.js'));
  const coreText = coreBuf.toString('utf8');
  const elementText = elementBuf.toString('utf8');

  // 1. Zero runtime dependencies & accurate sideEffects manifest
  assert.equal(pkg.dependencies, undefined, 'Runtime dependencies must be omitted (0 dependencies)');
  assert.deepEqual(pkg.sideEffects, ['./dist/element.js'], 'sideEffects must explicitly preserve ./dist/element.js');

  // 2. Verify gzipped dist/litha.js stays strictly within the < 15 KB gzip budget (SVG + CSS + Web Audio included)
  const coreGz = gzipSync(coreBuf, { level: 9 });
  const coreGzKb = coreGz.byteLength / 1024;
  console.log(`dist/litha.js: ${coreBuf.byteLength} B raw | ${coreGz.byteLength} B (${coreGzKb.toFixed(2)} KB) gzip`);
  assert.ok(coreGz.byteLength < 15360, `Expected dist/litha.js < 15 KB gzip, got ${coreGzKb.toFixed(2)} KB`);

  // 3. Static performance & purity assertions on built dist/litha.js
  assert.equal(coreText.includes('will-change'), false, 'dist/litha.js must contain 0 will-change declarations');
  assert.equal(coreText.includes('background-position'), false, 'dist/litha.js must contain 0 background-position animations');
  assert.equal(coreText.includes('backdrop-filter'), false, 'dist/litha.js must contain 0 backdrop-filter declarations');
  assert.equal(coreText.includes('feGaussianBlur'), false, 'dist/litha.js must contain 0 feGaussianBlur filters');
  assert.ok(elementText.includes('defineLithaLoader'), 'dist/element.js must invoke defineLithaLoader');

  // 4. Real bundler tree-shaking verification via esbuild when installed
  let esbuild;
  try {
    esbuild = await import('esbuild');
  } catch {
    console.log('esbuild not installed locally; static checks passed.');
    return;
  }

  // 4a. Side-effect-only import of pure core should tree-shake away cleanly
  const pureRes = await esbuild.build({
    stdin: {
      contents: `import './dist/litha.js';`,
      resolveDir: root,
      loader: 'js',
    },
    bundle: true,
    format: 'esm',
    minify: true,
    treeShaking: true,
    write: false,
  });
  const pureOut = pureRes.outputFiles[0].text.trim();
  assert.equal(pureOut.length, 0, `Pure core side-effect import should tree-shake to 0 B, got ${pureOut.length} B`);

  // 4b. Side-effect import of ./dist/element.js MUST retain customElements registration
  const elemRes = await esbuild.build({
    stdin: {
      contents: `import './dist/element.js';`,
      resolveDir: root,
      loader: 'js',
    },
    bundle: true,
    format: 'esm',
    minify: true,
    treeShaking: true,
    write: false,
  });
  const elemOut = elemRes.outputFiles[0].text;
  assert.ok(elemOut.includes('litha-coffee-loader'), 'Bundled ./dist/element.js must preserve custom element registration');
  console.log(`Tree-shaking verified: pure unused import = 0 B | ./element bundle = ${elemOut.length} B (registration preserved).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
