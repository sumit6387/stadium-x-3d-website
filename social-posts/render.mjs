// Renders each .frame in creatives.html to social-posts/out/<id>.png
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const dir = path.dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ deviceScaleFactor: 1 });
await page.goto('file://' + path.join(dir, 'creatives.html'));
await page.evaluate(() => document.fonts.ready);
await page.waitForLoadState('networkidle');
for (const el of await page.$$('.frame')) {
  const id = await el.getAttribute('id');
  await el.screenshot({ path: path.join(dir, 'out', `${id}.png`) });
  console.log('rendered', id);
}
await browser.close();
