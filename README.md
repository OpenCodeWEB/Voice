# xVoice AI — Limit-free Multilingual Voice Generator

> Open-source, zero-limit text-to-speech for **many languages**. Free forever, private by design, all in your browser.

🔊 **Live site:** [vaix.pages.dev](https://vaix.pages.dev) · 🧪 **Code:** this repo (`Dev` branch = all updates)

## Why xVoice AI?

Most TTS tools impose limits — character caps, API keys, paywalls, accounts, privacy leaks. **xVoice AI has none of that**:

- 🚫 **No limits** — unlimited characters, unlimited generations, no accounts, no API keys, no quotas
- 🔒 **Private** — synthesis runs 100% client-side via the Web Speech API; your text never leaves your device
- 🌍 **Many languages** — every voice your browser exposes, grouped by language with one-click sample phrases
- 💾 **Downloadable** — capture and save narrations as audio files
- 🆓 **Free & MIT** — open source, forever

## Features

| Feature | Status |
|---|---|
| Text → speech (Web Speech API) | ✅ v1 |
| Language & voice picker (grouped) | ✅ v1 |
| Rate / pitch / volume controls | ✅ v1 |
| Sample phrases per language | ✅ v1 |
| Audio download (MediaRecorder) | ✅ v1 |
| Voice catalog with search/filter | ✅ v1 |
| Live stats (languages / voices / generations) | ✅ v1 |
| Offline (PWA-lite service worker) | ✅ v1 |
| Voice cloning / neural models | 🔜 roadmap |

## Quick start (local)

No build step — just serve `public/`:

```bash
npx wrangler pages dev public
# or any static server:
python -m http.server 8080 --directory public
```

## Deploy

Production = push to `Dev` branch (Cloudflare Pages project `vaix` → `vaix.pages.dev`).

## Project layout

```
conductor/   ← context: product, tech-stack, workflow, tracks
public/      ← the site (deploy root)
  index.html
  css/style.css
  js/app.js
  sw.js, manifest.webmanifest, favicon.svg
wrangler.toml
```

## License

[MIT](./LICENSE) © 2026 OpenCodeWEB. Free software — use it, fork it, ship it.

Made with 💜 by [OpenCodeWEB](https://github.com/OpenCodeWEB).