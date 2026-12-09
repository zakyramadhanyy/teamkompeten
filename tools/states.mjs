// Screenshots of interactive states and in-between breakpoints, plus a pixel-level contrast check of the hero copy.
import { chromium } from 'playwright';
const out = process.argv[2] || 'shots-states';
const URL = process.env.URL || 'http://localhost:5173/';
const browser = await chromium.launch();

// Dropdown open (desktop)
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })).newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.locator('.nav__dd-toggle').click();
  await page.locator('.dd-item').nth(1).hover();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/state-dropdown.png`, clip: { x: 300, y: 0, width: 800, height: 420 } });

  await page.keyboard.press('Escape'); await page.mouse.move(5, 890); await page.waitForTimeout(200);
  // Hero contrast: hide copy, sample the background under each text box, report worst-case contrast vs white
  const boxes = await page.$$eval('.hero__title, .hero__sub', (els) => els.map((e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, cls: e.className }; }));
  await page.addStyleTag({ content: '.hero__content,.hero__content *{color:transparent!important} .hero__badge,.hero__actions{opacity:0!important}' });
  await page.waitForTimeout(200);
  const buf = await page.screenshot();
  const res = await page.evaluate(async ({ b64, boxes }) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const lum = (r, gg, b) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(gg) + 0.0722 * f(b); };
    return boxes.map((bx) => {
      const d = g.getImageData(Math.round(bx.x), Math.round(bx.y), Math.round(bx.w), Math.round(bx.h)).data;
      let max = 0;
      for (let i = 0; i < d.length; i += 4) max = Math.max(max, lum(d[i], d[i + 1], d[i + 2]));
      return `${bx.cls}: worst contrast vs white ${(1.05 / (max + 0.05)).toFixed(2)}:1`;
    });
  }, { b64: buf.toString('base64'), boxes });
  console.log(res.join('\n'));
}

// Mobile sheet open
{
  const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' })).newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.locator('[data-menu-open]').tap();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/state-mobile-menu.png` });
}

// In-between breakpoints: full page at 768 and 1024
for (const w of [768, 1024]) {
  const page = await (await browser.newContext({ viewport: { width: w, height: 1000 }, reducedMotion: 'reduce' })).newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log(`width ${w}: scrollWidth ${sw}`);
  await page.screenshot({ path: `${out}/bp-${w}.png`, fullPage: true });
}
await browser.close();
