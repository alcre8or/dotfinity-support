// Run after build.mjs. Set LIVE=1 to check the deployed GitHub Pages site.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');
const base = 'https://alcre8or.github.io/dotfinity-support/';
const local = !process.env.LIVE;
const cases = {
  'ko-KR': 'ko', 'en-GB': 'en', 'es-MX': 'es', 'ja-JP': 'ja',
  'zh-CN': 'zh-Hans', 'zh-TW': 'zh-Hant', 'zh-HK': 'zh-Hant', 'de-DE': 'en'
};

async function check(browser) {
  const errors = [];
  for (const [locale, lang] of Object.entries(cases)) {
    const page = await browser.newPage({locale, isMobile: true, hasTouch: true});
    page.setDefaultTimeout(local ? 4000 : 15000);
    page.on('pageerror', e => errors.push(e.message));
    page.on('response', r => { if (r.status() >= 400) errors.push([r.url(), r.status()]); });
    if (local) await page.route('**/*', async route => {
      const url = route.request().url();
      if (!url.startsWith(base)) { errors.push(url); return route.abort(); }
      let file = url.slice(base.length);
      if (file === '' || file.endsWith('/')) file += 'index.html';
      return route.fulfill({ path: path.join(__dirname, 'docs', file) });
    });
    const t = require('./locales/' + lang + '.json');
    for (const privacy of [false, true]) {
      const suffix = privacy ? 'privacy/' : '';
      try { await page.goto(base + suffix); } catch (error) {
        if (!error.message.includes('ERR_ABORTED')) throw error;
      }
      await page.waitForSelector('html[lang="' + lang + '"] h1');
      assert.equal(await page.textContent('h1'), privacy ? t.privacy : t.heading);
      assert.equal(await page.locator('nav [aria-current]').count(), 1);
      assert.equal(await page.locator('header').count(), 1);
      await page.locator('footer').scrollIntoViewIfNeeded();
      assert(await page.locator('footer').evaluate(el => el.getBoundingClientRect().bottom <= innerHeight + 1));
      await page.evaluate(() => window.scrollTo(0, 0));
      assert.equal(await page.locator('.languages a').count(), 6);
      assert.equal(await page.locator('main section' + (privacy ? '' : ' details')).count(), 6);
      if (privacy) assert((await page.innerText('main')).includes(t.retention));
      assert((await page.getAttribute('.email', 'href')).startsWith('mailto:alcre8or@gmail.com?subject=%5BDotfinity%5D'));
      assert(!(await page.innerText('body')).includes('undefined'));
      for (const width of [390, 1280, 320, 744, 820]) {
        const height = width < 700 ? 844 : 900;
        await page.setViewportSize({width, height});
        if (process.env.SHOTS && [390, 1280].includes(width)) {
          const name = lang + '-' + width + (privacy ? '-privacy' : '') + '.png';
          await page.setViewportSize({width, height: await page.evaluate(() => document.documentElement.scrollHeight)});
          await page.screenshot({ path: path.join(process.env.SHOTS, name) });
        }
        const issues = await page.evaluate(() => {
          document.querySelectorAll('details').forEach(el => el.open = true);
          const bad = [...document.querySelectorAll('body, nav, main, header, footer, summary, h1, h2, p, a, .languages div, img')].filter(el => {
            const bounds = el.getBoundingClientRect();
            return bounds.width && (bounds.left < -1 || bounds.right > innerWidth + 1 || el.clientWidth && el.scrollWidth > el.clientWidth + 2);
          }).map(el => el.outerHTML.slice(0, 70));
          document.querySelectorAll('details').forEach(el => el.open = false);
          if (![...document.images].every(el => el.complete && el.naturalWidth)) bad.push('image');
          return bad;
        });
        if (issues.length) errors.push({lang, privacy, width, issues});
      }
      if (!privacy) {
        await page.locator('.faq summary').first().click();
        assert.equal(await page.locator('.faq details[open] p').innerText(), t.questions[0][1]);
      }
      await page.locator('.languages summary').click();
      await page.locator('.languages a[lang="en"]').click();
      await page.waitForURL(base + 'en/' + suffix);
      await page.locator('nav a:not([aria-current])').click();
      await page.waitForURL(base + 'en/' + (privacy ? '' : 'privacy/'));
      assert.equal(await page.getAttribute('html', 'lang'), 'en');
    }
    console.log(locale, '→', lang, 'OK');
    await page.close();
  }
  const basic = await browser.newPage({javaScriptEnabled:false});
  if (local) await basic.route('**/*', route => {
    const file = route.request().url().slice(base.length);
    return route.fulfill({path:path.join(__dirname, 'docs', file, file.endsWith('/') || !file ? 'index.html' : '')});
  });
  await basic.goto(base);
  await basic.locator('.languages summary').click();
  await basic.locator('.languages a[lang="ko"]').click();
  await basic.locator('nav a:not([aria-current])').click();
  await basic.waitForURL(base + 'ko/privacy/');
  assert.equal(await basic.textContent('h1'), require('./locales/ko.json').privacy);
  assert.deepEqual(errors, []);
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try { await check(browser); } finally { await browser.close(); }
})();
