// Bundle the game into one self-contained HTML file — no server, no network.
// The JS modules are bundled, the CSS inlined, and the wordlist embedded as
// window.FOLIO_WORDLIST (which js/dict.js checks first). Useful for playtesting
// anywhere a single file can be dropped: a phone, an artifact page, an email.
//
//   node tools/build-single.mjs [outfile]     (default: great-work-single.html)
//
// Requires esbuild (`npm i esbuild` anywhere node can resolve it).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// esbuild may live next to this repo or next to wherever the command runs
const { build } = await import('esbuild').catch(() =>
  import(pathToFileURL(path.join(process.cwd(), 'node_modules/esbuild/lib/main.js')).href));

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = process.argv[2] ?? path.join(root, 'great-work-single.html');

const js = (await build({
  entryPoints: [path.join(root, 'js/main.js')],
  bundle: true,
  format: 'iife',
  write: false,
  minify: true,
})).outputFiles[0].text;

const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');

// The themed lists ride along as window.FOLIO_THEMES. The paths are read out
// of js/themes.js rather than globbed, so the bundle carries exactly the lists
// the game asks for — a stray .txt left in the directory can't stow away. The
// FOLDER comes out of the same strings, so moving the lists is a change to
// js/themes.js and nothing else.
const themeSrc = fs.readFileSync(path.join(root, 'js/themes.js'), 'utf8');
const themes = {};
let dir = null;
for (const [, key, folder, file] of themeSrc.matchAll(/(\w+):\s*'([\w-]+)\/([\w-]+\.txt)'/g)) {
  dir ??= folder;
  themes[key] = fs.readFileSync(path.join(root, folder, file), 'utf8');
}
if (!dir) throw new Error('no themed lists found in js/themes.js');

// Neither of these is named in THEME_FILES. The dictionary is js/dict.js's own
// fetch, and the slur list is js/excluded.js's — but both live in the same
// folder as the themed lists, so they come along from the same `dir`. Without
// the second a bundled build runs with the slur filter switched off, silently.
const wordlist = fs.readFileSync(path.join(root, dir, 'wordlist.txt'), 'utf8');
themes['excluded-slurs'] = fs.readFileSync(path.join(root, dir, 'excluded-slurs.txt'), 'utf8');

// The dummy letters are a Map, not a Set, so they ride in a global of their own
// (window.FOLIO_SILENT, read by loadThemes) rather than in FOLIO_THEMES. Without
// it a bundled build leaves The Silent Knight with nothing to find — the same
// silent failure the slur list has, and worth the same one line to prevent.
const silentSrc = themeSrc.match(/SILENT_FILE\s*=\s*'([\w-]+)\/([\w-]+\.txt)'/);
if (!silentSrc) throw new Error('no SILENT_FILE found in js/themes.js');
const silent = fs.readFileSync(path.join(root, silentSrc[1], silentSrc[2]), 'utf8');

const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const body = index.match(/<body>([\s\S]*)<script type="module"[^>]*><\/script>/)?.[1];
if (!body) throw new Error('could not extract body markup from index.html');

// The Google-Fonts link is dropped (offline/CSP contexts block it); the CSS
// font stacks fall back to Georgia / system sans, and --hand (The Revisionist's
// pencil) to whatever script face the platform carries — Segoe Script on
// Windows, Bradley Hand on macOS/iOS — so a bundled build still tells a
// wrapped tile apart from a cast one.
const html = `<title>GREAT WORK — a word-forging game</title>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="theme-color" content="#150e18" />
<style>
${css}
</style>
${body}
<script>window.FOLIO_WORDLIST = ${JSON.stringify(wordlist)};
window.FOLIO_THEMES = ${JSON.stringify(themes)};
window.FOLIO_SILENT = ${JSON.stringify(silent)};</script>
<script>
${js}
</script>
`;

fs.writeFileSync(out, html);
console.log(`wrote ${out} (${(html.length / 1024 / 1024).toFixed(1)} MB)`);
