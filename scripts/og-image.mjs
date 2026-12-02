// Render public/og-image.png (1200x630): site background, name in Instrument Sans, role line in IBM Plex Mono.
// usage: node scripts/og-image.mjs   (needs `npm install`; drives the installed Microsoft Edge, no browser download)
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
// Inlined as data URLs: a page set with setContent can't read file:// fonts.
const font = (p) => `data:font/woff2;base64,${readFileSync(`${root}node_modules/${p}`).toString('base64')}`;

const html = `<!doctype html><html><head><style>
@font-face { font-family: 'Instrument Sans'; font-weight: 400 700;
  src: url('${font('@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2')}') format('woff2'); }
@font-face { font-family: 'IBM Plex Mono'; font-weight: 400;
  src: url('${font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2')}') format('woff2'); }
html, body { margin: 0; width: 1200px; height: 630px; background: #f5f4f0; color: #141414; }
body { display: flex; flex-direction: column; justify-content: center; padding: 0 96px; box-sizing: border-box; }
h1 { margin: 0; font: 600 112px/0.92 'Instrument Sans'; letter-spacing: -0.04em; font-feature-settings: 'ss01'; }
p { margin: 36px 0 0; font: 400 32px/1.4 'IBM Plex Mono'; color: #4a4945; }
</style></head><body><h1>Gunjan Purohit</h1><p>DevOps · SRE · Cloud Engineering</p></body></html>`;

const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(async () => {
  await document.fonts.ready;
  if (![...document.fonts].every((f) => f.status === 'loaded')) throw new Error('fonts failed to load');
});
await page.screenshot({ path: `${root}public/og-image.png` });
await browser.close();
console.log('wrote public/og-image.png');
