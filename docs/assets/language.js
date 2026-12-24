// Only the two general URLs select a language. Explicit links always stay in that language.
if (document.documentElement.hasAttribute('data-auto')) {
  const supported = [...document.querySelectorAll('link[hreflang]')];
  for (const tag of navigator.languages || [navigator.language]) {
    let locale;
    try { locale = new Intl.Locale(tag); } catch { continue; }
    const language = locale.language === 'zh'
      ? (locale.maximize().script === 'Hant' ? 'zh-Hant' : 'zh-Hans')
      : locale.language;
    const link = supported.find(item => item.hreflang === language);
    if (link) {
      if (language !== 'en') location.replace(link.href + location.hash);
      break;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const picker = document.querySelector('.languages');
  document.addEventListener('click', event => {
    if (!picker.contains(event.target)) picker.open = false;
  });
  document.addEventListener('focusin', event => {
    if (!picker.contains(event.target)) picker.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
});
