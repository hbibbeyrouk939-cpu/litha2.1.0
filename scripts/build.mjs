import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

function minifyTemplatesPlugin() {
  return {
    name: 'minify-css-templates',
    setup(build) {
      build.onLoad({ filter: /src\/styles\.js$/ }, async (args) => {
        const src = await readFile(args.path, 'utf8');
        const compact = src.replace(/`([\s\S]*?)`/g, (m, inner) => {
          if (!inner.includes(':host') && !inner.includes('.scene')) return m;
          const c = inner
            .replace(/\/\*[\s\S]*?\*\//g, '')
            .replace(/\s*\n\s*/g, '\n')
            .replace(/\s*([{};>])\s*/g, '$1')
            .replace(/;\}/g, '}');
          return '`' + c.trim() + '`';
        });
        return { contents: compact, loader: 'js' };
      });
    },
  };
}

async function buildPackage() {
  await mkdir(path.join(root, 'dist'), { recursive: true });
  await mkdir(path.join(root, 'demo'), { recursive: true });
  await mkdir(path.join(root, 'defis'), { recursive: true });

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

  const coreBuf = await readFile(path.join(root, 'dist/litha.js'));
  const coreGz = gzipSync(coreBuf, { level: 9 });
  const elemBuf = await readFile(path.join(root, 'dist/element.js'));
  const elemGz = gzipSync(elemBuf, { level: 9 });
  const sizeBadge = `${(coreGz.byteLength / 1024).toFixed(2)} Ko gzip (${(coreBuf.byteLength / 1024).toFixed(1)} Ko brut)`;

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
  const fullIifeCode = fullIifeResult.outputFiles[0].text;

  let demoHtml = await readFile(path.join(root, 'demo/index.html'), 'utf8');
  demoHtml = demoHtml.replace(
    /(<strong id="bundle-size-cell" data-bundle-size>)[^<]*(<\/strong>)/,
    `$1${sizeBadge}$2`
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

  console.log(`dist/litha.js: ${coreBuf.byteLength} B raw | ${(coreGz.byteLength / 1024).toFixed(2)} KB gzip`);
  console.log(`dist/element.js: ${elemBuf.byteLength} B raw | ${(elemGz.byteLength / 1024).toFixed(2)} KB gzip`);
}

buildPackage().catch((err) => {
  console.error(err);
  process.exit(1);
});
