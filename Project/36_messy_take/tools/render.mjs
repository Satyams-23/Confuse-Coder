// Step 5. node tools/render.mjs WORKDIR [--theme big-words|proof|explainer] [--stills 1 2.5 ...]   -> WORKDIR/<theme>.mp4 or WORKDIR/stills/*.jpg
// Reads words.json, cuts.json and visuals.<theme>.json. Without a visuals file (or without "lines") simple captions are made automatically.
import fs from 'node:fs'; import path from 'node:path'; import {createRequire} from 'node:module'; import {fileURLToPath} from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), ENGINE = ROOT + '/engine';
const stop = (m) => { console.error('\n' + m); process.exit(1); };
if (!fs.existsSync(ENGINE + '/node_modules/remotion')) stop(`Run "npm install" inside ${ENGINE} first.`);
const req = createRequire(ENGINE + '/package.json'); const {bundle} = req('@remotion/bundler'); const {renderMedia, renderStill, selectComposition} = req('@remotion/renderer');
const [work, ...a] = process.argv.slice(2); if (!work) stop('usage: node tools/render.mjs WORKDIR [--theme big-words|proof|explainer] [--stills 1 2.5]');
const W = path.resolve(work); const id = a.includes('--theme') ? a[a.indexOf('--theme') + 1] : 'big-words';
if (!['big-words', 'proof', 'explainer'].includes(id)) stop(`unknown theme "${id}": use big-words, proof or explainer`);
const J = (f) => JSON.parse(fs.readFileSync(path.join(W, f), 'utf8'));
for (const f of ['words.json', 'cuts.json', 'face.mp4', 'voice.wav']) if (!fs.existsSync(path.join(W, f))) stop(`${f} is missing in ${W}: run tools/cut.py first`);
const words = J('words.json');
if (words.some((w) => /[ऀ-ॿ]/.test(w.w))) stop('The caption fonts have no Hindi letters. Write the "text" in keep.json in English letters (Hinglish), then run cut.py again.');

/* simple captions: short phrases, the longest word gets a loud font */
const autoLines = () => {
  const out = []; let cur = []; const loud = ['big.hot', 'serif', 'script.hot', 'big', 'tall.hot'];
  const flush = () => {
    if (!cur.length) return;
    const ws = cur.map((w) => w.w.replace(/[/_\s]/g, '')); const m = ws.reduce((b, w, i) => (w.length > ws[b].length ? i : b), 0);
    out.push({rows: [ws.slice(0, m).join('_'), `${ws[m]}/${loud[out.length % loud.length]}`, ws.slice(m + 1).join('_')].filter(Boolean)}); cur = [];
  };
  words.forEach((w, i) => { const p = words[i - 1]; if (cur.length && (cur.length >= 4 || /[.,?!:]$/.test(p.w) || w.s - p.e > 0.3)) flush(); cur.push(w); });
  flush(); return out;
};
const vf = `visuals.${id}.json`; const v = fs.existsSync(path.join(W, vf)) ? J(vf) : {};
const inputProps = {words, cuts: J('cuts.json'), ...v, lines: v.lines ?? autoLines(), beats: v.beats?.length ? v.beats : [{from: 'start', show: 'face'}]};
if (inputProps.lines.some((l) => l.pos === 'behind') && !fs.existsSync(W + '/head')) stop('A caption uses "pos": "behind": run tools/head.py for that moment first, or remove it.');

const pub = path.join(W, 'public'); fs.rmSync(pub, {recursive: true, force: true}); fs.mkdirSync(pub, {recursive: true});
for (const f of ['face.mp4', 'voice.wav']) fs.copyFileSync(path.join(W, f), path.join(pub, f));
fs.cpSync(ROOT + '/sfx', pub + '/sfx', {recursive: true}); fs.cpSync(ROOT + '/fonts', pub + '/fonts/captions', {recursive: true});
for (const d of ['head', 'shots']) if (fs.existsSync(`${W}/${d}`)) fs.cpSync(`${W}/${d}`, `${pub}/${d}`, {recursive: true});
process.chdir(ENGINE);   // Remotion keeps its browser here
try {
  const serveUrl = await bundle({entryPoint: ENGINE + '/src/index.ts', outDir: W + '/bundle', publicDir: pub});
  const composition = await selectComposition({serveUrl, id, inputProps});
  if (a.includes('--stills')) {
    fs.mkdirSync(W + '/stills', {recursive: true});
    for (const t of a.slice(a.indexOf('--stills') + 1).map(Number)) { const output = `${W}/stills/${id}_${t.toFixed(2).padStart(5, '0')}.jpg`; await renderStill({composition, serveUrl, inputProps, frame: Math.min(composition.durationInFrames - 1, Math.round(t * 30)), output, imageFormat: 'jpeg', scale: 0.4}); console.log(output); }
  } else {
    let last = 0;
    await renderMedia({composition, serveUrl, inputProps, codec: 'h264', crf: 17, concurrency: 2, audioBitrate: '256k', outputLocation: `${W}/${id}.mp4`, onProgress: ({progress}) => { if (progress - last > 0.1) { last = progress; console.log(Math.round(progress * 100) + '%'); } }});
    console.log('DONE', `${W}/${id}.mp4`);
  }
} catch (e) { stop(String(e?.message ?? e)); }
process.exit(0);
