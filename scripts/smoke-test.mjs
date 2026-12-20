// Smoke test for the portfolio: loads index.html in a real (headless) browser
// at phone and desktop sizes and fails the build if anything important breaks.
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const PAGE = pathToFileURL(resolve('index.html')).href;
const SIZES = [
  { name: 'small phone', width: 320, height: 640 },
  { name: 'phone', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1366, height: 860 },
];
const REQUIRED = [
  '#projects', '#group-projects', '#achievements', '#contact',
  '#project-coffee', '#project-petcare', '#project-trailmark',
  '#project-onework', '#project-rmis', '#project-skillbridge',
];
const CASE_STUDIES = ['coffee', 'petcare', 'trailmark', 'onework', 'rmis', 'skillbridge'];

const failures = [];
const fail = (msg) => { failures.push(msg); console.error('  ✗ ' + msg); };
const pass = (msg) => console.log('  ✓ ' + msg);

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
try {
  for (const size of SIZES) {
    console.log(`\n${size.name} (${size.width}x${size.height})`);
    const page = await browser.newPage({ viewport: { width: size.width, height: size.height } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));

    // External fonts/embeds may be unreachable in CI; the page must still work.
    await page.goto(PAGE, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1500);

    for (const sel of REQUIRED) {
      if (!(await page.$(sel))) fail(`missing section ${sel}`);
    }
    pass('all sections present');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    overflow > 1 ? fail(`page scrolls sideways by ${overflow}px`) : pass('no sideways scrolling');

    // Every case study opens and has content
    for (const key of CASE_STUDIES) {
      await page.evaluate((k) => document.querySelector(`[data-case="${k}"]`).click(), key);
      await page.waitForTimeout(350);
      const ok = await page.evaluate(
        () => !document.getElementById('case-modal').hidden &&
              document.querySelectorAll('#case-body .case-section').length > 0
      );
      ok ? null : fail(`case study "${key}" did not open`);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(350);
    }
    pass('all case studies open');

    // Contact details are real, not placeholders
    const html = await page.content();
    if (/your-profile|sachini\.design@example\.com/.test(html)) fail('placeholder contact details found');
    else pass('contact details set');

    errors.length ? errors.forEach((e) => fail('script error: ' + e)) : pass('no script errors');
    await page.close();
  }
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(`\n${failures.length} check(s) failed`);
  process.exit(1);
}
console.log('\nAll checks passed');
