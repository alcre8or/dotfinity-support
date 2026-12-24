// Run with Node.js. Only docs/ is served by GitHub Pages.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const updated = '2026-12-24';
const email = 'alcre8or@gmail.com';
const languages = {
  en: 'English', ko: '한국어', ja: '日本語', 'zh-Hans': '简体中文', 'zh-Hant': '繁體中文', es: 'Español'
};
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const folder = (code, privacy) => (code ? code + '/' : '') + (privacy ? 'privacy/' : '');
const active = selected => selected ? ' aria-current="page"' : '';

const icons = {
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 8 6q1 .8 2 0l8-6"/>',
  arrow: '<path d="M6 18 18 6M7 6h11v11"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/>',
  bulb: '<path d="M9 17c0-3-4-3.8-4-8a7 7 0 0 1 14 0c0 4.2-4 5-4 8ZM10 21h4M9 9a3 3 0 0 1 3-3"/>',
  zoom: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5M7.5 10.5h6M10.5 7.5v6"/>',
  save: '<path d="M6 3h9l6 6v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM8 3v6h7V3M8 21v-7h8v7"/>',
  replay: '<path d="M4 10a8.4 8.4 0 1 1 1.2 7M4 4v6h6"/>',
  bin: '<path d="M3 6h18M9 6V3h6v3M5 6l1 13q.2 2 2 2h8q1.8 0 2-2l1-13M10 10v7M14 10v7"/>',
  check: '<path d="m5 12 5 5 9-10"/>'
};
function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" class="${name}">${icons[name]}</svg>`;
}

function render(lang, t, privacy, auto) {
  const here = folder(auto ? '' : lang, privacy);
  const base = '../'.repeat(here.split('/').length - 1) || './';
  const to = (code, policy) => base + folder(code, policy);
  const title = privacy ? t.privacy : t.support;
  const date = new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(updated));
  const mail = `<a class="email" href="mailto:${email}?subject=${encodeURIComponent('[Dotfinity] ' + title)}">${icon('mail')}<span>${email}</span>${icon('arrow')}</a>`;
  const links = `<a href="${to(lang, false)}"${active(!privacy)}>${t.support}</a>
      <a href="${to(lang, true)}"${active(privacy)}>${t.privacy}</a>`;
  const brand = `<a class="brand" href="${to(lang, false)}"><img width="46" height="29" alt="" src="${base}assets/mark.svg">Dotfinity</a>`;
  const alt = Object.keys(languages).map(code =>
    `<link rel="alternate" hreflang="${code}" href="${to(code, privacy)}">`).join('\n  ');
  const choices = Object.entries(languages).map(([code, name]) =>
    `<a href="${to(code, privacy)}" hreflang="${code}" lang="${code}"${active(lang === code)}>${name}${lang === code ? icon('check') : ''}</a>`).join('\n        ');
  const hero = `<div class="hero">
      <div class="copy">
        <h1>${privacy ? t.privacy : t.heading}</h1>
        <p>${privacy ? t.summary : t.intro}</p>
        ${privacy ? `<div class="updated">${t.updated} <time datetime="${updated}">${date}</time></div>` : mail}
      </div>
      <img src="${base}assets/paths.svg" alt="" width="480" height="300">
    </div>`;

  const questionIcons = ['grid', 'bulb', 'zoom', 'save', 'replay', 'bin'];
  const support = `<section class="faq">
      <h2>${t.faq}</h2>
      ${t.questions.map(([q, a], i) => `<details>
        <summary>${icon(questionIcons[i])}<span>${q}</span>${icon('down')}</summary>
        <p>${a}</p>
      </details>`).join('\n      ')}
    </section>
    <section class="contact">
      <div><h2>${t.contact}</h2><p>${t.report}</p></div>
      ${mail}
    </section>`;

  const githubLang = ({ en: 'en', ko: 'ko', ja: 'ja', es: 'es', 'zh-Hans': 'zh', 'zh-Hant': 'zh' })[lang];
  const googleLang = ({ 'zh-Hans': 'zh-CN', 'zh-Hant': 'zh-TW' })[lang] || lang;
  const extras = {
    3: `<p>${t.retention}</p>
      <a href="https://policies.google.com/privacy?hl=${googleLang}">${t.google} ${icon('arrow')}</a>`,
    4: `<a href="https://docs.github.com/${githubLang}/pages/getting-started-with-github-pages/what-is-github-pages">${t.github} ${icon('arrow')}</a>`,
    5: mail
  };
  const policy = t.sections.map(([heading, text], i) => `<section>
      <h2>${heading}</h2>
      <div><p>${text}</p>${extras[i] || ''}</div>
    </section>`).join('\n    ');

  const html = `<!doctype html>
<html lang="${lang}"${auto ? ' data-auto' : ''}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0c1230">
  <meta name="referrer" content="no-referrer">
  <title>${title} · Dotfinity</title>
  <link rel="icon" href="${base}assets/mark.svg" type="image/svg+xml">
  ${alt}
  <script src="${base}assets/language.js"${auto ? '' : ' defer'}></script>
  <link rel="stylesheet" href="${base}assets/site.css">
</head>
<body>
  <header><div class="wrap">
    ${brand}
    <nav aria-label="${t.nav}">${links}</nav>
    <details class="languages">
      <summary aria-label="${t.language} · ${languages[lang]}">${icon('globe')}${languages[lang]}${icon('down')}</summary>
      <div>
        ${choices}
      </div>
    </details>
  </div></header>
  <main class="wrap ${privacy ? 'policy' : 'support'}">
    ${hero}
    ${privacy ? policy : support}
  </main>
  <footer class="wrap">
    ${brand}
    <div>${links}</div>
  </footer>
</body>
</html>
`;
  mkdirSync(join(root, 'docs', here), { recursive: true });
  writeFileSync(join(root, 'docs', here, 'index.html'), html);
}

for (const lang of Object.keys(languages)) {
  const t = JSON.parse(readFileSync(join(root, 'locales', lang + '.json'), 'utf8'),
    (_, value) => typeof value === 'string' ? escape(value) : value);
  for (const privacy of [false, true]) {
    render(lang, t, privacy, false);
    if (lang === 'en') render(lang, t, privacy, true);
  }
}
