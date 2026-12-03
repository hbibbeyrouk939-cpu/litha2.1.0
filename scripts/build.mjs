import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { gzipSync, brotliCompressSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

function compactStylesSource(src) {
  return src.replace(/`([\s\S]*?)`/g, (m, inner) => {
    if (!inner.includes(':host') && !inner.includes('.scene')) return m;
    const c = inner
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\s*\n\s*/g, '\n')
      .replace(/\s*([{};>])\s*/g, '$1')
      .replace(/;\}/g, '}');
    return '`' + c.trim() + '`';
  });
}

function minifyTemplatesPlugin() {
  return {
    name: 'minify-css-templates',
    setup(build) {
      build.onLoad({ filter: /src\/styles\.js$/ }, async (args) => {
        const src = await readFile(args.path, 'utf8');
        return { contents: compactStylesSource(src), loader: 'js' };
      });
    },
  };
}

async function buildFallbackBundle() {
  const order = ['styles.js', 'svg.js', 'audio.js', 'loader.js', 'preview.js', 'index.js'];
  const chunks = [];
  for (const file of order) {
    let code = await readFile(path.join(root, 'src', file), 'utf8');
    if (file === 'styles.js') code = compactStylesSource(code);
    // Strip relative ESM imports between internal src/ files
    code = code.replace(/^import[\s\S]*?from\s+['"]\.\/[^'"]+['"];\s*$/gm, '');
    if (file !== 'index.js') {
      // Strip internal export keywords (public API is re-exported cleanly at the bottom)
      code = code.replace(/^export\s+(?=(?:const|let|var|async\s+function|function|class)\b)/gm, '');
      code = code.replace(/^export\s+\{[^}]+\};\s*$/gm, '');
    } else {
      code = code.replace(/^export\s+\{\s*createLithaLoader,\s*createCoffeePreview\s*\};\s*$/gm, '');
      code = code.replace(/^export\s+(?=(?:class|function)\b)/gm, '');
    }
    chunks.push(code.replace(/^\s+/gm, "").replace(/\n+/g, "\n").trim());
  }

  const coreBody = chunks.join('\n');
  const esmCore = `${coreBody}\nexport { createLithaLoader, createCoffeePreview, LithaCoffeeLoaderElement, defineLithaLoader };\n`;
  const esmElement = `import { defineLithaLoader, LithaCoffeeLoaderElement } from './litha.js';\ndefineLithaLoader();\nexport { defineLithaLoader, LithaCoffeeLoaderElement };\n`;
  const iifeCode = `var LithaCoffeeLoading=(()=>{${coreBody}\ndefineLithaLoader();return{createLithaLoader,createCoffeePreview,LithaCoffeeLoaderElement,defineLithaLoader};})();`;

  await writeFile(path.join(root, 'dist/litha.js'), esmCore, 'utf8');
  await writeFile(path.join(root, 'dist/element.js'), esmElement, 'utf8');
  return iifeCode;
}

