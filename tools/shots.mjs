// Visual QA: renders the homepage at the given viewports, screenshots every section, reports overflow and console errors.
// Usage: node tools/shots.mjs [outDir] [--reduced] [--only=desktop|mobile]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const args = process.argv.slice(2);
const out = args.find((a) => !a.startsWith('--')) || 'shots';
const reduced = args.includes('--reduced');
const only = (args.find((a) => a.startsWith('--only=')) || '').split('=')[1];
const URL = process.env.URL || 'http://localhost:5173/';
mkdirSync(out, { recursive: true });

const viewports = [
  { name: 'desktop', width: 1440, height: 900, isMobile: false },
  { name: 'mobile', width: 390, height: 844, isMobile: true },
].filter((v) => !only || v.name === only);

const browser = await chromium.launch();
for (const vp of viewports) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1, isMobile: vp.isMobile, hasTouch: vp.isMobile,
    reducedMotion: reduced ? 'reduce' : 'no-preference',
  });
  const page = await ctx.newPage();
  const logs = [];
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) logs.push(`${m.type()}: ${m.text()}`); });
  page.on('pageerror', (e) => logs.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => logs.push(`requestfailed: ${r.url()}`));
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2200);
  await page.screenshot({ path: `${out}/${vp.name}-00-first-view.png` });

  // Walk the page so every ScrollTrigger plays, screenshotting each section in its own viewport
  const ids = await page.$$eval('main > section, footer', (els) => els.map((e) => e.id || e.className.split(' ')[0]));
  let i = 1;
  for (const id of ids) {
    const top = await page.$eval(`#${id}`, (el) => el.getBoundingClientRect().top + window.scrollY);
    const h = await page.$eval(`#${id}`, (el) => el.offsetHeight);
    const steps = Math.max(1, Math.ceil(h / vp.height));
    for (let s = 0; s < steps; s++) {
      await page.evaluate((y) => window.scrollTo(0, y), top - (id === 'beranda' ? 0 : 0) + s * vp.height);
      await page.waitForTimeout(1100);
      await page.screenshot({ path: `${out}/${vp.name}-${String(i).padStart(2, '0')}-${id}${steps > 1 ? '-' + (s + 1) : ''}.png` });
    }
    i++;
  }

  // Overflow audit
  const overflow = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const bad = [];
    document.querySelectorAll('body *').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      const cs = getComputedStyle(el);
      if (cs.position === 'fixed') return;
      // skip children of horizontal scrollers (carousels are allowed to overflow inside themselves)
      let p = el.parentElement, inScroller = false;
      while (p) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden' || o === 'clip') { if (p !== document.body && p !== document.documentElement) { inScroller = true; break; } } p = p.parentElement; }
      if (inScroller) return;
      if (r.right > vw + 1 || r.left < -1) bad.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ').join('.')} [${Math.round(r.left)}..${Math.round(r.right)}]`);
    });
    return { docWidth: document.documentElement.scrollWidth, vw, bad: bad.slice(0, 20) };
  });
  console.log(`\n== ${vp.name} ${vp.width}x${vp.height}${reduced ? ' (reduced motion)' : ''}`);
  console.log('scrollWidth', overflow.docWidth, 'clientWidth', overflow.vw);
  if (overflow.bad.length) console.log('elements outside viewport:\n  ' + overflow.bad.join('\n  '));
  console.log(logs.length ? 'console:\n  ' + logs.join('\n  ') : 'console: clean');

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
  await ctx.close();
}
await browser.close();
