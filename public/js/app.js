/**
 * xVoice AI — limit-free multilingual voice generator.
 * 100% client-side via the Web Speech API. No servers, no keys, no quotas.
 */
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const els = {
    text: $("text"),
    lang: $("lang"),
    voice: $("voice"),
    rate: $("rate"),
    pitch: $("pitch"),
    volume: $("volume"),
    outRate: $("out-rate"),
    outPitch: $("out-pitch"),
    outVol: $("out-vol"),
    speak: $("speak"),
    stop: $("stop"),
    download: $("download"),
    status: $("status"),
    samples: $("samples"),
    vsearch: $("vsearch"),
    vlang: $("vlang"),
    voiceList: $("voice-list"),
    statLangs: $("stat-langs"),
    statVoices: $("stat-voices"),
    statGens: $("stat-gens"),
  };

  let voices = [];
  let selectedVoice = null;
  let mediaRecorder = null;
  let recordedChunks = [];
  let isRecording = false;

  const LS_GENS = "xvoice_gens";
  const LS_VOICE = "xvoice_voice_uri";
  let gens = parseInt(localStorage.getItem(LS_GENS) || "0", 10);

  /* ── voices ─────────────────────────────────────────────── */

  function langName(code) {
    try {
      return new Intl.DisplayNames(["en"], { type: "language" }).of(code) || code;
    } catch {
      return code;
    }
  }

  function loadVoices() {
    voices = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    // dedupe by voiceURI, prefer localService
    const seen = new Map();
    for (const v of voices) {
      const cur = seen.get(v.voiceURI);
      if (!cur || (v.localService && !cur.localService)) seen.set(v.voiceURI, v);
    }
    voices = [...seen.values()];

    // language options
    const langs = new Map();
    for (const v of voices) {
      const code = (v.lang || "und").split("-")[0].toLowerCase();
      if (!langs.has(code)) langs.set(code, { code, count: 0, names: new Set() });
      langs.get(code).count += 1;
      langs.get(code).names.add(v.name);
    }
    const sorted = [...langs.values()].sort((a, b) => a.code.localeCompare(b.code));

    els.lang.innerHTML =
      '<option value="">All languages</option>' +
      sorted
        .map((l) => `<option value="${l.code}">${langName(l.code)} (${l.count})</option>`)
        .join("");

    els.vlang.innerHTML =
      '<option value="">All languages</option>' +
      sorted.map((l) => `<option value="${l.code}">${langName(l.code)}</option>`).join("");

    renderVoiceSelect();
    renderCatalog();
    updateStats();
  }

  function voicesForLang(langCode) {
    return langCode
      ? voices.filter((v) => (v.lang || "").toLowerCase().startsWith(langCode.toLowerCase()))
      : voices;
  }

  function renderVoiceSelect() {
    const lang = els.lang.value;
    const list = voicesForLang(lang);
    const saved = localStorage.getItem(LS_VOICE);
    els.voice.innerHTML = list
      .map((v) => `<option value="${v.voiceURI}" ${v.voiceURI === saved ? "selected" : ""}>${v.name} (${v.lang})</option>`)
      .join("");
    if (!list.some((v) => v.voiceURI === saved)) {
      els.voice.value = list[0] ? list[0].voiceURI : "";
    }
    selectedVoice = list.find((v) => v.voiceURI === els.voice.value) || null;
  }

  function renderCatalog() {
    const q = (els.vsearch.value || "").trim().toLowerCase();
    const fl = els.vlang.value;
    const list = voices.filter((v) => {
      if (fl && !(v.lang || "").toLowerCase().startsWith(fl)) return false;
      if (q && !(`${v.name} ${v.lang}`).toLowerCase().includes(q)) return false;
      return true;
    });
    els.voiceList.innerHTML = list
      .slice(0, 300)
      .map(
        (v) =>
          `<li>
            <div class="vl">
              <div class="vname">${escapeHtml(v.name)}${v.localService ? "" : ' <span title="remote voice">☁</span>'}</div>
              <div class="vlang">${escapeHtml(v.lang)}</div>
            </div>
            <button data-uri="${escapeAttr(v.voiceURI)}">Test</button>
          </li>`
      )
      .join("");
    if (!list.length) els.voiceList.innerHTML = "<li style='grid-column:1/-1;color:var(--muted)'>No voices match.</li>";
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function escapeAttr(s) {
    return escapeHtml(s);
  }

  /* ── speak ──────────────────────────────────────────────── */

  function pickVoice() {
    const uri = els.voice.value;
    return voices.find((v) => v.voiceURI === uri) || null;
  }

  function speakNow() {
    const text = els.text.value.trim();
    if (!text) {
      setStatus("Type something first.", "err");
      return;
    }
    if (!("speechSynthesis" in window)) {
      setStatus("Your browser does not support speech synthesis.", "err");
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice();
    if (v) {
      u.voice = v;
      u.lang = v.lang;
      localStorage.setItem(LS_VOICE, v.voiceURI);
    }
    u.rate = parseFloat(els.rate.value);
    u.pitch = parseFloat(els.pitch.value);
    u.volume = parseFloat(els.volume.value);
    u.onstart = () => {
      setStatus("Speaking…", "ok");
      els.stop.disabled = false;
      els.download.disabled = false;
    };
    u.onend = () => {
      gens += 1;
      localStorage.setItem(LS_GENS, String(gens));
      els.statGens.textContent = gens;
      setStatus("Done. Ready for the next one — no limits. 🎙", "ok");
      els.stop.disabled = true;
      stopCapture();
    };
    u.onerror = (e) => {
      setStatus("Error: " + e.error, "err");
      els.stop.disabled = true;
      stopCapture();
    };
    // record alongside (user gesture same tick)
    startCapture();
    speechSynthesis.speak(u);
  }

  function stopSpeak() {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    els.stop.disabled = true;
    setStatus("Stopped.", "");
    stopCapture();
  }

  /* ── capture & download ────────────────────────────────── */

  async function startCapture() {
    stopCapture();
    if (!navigator.mediaDevices || !window.MediaRecorder) return;
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ audio: true, video: false }).catch(() => null);
      if (!stream) return;
      const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/ogg;codecs=opus")
          ? "audio/ogg;codecs=opus"
          : "";
      mediaRecorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      recordedChunks = [];
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size) recordedChunks.push(e.data);
      };
      mediaRecorder.onstop = () => stream.getTracks().forEach((t) => t.stop());
      mediaRecorder.start();
      isRecording = true;
    } catch {
      isRecording = false;
    }
  }

  function stopCapture() {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      try {
        mediaRecorder.stop();
      } catch {}
    }
    mediaRecorder = null;
    isRecording = false;
  }

  function downloadAudio() {
    if (!recordedChunks.length) {
      setStatus("Nothing recorded yet — press Speak and let it finish.", "err");
      return;
    }
    const blob = new Blob(recordedChunks, {
      type: mediaRecorder ? mediaRecorder.mimeType || "audio/webm" : "audio/webm",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const ext = (blob.type.includes("ogg") ? "ogg" : "webm");
    a.href = url;
    a.download = `xvoice-${Date.now()}.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    setStatus("Saved! Check your downloads folder. 🎵", "ok");
  }

  /* ── misc ───────────────────────────────────────────────── */

  function setStatus(msg, kind) {
    els.status.textContent = msg;
    els.status.className = "note" + (kind ? " " + kind : "");
  }

  function updateStats() {
    const langSet = new Set(voices.map((v) => (v.lang || "und").split("-")[0].toLowerCase()));
    els.statLangs.textContent = langSet.size || "–";
    els.statVoices.textContent = voices.length || "–";
    els.statGens.textContent = gens;
  }

  /* ── events ─────────────────────────────────────────────── */

  els.speak.addEventListener("click", speakNow);
  els.stop.addEventListener("click", stopSpeak);
  els.download.addEventListener("click", downloadAudio);

  els.rate.addEventListener("input", () => (els.outRate.textContent = parseFloat(els.rate.value).toFixed(2)));
  els.pitch.addEventListener("input", () => (els.outPitch.textContent = parseFloat(els.pitch.value).toFixed(2)));
  els.volume.addEventListener("input", () => (els.outVol.textContent = parseFloat(els.volume.value).toFixed(2)));

  els.lang.addEventListener("change", renderVoiceSelect);
  els.vsearch.addEventListener("input", renderCatalog);
  els.vlang.addEventListener("change", renderCatalog);

  els.samples.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-s]");
    if (!btn) return;
    els.text.value = btn.dataset.s;
    els.text.focus();
  });

  els.voiceList.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-uri]");
    if (!btn) return;
    const v = voices.find((x) => x.voiceURI === btn.dataset.uri);
    if (!v) return;
    els.lang.value = v.lang.split("-")[0].toLowerCase();
    renderVoiceSelect();
    els.voice.value = v.voiceURI;
    selectedVoice = v;
    localStorage.setItem(LS_VOICE, v.voiceURI);
    const u = new SpeechSynthesisUtterance("Hello! Testing " + v.name + ".");
    u.voice = v;
    u.lang = v.lang;
    u.rate = parseFloat(els.rate.value);
    u.pitch = parseFloat(els.pitch.value);
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  });

  // voices load async in most browsers
  if ("speechSynthesis" in window) {
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
    // keep synthesis alive on some mobile browsers
    setInterval(() => {
      if (!speechSynthesis.speaking) speechSynthesis.resume();
    }, 10000);
  } else {
    setStatus("Speech synthesis is not supported in this browser.", "err");
  }

  // resume voices if they arrive late
  setTimeout(loadVoices, 1500);
})();