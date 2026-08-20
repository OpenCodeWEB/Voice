# xVoice AI — Product Definition

## Vision
xVoice AI is an open-source, limit-free multilingual voice/audio generation tool. Anyone can convert text to speech in **many languages** with **zero limits** — no API keys, no quotas, no paywalls, no accounts. The code lives at `github.com/OpenCodeWEB/Voice` (Dev branch holds all updates) and the live website is **`vaix.pages.dev`**.

## Users
- Content creators needing quick narration in any language
- Developers wanting TTS without paying for cloud APIs
- Language learners practicing pronunciation
- Accessibility users (screen-reader style narration)
- Anyone who wants unlimited, private, client-side voice generation

## Principles
1. **No limits** — free forever, unlimited characters, unlimited generations, all client-side.
2. **Private by design** — audio is synthesized in the browser (Web Speech API); text never leaves the device.
3. **Many languages** — full language/voice catalog with auto language detection per selected voice.
4. **Open source** — MIT license, all code public, contributions welcome.
5. **Simple & beautiful** — one page, instant result, works on desktop and mobile.

## Features (v1)
- Text → speech in 100+ languages (whatever the OS/browser exposes)
- Pitch, rate, and volume controls
- Language auto-detect from chosen voice
- "Speak" + stop + download as audio file (MediaRecorder)
- Sample phrase presets (hello, demo, per-language)
- Voice listing grouped by language
- Live stats (languages, voices, generations) — honest, client-computed
- PWA-lite: works offline after first load

## Non-goals (v1)
- Voice cloning / neural model training
- Server-side synthesis (kept client-side for zero-limit privacy)
- Authentication, accounts, quotas, payments

## Success criteria
- `vaix.pages.dev` serves the app; generation works in Chrome/Edge/Firefox
- Bengali + English + many other languages selectable with distinct voices
- Audio download produces a playable file
- Repo public with Dev branch as source of truth