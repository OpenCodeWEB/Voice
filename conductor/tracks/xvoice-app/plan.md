# Plan — xvoice-app

## Files
1. `public/index.html` — app shell: textarea, voice picker (grouped by lang), sliders, speak/stop/download, stats, footer
2. `public/css/style.css` — dark glass theme, responsive
3. `public/js/app.js` — speechSynthesis logic, voice loading (voiceschanged), capture+download, stats, search/filter
4. `public/manifest.webmanifest` + `public/sw.js` — PWA-lite (offline cache)
5. `public/favicon.svg` — xVoice mark
6. `README.md` — project docs (open source, MIT)
7. `wrangler.toml` — Pages config (`pages_build_output_dir = "public"`, production branch Dev)
8. `conductor/` — product.md, tech-stack.md, workflow.md, tracks.md (+ this track)

## Steps
1. Context files (done)
2. index.html + style.css
3. app.js (voices, speak, capture, stats)
4. PWA files
5. Pages project `vaix` + first deploy
6. Browser verify (speak + download + bn voices)
7. Git commit + push Dev

## Notes
- `speechSynthesis.getVoices()` may be empty until `voiceschanged` — load on both events.
- MediaRecorder captures the default output (speaker) — on some browsers may require user gesture; we start recording on the same click as speak.
- Download format: prefer `audio/webm;codecs=opus`; fallback `audio/ogg`. WAV conversion is a bonus (decodeAudioData + WAV encoder).