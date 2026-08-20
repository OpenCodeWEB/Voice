# Track: xvoice-app — xVoice AI v1

## Problem
There is no open-source, zero-limit, multilingual TTS web app under OpenCodeWEB. Cloud TTS APIs have quotas and cost; users deserve free unlimited voice generation.

## Solution
A single-page app at `vaix.pages.dev` using the **Web Speech API** (`speechSynthesis`):
- Type text → pick language/voice → speak instantly (unlimited, client-side, private)
- Pitch / rate / volume sliders
- **Download as audio file** via MediaRecorder capture (WebM/OGG; WAV via AudioContext decode)
- Sample phrases per voice group + language search/filter
- Live stats (languages, voices) + generation counter (localStorage)
- Bengali (bn-BD/bn-IN) + English + all voices the browser exposes
- Works offline (PWA-lite service worker, v1 backlog)

## Acceptance
1. `vaix.pages.dev` loads the app
2. Selecting a voice speaks text immediately (Chrome/Edge)
3. Download produces a playable audio file
4. Language filter + search work; Bengali voices present on Windows
5. No external API calls for synthesis; text stays in-browser
6. Repo public, Dev branch holds all code