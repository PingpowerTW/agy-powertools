import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';
import { assembleRawNativeScripts } from '../lib/native-host.mjs';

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
