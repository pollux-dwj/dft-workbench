import { readFile, writeFile, rename, mkdir, readdir, copyFile } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEMPLATE_PATH = path.join(ROOT, 'src', 'client.template.js');
const STYLE_DIR = path.join(ROOT, 'src', 'styles');
const UI_DIR = path.join(ROOT, 'src', 'ui');
const CLIENT_OUT = path.join(ROOT, 'client.js');
const HOST_SRC = path.join(ROOT, 'src', 'index.js');
const HOST_OUT = path.join(ROOT, 'index.js');

// Git users on Windows may check text files out with CRLF. Build outputs stay
// LF regardless of the checkout so byte-level freshness checks are portable.
function normalizeText(text) {
  return text.replace(/\r\n?/g, '\n');
}

function countOccurrences(haystack, needle) {
  let count = 0;
  let index = 0;
  while ((index = haystack.indexOf(needle, index)) !== -1) {
    count += 1;
    index += needle.length;
  }
  return count;
}

async function writeAtomically(target, text) {
  const temp = `${target}.tmp`;
  await writeFile(temp, text, 'utf8');
  await rename(temp, target);
}

async function build() {
  const styleFiles = (await readdir(STYLE_DIR)).filter((name) => name.endsWith('.css')).sort();
  const uiFiles = (await readdir(UI_DIR)).filter((name) => name.endsWith('.js')).sort();
  if (styleFiles.length === 0) throw new Error('No CSS files found under src/styles');
  if (uiFiles.length === 0) throw new Error('No UI modules found under src/ui');

  const [template, hostSource, ...parts] = (await Promise.all([
    readFile(TEMPLATE_PATH, 'utf8'),
    readFile(HOST_SRC, 'utf8'),
    ...styleFiles.map((name) => readFile(path.join(STYLE_DIR, name), 'utf8')),
    ...uiFiles.map((name) => readFile(path.join(UI_DIR, name), 'utf8')),
  ])).map(normalizeText);

  const styleTexts = parts.slice(0, styleFiles.length);
  const uiTexts = parts.slice(styleFiles.length);
  const css = styleTexts.join('\n');
  const ui = uiTexts.join('\n\n');

  if (!css.trim()) throw new Error('Combined CSS is empty');
  if (/<\/style/i.test(css)) throw new Error('Combined CSS contains a literal </style sequence');
  if (/\/\*__DFT_/.test(css)) throw new Error('Combined CSS contains a build marker');
  if (!ui.trim()) throw new Error('Combined UI code is empty');
  if (/<\/script/i.test(ui)) throw new Error('Combined UI code contains a literal </script sequence');
  if (/\/\*__DFT_/.test(ui)) throw new Error('Combined UI code contains a build marker');
  if (!/function\s+createDftBenchApp\s*\(/.test(ui)) throw new Error('UI bundle is missing createDftBenchApp');
  if (!/function\s+DftBenchShell\s*\(/.test(ui)) throw new Error('UI bundle is missing DftBenchShell');
  if (!/function\s+DftBenchIcon\s*\(/.test(ui)) throw new Error('UI bundle is missing DftBenchIcon');

  const cssMarker = "/*__DFT_CSS__*/ ''";
  if (countOccurrences(template, cssMarker) !== 1) {
    throw new Error(`CSS build marker must occur exactly once, found ${countOccurrences(template, cssMarker)}`);
  }
  const uiMarker = '/*__DFT_UI__*/';
  if (countOccurrences(template, uiMarker) !== 1) {
    throw new Error(`UI build marker must occur exactly once, found ${countOccurrences(template, uiMarker)}`);
  }

  let client = template
    .replace(cssMarker, () => JSON.stringify(css))
    .replace(uiMarker, () => ui);

  if (/\/\*__DFT_/.test(client)) throw new Error('Unresolved build marker remains in client.js');
  if (!client.includes('window.__ModuleLoader__.load({')) {
    throw new Error('client template is missing the DSH module loader wrapper');
  }
  if (!hostSource.trim()) throw new Error('src/index.js is empty');

  // Compile-only validation catches JS syntax errors before the host reloads.
  new vm.Script(client, { filename: 'client.js' });

  await mkdir(ROOT, { recursive: true });
  await writeAtomically(CLIENT_OUT, client.endsWith('\n') ? client : `${client}\n`);
  await writeAtomically(HOST_OUT, hostSource.endsWith('\n') ? hostSource : `${hostSource}\n`);

  const clientBytes = Buffer.byteLength(client, 'utf8');
  const cssBytes = Buffer.byteLength(css, 'utf8');
  console.log(`[dft-research-bench] built client.js (${(clientBytes / 1024).toFixed(1)} KiB) from ${uiFiles.length} UI modules and ${styleFiles.length} stylesheets (${(cssBytes / 1024).toFixed(1)} KiB CSS).`);
  console.log(`[dft-research-bench] modules: ${uiFiles.join(', ')}`);
  console.log('[dft-research-bench] built index.js from src/index.js.');
}

build().catch((error) => {
  console.error('[dft-research-bench] build failed:', error && error.stack ? error.stack : error);
  process.exitCode = 1;
});
