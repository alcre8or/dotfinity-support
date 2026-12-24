# Dotfinity

[Support](https://alcre8or.github.io/dotfinity-support/) · [Privacy Policy](https://alcre8or.github.io/dotfinity-support/privacy/)

These public pages are for the Dotfinity puzzle game on iPhone and iPad. Both general links follow browser language preferences and fall back to English. For a fixed language, insert the language code immediately after `dotfinity-support/`, for example `ko/` and `ko/privacy/`.

| Language | Support | Privacy |
| --- | --- | --- |
| 한국어 | [고객지원](https://alcre8or.github.io/dotfinity-support/ko/) | [개인정보 처리방침](https://alcre8or.github.io/dotfinity-support/ko/privacy/) |
| English | [Support](https://alcre8or.github.io/dotfinity-support/en/) | [Privacy Policy](https://alcre8or.github.io/dotfinity-support/en/privacy/) |
| 日本語 | [サポート](https://alcre8or.github.io/dotfinity-support/ja/) | [プライバシーポリシー](https://alcre8or.github.io/dotfinity-support/ja/privacy/) |
| 简体中文 | [客户支持](https://alcre8or.github.io/dotfinity-support/zh-Hans/) | [隐私政策](https://alcre8or.github.io/dotfinity-support/zh-Hans/privacy/) |
| 繁體中文 | [客戶支援](https://alcre8or.github.io/dotfinity-support/zh-Hant/) | [隱私權政策](https://alcre8or.github.io/dotfinity-support/zh-Hant/privacy/) |
| Español | [Soporte](https://alcre8or.github.io/dotfinity-support/es/) | [Política de privacidad](https://alcre8or.github.io/dotfinity-support/es/privacy/) |

## Maintenance

Edit translated text in `locales/` and shared styles and images in `docs/assets/`. When revising the policy, update the date in `build.mjs`. Run `node build.mjs` and include the regenerated HTML with your changes. GitHub Pages publishes `docs/` from `main`.

With Playwright and Chrome installed, run `node test.cjs` for local checks and `LIVE=1 node test.cjs` to check the published site.
