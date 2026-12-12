// node stlab.mjs <Comp> <outdir> <v1> <v2> ... — нұсқа кадрлар (props.v), 45-кадр, 1920×1080 + sheet.jpg
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs'; import path from 'path'; import {execSync} from 'child_process';
const [comp, out, ...vs] = process.argv.slice(2); fs.mkdirSync(out, {recursive: true});
const B = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serve = await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public')});
for (let i = 0; i < vs.length; i += 4) await Promise.all(vs.slice(i, i + 4).map(async (v) => { const ip = {v: Number(v)}; const c = await selectComposition({serveUrl: serve, id: comp, inputProps: ip, browserExecutable: B});
  await renderStill({composition: c, serveUrl: serve, output: `${out}/v${v}.png`, frame: 45, inputProps: ip, browserExecutable: B}); }));
execSync(`python3 -c "
from PIL import Image,ImageDraw
d='${out}';ids='${vs.join(' ')}'.split();W,H=960,540;cols=2;rows=(len(ids)+1)//2;sh=Image.new('RGB',(W*cols,H*rows),'white')
for i,n in enumerate(ids):
  im=Image.open(f'{d}/v{n}.png').resize((W,H));ImageDraw.Draw(im).text((10,8),n,fill='red');sh.paste(im,((i%2)*W,(i//2)*H))
sh.save(f'{d}/sheet.jpg',quality=85)"`);
console.log('ok');
