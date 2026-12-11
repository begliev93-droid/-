// node tools/st13.mjs <Comp> <outdir> <id[:k]>... — кадрдың k үлесіндегі (әдепкі 0.6) суреті + контакт парағы
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs'; import path from 'path'; import {execSync} from 'child_process';
const [comp, out, ...ids] = process.argv.slice(2); fs.mkdirSync(out, {recursive: true});
const ep = comp.toLowerCase(); const t = fs.readFileSync(`src/${ep}/sentences.ts`, 'utf8'); const S = JSON.parse(t.slice(t.indexOf('= [') + 2, t.lastIndexOf(';')));
const byId = Object.fromEntries(S.map((x) => [x.id, x]));
const serve = await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public')});
const c = await selectComposition({serveUrl: serve, id: comp, inputProps: {lang: 'kk'}, browserExecutable: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'});
const jobs = ids.map((a) => { const [id, k] = a.split(':'); const x = byId[id]; const i = S.indexOf(x); const nx = S[i + 1] ? S[i + 1].start : x.end; const tt = x.start + (nx - x.start) * Number(k ?? 0.6); return {id: a.replace(':', '_'), frame: Math.round(tt * 30)}; });
for (let i = 0; i < jobs.length; i += 4) await Promise.all(jobs.slice(i, i + 4).map((j) => renderStill({composition: c, serveUrl: serve, output: `${out}/${j.id}.png`, frame: j.frame, scale: 0.5, inputProps: {lang: 'kk'}, browserExecutable: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'})));
execSync(`python3 -c "
import sys;from PIL import Image,ImageDraw
d='${out}';ids='${jobs.map((j) => j.id).join(' ')}'.split()
W,H=640,360;cols=3;rows=(len(ids)+2)//3;sh=Image.new('RGB',(W*cols,H*rows),'white')
for i,n in enumerate(ids):
  im=Image.open(f'{d}/{n}.png').resize((W,H));ImageDraw.Draw(im).text((8,6),n,fill='red');sh.paste(im,((i%3)*W,(i//3)*H))
sh.save(f'{d}/sheet.jpg',quality=85)"`);
console.log('ok', jobs.length);
