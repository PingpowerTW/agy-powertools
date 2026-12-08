import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';

export function assembleRawNativeScripts(libDir) {
  const sshPaste = readFileSync(join(libDir, 'native-ssh-paste.mjs'), 'utf8').replaceAll('export function', 'function');
  const sidebarDrop = readFileSync(join(libDir, 'native-sidebar-drop.mjs'), 'utf8').replaceAll('export function', 'function');
  const composerDrop = readFileSync(join(libDir, 'native-composer-drop.mjs'), 'utf8').replaceAll('export function', 'function');
  const autoAllow = readFileSync(join(libDir, 'native-auto-allow.mjs'), 'utf8').replaceAll('export function', 'function');
  const motion = readFileSync(join(libDir, 'native-motion.mjs'), 'utf8')
    .replaceAll('export const', 'const')
    .replaceAll('export function', 'function');
  const orderedJs = [
    'native-client.js',
    'native-i18n.js',
    'calendar-vendor.js',
    'native-fonts.js',
    'native-panels.js',
    'native-sidebar-monitor.js',
    'native-ui.js'
  ].map(name => readFileSync(join(libDir, name), 'utf8'));
  return [sshPaste, sidebarDrop, composerDrop, autoAllow, motion, ...orderedJs].join('\n');
}

export function buildNativeBundle(rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')) {
  const libDir = join(rootDir, 'lib');
  const rawScripts = assembleRawNativeScripts(libDir);
  const srcHash = createHash('sha256').update(rawScripts).digest('hex').slice(0, 16);
  const result = transformSync(rawScripts, {
    loader: 'js',
    minifyWhitespace: true,
    minifySyntax: true,
    minifyIdentifiers: false,
    legalComments: 'none',
    target: 'chrome124'
  });
  const outPath = join(libDir, 'native-scripts.min.js');
  const output = `/* agy-src-sha256:${srcHash} */\n${result.code}`;
  writeFileSync(outPath, output, 'utf8');
  const rawBytes = Buffer.byteLength(rawScripts, 'utf8');
  const minBytes = Buffer.byteLength(output, 'utf8');
  const savingsPct = rawBytes > 0 ? Number((((rawBytes - minBytes) / rawBytes) * 100).toFixed(2)) : 0;
  return { outPath, srcHash, rawBytes, minBytes, savingsPct };
}

const isDirectRun = (() => {
  if (!process.argv[1]) return false;
  const norm = p => (process.platform === 'win32' ? resolve(p).toLowerCase() : resolve(p));
  return norm(fileURLToPath(import.meta.url)) === norm(process.argv[1]);
})();

if (isDirectRun) {
  const stats = buildNativeBundle();
  console.log(JSON.stringify({
    out: 'lib/native-scripts.min.js',
    srcHash: stats.srcHash,
    rawKiB: Number((stats.rawBytes / 1024).toFixed(1)),
    minKiB: Number((stats.minBytes / 1024).toFixed(1)),
    savingsPct: stats.savingsPct
  }));
}
