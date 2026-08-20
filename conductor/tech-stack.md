# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Hosting | Cloudflare Pages (`vaix.pages.dev`) | Free, global CDN, git-integrated |
| Rendering | Static HTML/CSS/vanilla JS | Zero build step, instant load, no framework cost |
| Speech | Web Speech API (`speechSynthesis`) | Browser-native, unlimited, free, offline-capable, 100+ languages |
| Recording | MediaRecorder + AudioContext | Captures synthesized audio for WAV/WebM download |
| Icons | Inline SVG | No external requests |
| Fonts | System stack | No external requests |
| License | MIT | Open-source per OpenCodeWEB standard |

## Constraints
- No server-side TTS — client-only guarantees unlimited + private.
- Voice availability depends on OS/browser; app surfaces everything the platform exposes and degrades gracefully.
- No build step — `public/` is the Pages output dir directly.