async function buildPackage() {
  await mkdir(path.join(root, 'dist'), { recursive: true });
  await mkdir(path.join(root, 'demo'), { recursive: true });
  await mkdir(path.join(root, 'defis'), { recursive: true });

  let esbuild = null;
  try {
    esbuild = await import('esbuild');
  } catch {
    esbuild = null;
  }

  let fullIifeCode;
  if (esbuild) {
    await esbuild.build({
      entryPoints: [path.join(root, 'src/index.js')],
      outfile: path.join(root, 'dist/litha.js'),
      bundle: true,
      format: 'esm',
      minify: true,
      sourcemap: true,
      target: ['es2022'],
      legalComments: 'none',
      plugins: [minifyTemplatesPlugin()],
    });

    await esbuild.build({
      entryPoints: [path.join(root, 'src/element.js')],
      outfile: path.join(root, 'dist/element.js'),
      bundle: true,
      format: 'esm',
      minify: true,
      sourcemap: true,
      target: ['es2022'],
      plugins: [
        {
          name: 'externalize-core',
          setup(build) {
            build.onResolve({ filter: /^\.\/index\.js$/ }, () => ({
              path: './litha.js',
              external: true,
            }));
          },
        },
      ],
    });

    const fullIifeResult = await esbuild.build({
      stdin: {
        contents: `
          export * from './src/index.js';
          import { defineLithaLoader } from './src/index.js';
          defineLithaLoader();
        `,
        resolveDir: root,
        loader: 'js',
      },
      bundle: true,
      format: 'iife',
      globalName: 'LithaCoffeeLoading',
      minify: true,
      write: false,
      target: ['es2022'],
      legalComments: 'none',
      plugins: [minifyTemplatesPlugin()],
    });
    fullIifeCode = fullIifeResult.outputFiles[0].text;
  } else {
    fullIifeCode = await buildFallbackBundle();
  }

  const coreBuf = await readFile(path.join(root, 'dist/litha.js'));
  const coreGz = gzipSync(coreBuf, { level: 9 });
  const coreBr = brotliCompressSync(coreBuf);
  const elemBuf = await readFile(path.join(root, 'dist/element.js'));
  const elemGz = gzipSync(elemBuf, { level: 9 });

  const lithaRaw = coreBuf.byteLength;
  const lithaGzKb = (coreGz.byteLength / 1024).toFixed(2);
  const lithaBrKb = (coreBr.byteLength / 1024).toFixed(2);
  const elRaw = elemBuf.byteLength;
  const elGzKb = (elemGz.byteLength / 1024).toFixed(2);

  const sizeBadge = `${lithaGzKb} Ko gzip · ${lithaBrKb} Ko brotli (${(lithaRaw / 1024).toFixed(1)} Ko brut — SVG + CSS + Web Audio inclus)`;

  // Keep README.md bundle metrics strictly synchronized with every build
  const readmePath = path.join(root, 'README.md');
  if (existsSync(readmePath)) {
    let md = await readFile(readmePath, 'utf8');
    md = md.replace(
      /(`dist\/litha\.js`\s*:\s*\*\*)[0-9\s\u00a0\u202f,]+ B brut\*\* \(\*\*[0-9.]+ Ko gzip\*\* · \*\*[0-9.]+ Ko brotli\*\*\)/,
      `$1${lithaRaw.toLocaleString('fr-FR')} B brut** (**${lithaGzKb} Ko gzip** · **${lithaBrKb} Ko brotli**)`
    );
    md = md.replace(
      /(`dist\/element\.js`\s*:\s*\*\*)[0-9\s\u00a0\u202f,]+ B brut\*\* \(\*\*[0-9.]+ Ko gzip\*\*\)/,
      `$1${elRaw.toLocaleString('fr-FR')} B brut** (**${elGzKb} Ko gzip**)`
    );
    await writeFile(readmePath, md, 'utf8');
  }

  let demoHtml = await readFile(path.join(root, 'demo/index.html'), 'utf8');
  demoHtml = demoHtml.replace(
    /(<strong id="bundle-size-cell" data-bundle-size>)[^<]*(<\/strong>)/,
    `$1${sizeBadge}$2`
  );
  demoHtml = demoHtml.replace(
    /(<span data-bundle-gz>)[^<]*(<\/span>)/g,
    `$1${lithaGzKb} Ko$2`
  );
  await writeFile(path.join(root, 'demo/index.html'), demoHtml, 'utf8');

  const importPattern = /<script\s+type="module">\s*import\s*\{([^}]+)\}\s*from\s*['"]\.\.\/dist\/litha\.js['"]\s*;/;
  if (!importPattern.test(demoHtml)) {
    throw new Error('Could not find expected module import in demo/index.html');
  }

  const standaloneHtml = demoHtml.replace(
    importPattern,
    (_, imports) =>
      `<script>\n${fullIifeCode}\n(() => {\nconst {${imports}} = globalThis.LithaCoffeeLoading;`
  );
  const lastScriptIdx = standaloneHtml.lastIndexOf('</script>');
  const finalStandalone =
    standaloneHtml.slice(0, lastScriptIdx) +
    '\n})();\n</script>' +
    standaloneHtml.slice(lastScriptIdx + '</script>'.length);
  await writeFile(path.join(root, 'demo/standalone.html'), finalStandalone, 'utf8');

  const rootIndexHtml = demoHtml.replace(
    /from\s*['"]\.\.\/dist\/litha\.js['"]/,
    "from './dist/litha.js'"
  );
  await writeFile(path.join(root, 'index.html'), rootIndexHtml, 'utf8');
  await writeFile(path.join(root, 'defis/index.html'), demoHtml, 'utf8');

  const mode = esbuild ? 'esbuild' : 'fallback-esm';
  console.log(`[${mode}] dist/litha.js: ${lithaRaw} B raw | ${lithaGzKb} KB gzip | ${lithaBrKb} KB brotli`);
  console.log(`[${mode}] dist/element.js: ${elRaw} B raw | ${elGzKb} KB gzip`);
}

buildPackage().catch((err) => {
  console.error(err);
  process.exit(1);
});
