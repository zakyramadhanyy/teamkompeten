// Click-through QA: exercises every interactive element and prints PASS/FAIL per check (antislop R-35).
import { chromium } from 'playwright';

const URL = process.env.URL || 'http://localhost:5173/';
const results = [];
const check = (name, ok, detail = '') => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`);

const browser = await chromium.launch();

/* ---------- Desktop ---------- */
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  // Links: no dead anchors
  const anchors = await page.$$eval('a', (as) => as.map((a) => a.getAttribute('href')));
  const dead = anchors.filter((h) => !h || h === '#' || h.startsWith('javascript'));
  check('every <a> has a real href', dead.length === 0, `${anchors.length} links, ${dead.length} dead`);
  const hashTargets = [...new Set(anchors.filter((h) => h.startsWith('#')))];
  const missing = [];
  for (const h of hashTargets) if (!(await page.$(h))) missing.push(h);
  check('every #anchor target exists', missing.length === 0, hashTargets.join(' ') + (missing.length ? ' missing: ' + missing : ''));
  const wa = await page.$$eval('a[data-wa]', (as) => as.map((a) => decodeURIComponent(a.href.split('text=')[1] || '')));
  check('WhatsApp links carry a page-tagged message', wa.every((t) => t.startsWith('[Beranda')), wa[0]);
  const ext = await page.$$eval('a[target=_blank]', (as) => as.every((a) => a.rel.includes('noopener')));
  check('external links use rel=noopener', ext);

  // Dropdown
  const toggle = page.locator('.nav__dd-toggle');
  await toggle.click();
  check('Layanan dropdown opens on click', await page.locator('#dd-layanan').isVisible() && (await toggle.getAttribute('aria-expanded')) === 'true');
  await page.keyboard.press('Escape');
  check('Escape closes dropdown and returns focus', !(await page.locator('#dd-layanan').isVisible()) && await toggle.evaluate((el) => el === document.activeElement));
  await toggle.focus(); await page.keyboard.press('ArrowDown');
  check('ArrowDown opens dropdown and focuses first item', await page.evaluate(() => document.activeElement.classList.contains('dd-item')));
  await page.keyboard.press('Escape');
  await toggle.click();
  await page.locator('.dd-item[data-service-link="hire"]').click();
  await page.waitForTimeout(1200);
  check('Dropdown "Kompeten Hire" scrolls to #layanan and opens Hire',
    (await page.locator('[data-svc="hire"] .svc__head').getAttribute('aria-expanded')) === 'true' && await page.locator('[data-pv="hire"]').isVisible());
  check('Service CTA follows the selection', (await page.locator('[data-svc-cta-label]').textContent()).includes('Hire') && decodeURIComponent(await page.locator('[data-svc-cta]').getAttribute('href')).includes('[Beranda · Hire]'));

  // Accordion
  for (const key of ['mind', 'lab', 'partner']) {
    await page.locator(`[data-svc="${key}"] .svc__head`).click();
    await page.waitForTimeout(600);
    const open = (await page.locator(`[data-svc="${key}"] .svc__head`).getAttribute('aria-expanded')) === 'true';
    const vis = await page.locator(`[data-pv="${key}"]`).isVisible();
    const others = await page.$$eval('[data-pv]', (els, k) => els.filter((e) => e.dataset.pv !== k).every((e) => e.hidden), key);
    check(`Accordion "${key}" expands and swaps preview`, open && vis && others);
  }

  // Scroll spy
  await page.locator('#cek-kesehatan').scrollIntoViewIfNeeded();
  await page.evaluate(() => document.getElementById('cek-kesehatan').scrollIntoView());
  await page.waitForTimeout(800);
  check('Scroll spy marks "Cek Kesehatan HR"', (await page.locator('[data-spy="cek-kesehatan"]').getAttribute('aria-current')) === 'true');
  check('Navbar becomes solid after 80px', await page.locator('.nav').evaluate((n) => n.classList.contains('is-scrolled')));

  // Carousel
  await page.evaluate(() => document.getElementById('testimoni').scrollIntoView());
  await page.waitForTimeout(1200);
  check('Carousel prev disabled at start', await page.locator('[data-prev]').isDisabled());
  await page.locator('[data-next]').click(); await page.waitForTimeout(900);
  check('Carousel next moves to slide 2', (await page.locator('[data-goto="1"]').getAttribute('aria-pressed')) === 'true');
  await page.locator('[data-goto="2"]').click(); await page.waitForTimeout(900);
  check('Carousel tab 3 becomes the active tab', (await page.locator('[data-goto="2"]').getAttribute('aria-pressed')) === 'true');
  await page.locator('[data-goto="3"]').click(); await page.waitForTimeout(900);
  check('Carousel tab 4 moves to last slide, next disabled', (await page.locator('[data-goto="3"]').getAttribute('aria-pressed')) === 'true' && await page.locator('[data-next]').isDisabled());
  await page.locator('[data-prev]').click(); await page.waitForTimeout(900);
  check('Carousel prev moves back', (await page.locator('[data-goto="2"]').getAttribute('aria-pressed')) === 'true');

  // Lab event slider
  await page.evaluate(() => document.getElementById('lab').scrollIntoView());
  await page.waitForTimeout(1200);
  const labNow = () => page.locator('[data-lab-now]').textContent();
  const labTitle = () => page.locator('.lab-ev.is-active .lab-ev__title').textContent();
  check('Lab starts on event 01, prev disabled', (await labNow()) === '01' && await page.locator('[data-lab-prev]').isDisabled());
  await page.locator('[data-lab-next]').click(); await page.waitForTimeout(1000);
  check('Lab next shows event 02 details', (await labNow()) === '02' && (await labTitle()).includes('Wawancara'));
  const waHref = decodeURIComponent(await page.locator('.lab-ev.is-active a[data-wa]').getAttribute('href'));
  check('Lab CTA carries the active event name', waHref.includes('Wawancara Terstruktur') && waHref.includes('wa.me/6285284551505'));
  await page.locator('.lab-poster__btn').nth(3).click(); await page.waitForTimeout(1200);
  check('Lab poster click jumps to event 04, next disabled', (await labNow()) === '04' && await page.locator('[data-lab-next]').isDisabled() && (await labTitle()).includes('KPI'));
  await page.locator('[data-lab-prev]').click(); await page.waitForTimeout(1000);
  check('Lab prev returns to event 03', (await labNow()) === '03');
  check('Lab shows exactly one event block at a time', (await page.locator('.lab-ev').evaluateAll((els) => els.filter((e) => getComputedStyle(e).visibility === 'visible').length)) === 1);

  // Cookie dialog
  await page.locator('[data-cookie-open]').click();
  check('Cookie dialog opens', await page.locator('dialog[data-cookie]').evaluate((d) => d.open));
  await page.keyboard.press('Escape');
  check('Escape closes cookie dialog', !(await page.locator('dialog[data-cookie]').evaluate((d) => d.open)));
  await page.locator('[data-cookie-open]').click();
  await page.locator('label[for="cookie-analytics"]').click();
  await page.locator('[data-cookie-save]').click();
  const status = await page.locator('[data-cookie-status]').textContent();
  await page.waitForTimeout(1200);
  check('Cookie save shows feedback and persists', status.includes('aktif') && (await page.evaluate(() => localStorage.getItem('kompeten-cookie-analytics'))) === 'on', status);

  // Keyboard focus visibility
  await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(800);
  await page.keyboard.press('Tab');
  const skip = await page.evaluate(() => document.activeElement.className);
  check('First Tab reaches skip link', skip.includes('skip-link'));
  await page.keyboard.press('Tab');
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle + ' ' + getComputedStyle(document.activeElement).outlineWidth);
  check('Focused control shows a visible outline', outline.startsWith('solid'), outline);

  // Cursor + names
  const noCursor = await page.$$eval('a[href], button', (els) => els.filter((e) => getComputedStyle(e).cursor !== 'pointer' && !e.disabled).length);
  check('cursor:pointer on every enabled control', noCursor === 0, `${noCursor} without`);
  const unnamed = await page.$$eval('a, button', (els) => els.filter((e) => !(e.getAttribute('aria-label') || e.textContent.trim())).length);
  check('every control has an accessible name', unnamed === 0, `${unnamed} unnamed`);
  const noAlt = await page.$$eval('img', (els) => els.filter((e) => !e.hasAttribute('alt')).length);
  check('every image has alt', noAlt === 0);
  const unsized = await page.$$eval('img', (els) => els.filter((e) => !e.getAttribute('width') || !e.getAttribute('height')).length);
  check('every image has width/height', unsized === 0);
  const h1 = await page.$$eval('h1', (e) => e.length);
  check('exactly one h1', h1 === 1);
  const emdash = await page.evaluate(() => document.body.innerText.includes('—'));
  check('no em dash in page text', !emdash);
  check('no console errors (desktop)', errors.length === 0, errors.join(' | '));
}

/* ---------- Mobile ---------- */
{
  const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const btn = page.locator('[data-menu-open]');
  await btn.tap();
  await page.waitForTimeout(500);
  check('Mobile menu opens', await page.locator('[data-sheet]').isVisible() && (await btn.getAttribute('aria-expanded')) === 'true');
  check('Body scroll locked while menu open', (await page.evaluate(() => document.body.style.overflow)) === 'hidden');
  await page.keyboard.press('Escape'); await page.waitForTimeout(400);
  check('Escape closes mobile menu', !(await page.locator('[data-sheet]').isVisible()));
  await btn.tap(); await page.waitForTimeout(500);
  await page.locator('.sheet a[data-service-link="lab"]').tap(); await page.waitForTimeout(1200);
  check('Menu link "Kompeten Lab" closes sheet and opens Lab', !(await page.locator('[data-sheet]').isVisible()) && (await page.locator('[data-svc="lab"] .svc__head').getAttribute('aria-expanded')) === 'true');
  const smallTargets = await page.$$eval('a[href], button', (els) => els.filter((e) => {
    const r = e.getBoundingClientRect(); if (!r.width) return false;
    if (e.closest('.sheet') || e.closest('p') || e.closest('.footer__col') ) return false; // inline text links
    return e.offsetHeight < 44 && !e.classList.contains("skip-link");
  }).map((e) => (e.className || e.tagName) + ':' + e.getBoundingClientRect().height.toFixed(2) + ':' + e.textContent.trim().slice(0, 24)));
  check('controls ≥ 44px tall on mobile', smallTargets.length === 0, smallTargets.join(', '));
  await page.evaluate(() => window.scrollTo(0, 1200)); await page.waitForTimeout(300);
  await page.evaluate(() => window.scrollTo(0, 2400)); await page.waitForTimeout(500);
  check('Navbar hides on scroll down (mobile)', await page.locator('.nav').evaluate((n) => n.classList.contains('is-hidden')));
  await page.evaluate(() => window.scrollTo(0, 2000)); await page.waitForTimeout(500);
  check('Navbar returns on scroll up (mobile)', !(await page.locator('.nav').evaluate((n) => n.classList.contains('is-hidden'))));
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  check('no horizontal overflow at 390', sw === 390, `scrollWidth ${sw}`);
  check('no console errors (mobile)', errors.length === 0, errors.join(' | '));
}

/* ---------- Reduced motion ---------- */
{
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })).newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const vis = await page.$$eval('[data-hero-in], [data-hero-phone], [data-float]', (els) => els.every((e) => getComputedStyle(e).visibility === 'visible' && Number(getComputedStyle(e).opacity) === 1));
  check('Reduced motion: hero content visible immediately', vis);
  await page.evaluate(() => document.getElementById('cara-kerja').scrollIntoView()); await page.waitForTimeout(300);
  const stepsVis = await page.$$eval('.step', (els) => els.every((e) => Number(getComputedStyle(e).opacity) === 1));
  check('Reduced motion: section content visible without animation', stepsVis);
}

await browser.close();
console.log(results.join('\n'));
console.log(`\n${results.filter((r) => r.startsWith('PASS')).length}/${results.length} passed`);
