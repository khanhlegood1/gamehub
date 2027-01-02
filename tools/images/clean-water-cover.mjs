// Ảnh bìa "Chip Lọc Nước Sạch", vẽ bằng chính hình của game (public/g/clean-water/art.js), không chữ.
//   node tools/images/clean-water-cover.mjs
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';

const dir = 'public/g/clean-water/';
const chip = `data:image/svg+xml;base64,${readFileSync(dir + 'chip.svg').toString('base64')}`;
const browser = await chromium.launch(), tab = await browser.newPage({ viewport: { width: 1200, height: 900 } }), errors = [];
tab.on('pageerror', (e) => errors.push(e.message));
await tab.setContent(`<style>body{margin:0;overflow:hidden}</style><canvas id="c" width="1200" height="900"></canvas><img id="chip" hidden src="${chip}"><script>${readFileSync(dir + 'core.js', 'utf8')}</script><script>${readFileSync(dir + 'art.js', 'utf8')}</script>`);
await tab.evaluate(async () => {
    await document.getElementById('chip').decode();
    const c = document.getElementById('c').getContext('2d'), A = window.CleanArt, C = window.CleanCore, g = c.createLinearGradient(0, 0, 0, 900);
    g.addColorStop(0, '#2aa8e8'); g.addColorStop(1, '#08355f'); c.fillStyle = g; c.fillRect(0, 0, 1200, 900);
    const L = C.level(3);
    c.save(); c.translate(40, 30); A.board(c, A.layout(1120, 840, L), L, { cells: L.solved, trace: C.trace(L, L.solved), cursor: -1, phase: 0, full: true }); c.restore();
    c.drawImage(document.getElementById('chip'), -10, 560, 360, 360);
});
const shot = await tab.screenshot(); await browser.close(); if (errors.length) throw new Error(errors.join('\n'));
const base = 'public/g/covers/clean-water';
await sharp(shot).resize(600, 450).png({ palette: true, colours: 200, quality: 100, dither: 0.3, effort: 10 }).toFile(`${base}.png`);
await sharp(shot).resize(600, 450).webp({ quality: 80 }).toFile(`${base}.webp`);
await sharp(shot).resize(320, 240).webp({ quality: 80 }).toFile(`${base}-320.webp`);
console.log('cover done');
