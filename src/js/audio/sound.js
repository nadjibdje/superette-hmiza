import { tr } from "../i18n.js";
// All audio is synthesised with Web Audio: no files to load.
// unlock() must run inside a user gesture (the "Entrer" click) before any sound can play.
let ctx = null, master, sfxBus, musicBus, musicFilter, noiseBuf;
let musicOn = localStorage.getItem("musicOn") !== "0";
let musicTimer = null, step = 0, nextT = 0;

const midi = (m) => 440 * 2 ** ((m - 69) / 12);

export function unlock() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
    sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.7;
    sfxBus.connect(master);
    musicFilter = ctx.createBiquadFilter();
    musicFilter.type = "lowpass";
    musicFilter.frequency.value = 18000;
    musicBus = ctx.createGain();
    musicBus.gain.value = 0.16;
    musicFilter.connect(musicBus).connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") ctx.resume();
}

// ---------- building blocks ----------
function tone({ f = 440, f2, type = "sine", t = 0, dur = 0.2, vol = 0.3, attack = 0.005, bus = sfxBus }) {
  if (!ctx) return;
  const s = ctx.currentTime + t, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, s);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + dur);
  g.gain.setValueAtTime(0.0001, s);
  g.gain.exponentialRampToValueAtTime(vol, s + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, s + dur);
  o.connect(g).connect(bus);
  o.start(s);
  o.stop(s + dur + 0.05);
}
function noise({ t = 0, dur = 0.2, vol = 0.3, type = "bandpass", f = 1000, f2, q = 1, attack = 0.005, bus = sfxBus }) {
  if (!ctx) return;
  const s = ctx.currentTime + t, n = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
  n.buffer = noiseBuf;
  fl.type = type;
  fl.Q.value = q;
  fl.frequency.setValueAtTime(f, s);
  if (f2) fl.frequency.exponentialRampToValueAtTime(f2, s + dur);
  g.gain.setValueAtTime(0.0001, s);
  g.gain.exponentialRampToValueAtTime(vol, s + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, s + dur);
  n.connect(fl).connect(g).connect(bus);
  n.start(s, Math.random() * 0.5);
  n.stop(s + dur + 0.05);
}
const bell = (m, t, vol = 0.25, dur = 1.4) => {
  tone({ f: midi(m), t, dur, vol });
  tone({ f: midi(m) * 2.76, t, dur: dur * 0.4, vol: vol * 0.25 });
};
const notes = (list, gap, type = "triangle", vol = 0.22, dur = 0.25) => list.forEach((m, i) => tone({ f: midi(m), type, t: i * gap, dur, vol }));

// ---------- sound effects, one per action ----------
const SFX = {
  click: () => tone({ f: 900, f2: 700, dur: 0.06, vol: 0.15 }),
  blip: () => tone({ f: 520 + Math.random() * 180, type: "square", dur: 0.035, vol: 0.035 }),
  meet: () => { tone({ f: 880, dur: 0.15, vol: 0.2 }); tone({ f: 1320, t: 0.08, dur: 0.25, vol: 0.18 }); },
  pop: () => tone({ f: 700, f2: 180, dur: 0.14, vol: 0.3 }),
  whoosh: () => noise({ dur: 0.35, vol: 0.25, f: 300, f2: 2400, q: 2 }),
  drum: () => { tone({ f: 170, f2: 70, dur: 0.18, vol: 0.5 }); noise({ dur: 0.05, vol: 0.15, f: 2000 }); },
  pow: () => { noise({ dur: 0.45, vol: 0.6, type: "lowpass", f: 3000, f2: 200 }); tone({ f: 140, f2: 40, dur: 0.4, vol: 0.6 }); },
  candy: () => { tone({ f: 1500, f2: 600, dur: 0.25, vol: 0.2 }); tone({ f: 300, t: 0.25, dur: 0.08, vol: 0.25 }); },
  shuffle: () => [0, 0.12, 0.24, 0.36, 0.48].forEach((t) => noise({ t, dur: 0.08, vol: 0.12, f: 1800, q: 3 })),
  grab: () => { tone({ f: 220, f2: 110, dur: 0.2, vol: 0.35, type: "square" }); noise({ dur: 0.15, vol: 0.2, f: 900 }); },
  tada: () => notes([72, 76, 79], 0.08, "triangle", 0.2, 0.3),
  plop: () => { tone({ f: 420 + Math.random() * 80, f2: 160, dur: 0.12, vol: 0.3 }); noise({ dur: 0.05, vol: 0.1, f: 600 }); },
  rot: () => tone({ f: 400, f2: 90, dur: 0.6, vol: 0.2, type: "sawtooth" }),
  step: () => noise({ dur: 0.06, vol: 0.06, type: "lowpass", f: 500 }),
  cart: () => { for (let i = 0; i < 9; i++) noise({ t: i * 0.05, dur: 0.04, vol: 0.12, f: 2500 + Math.random() * 1500, q: 6 }); tone({ f: 90, t: 0.45, dur: 0.15, vol: 0.4 }); },
  rip: () => { for (let i = 0; i < 14; i++) noise({ t: i * 0.03, dur: 0.05, vol: 0.25 * Math.random() + 0.1, type: "highpass", f: 2500 }); },
  stamp: () => { tone({ f: 110, f2: 50, dur: 0.25, vol: 0.55 }); noise({ dur: 0.12, vol: 0.3, type: "lowpass", f: 1200 }); },
  clink: () => { tone({ f: 2600, dur: 0.4, vol: 0.12 }); tone({ f: 3900, dur: 0.25, vol: 0.06 }); },
  yum: () => tone({ f: 400, f2: 900, dur: 0.35, vol: 0.2, type: "triangle" }),
  beep: () => { tone({ f: 1000, dur: 0.1, vol: 0.15, type: "square" }); tone({ f: 1000, t: 0.18, dur: 0.1, vol: 0.15, type: "square" }); },
  zoom: () => tone({ f: 300, f2: 1200, dur: 0.5, vol: 0.1, type: "sawtooth" }),
  hum: () => tone({ f: 70, dur: 0.6, vol: 0.12, type: "sawtooth" }),
  engine: () => { tone({ f: 55, f2: 95, dur: 0.9, vol: 0.25, type: "sawtooth" }); noise({ dur: 0.9, vol: 0.1, type: "lowpass", f: 300 }); },
  honk: () => { tone({ f: 330, dur: 0.35, vol: 0.18, type: "square", attack: 0.02 }); tone({ f: 415, dur: 0.35, vol: 0.14, type: "square", attack: 0.02 }); },
  crash: () => { noise({ dur: 0.9, vol: 0.55, type: "lowpass", f: 4000, f2: 300 }); tone({ f: 120, f2: 35, dur: 0.6, vol: 0.6 }); for (let i = 1; i < 6; i++) tone({ f: 1800 + i * 500, t: 0.1 + i * 0.07, dur: 0.15, vol: 0.06 }); },
  flick: () => tone({ f: 1400, f2: 2200, dur: 0.05, vol: 0.2 }),
  spin: () => { for (let i = 0; i < 12; i++) tone({ f: 2400, t: i * 0.11, dur: 0.05, vol: 0.05 + 0.04 * Math.sin(i) ** 2 }); },
  ting: () => { tone({ f: 1800, dur: 0.8, vol: 0.18 }); tone({ f: 2700, dur: 0.5, vol: 0.08 }); },
  win: () => notes([72, 76, 79, 84], 0.09, "triangle", 0.22, 0.35),
  lose: () => [67, 66, 65].forEach((m, i) => tone({ f: midi(m), f2: midi(m) * 0.94, t: i * 0.28, dur: 0.3, vol: 0.18, type: "sawtooth" })),
  even: () => notes([72, 72], 0.15, "triangle", 0.16, 0.2),
  door: () => { noise({ dur: 0.9, vol: 0.18, f: 400, f2: 1400, q: 1.5 }); tone({ f: 90, t: 0.85, dur: 0.12, vol: 0.3 }); },
  chime: () => { bell(76, 0, 0.25); bell(72, 0.45, 0.25); bell(67, 0.9, 0.25, 2); },
  bird: () => [0, 0.14, 0.28].forEach((t) => tone({ f: 2600 + Math.random() * 800, f2: 4200, t, dur: 0.09, vol: 0.05 })),
  bikebell: () => [0, 0.16].forEach((t) => { tone({ f: 2300, t, dur: 0.5, vol: 0.1 }); tone({ f: 3200, t, dur: 0.3, vol: 0.04 }); }),
  page: () => noise({ dur: 0.2, vol: 0.12, f: 1500, f2: 4000, q: 1 }),
  fanfare: () => { notes([67, 72, 76, 79], 0.14, "square", 0.08, 0.3); notes([67, 72, 76, 79], 0.14, "triangle", 0.18, 0.3); bell(84, 0.6, 0.2, 2); },
};

export function sfx(name) {
  if (!ctx || !SFX[name]) return;
  try { SFX[name](); } catch { /* audio is a bonus: never break the game */ }
}

// ---------- background music: calm "supermarket" bossa loop (Fmaj7 Dm7 Gm7 C7 Am7 D7 Gm7 C7) ----------
const CH = [[41, [53, 57, 60, 64]], [38, [53, 57, 60, 62]], [43, [55, 58, 62, 65]], [36, [52, 55, 58, 60]],
  [45, [52, 55, 57, 60]], [38, [54, 57, 60, 62]], [43, [55, 58, 62, 65]], [36, [52, 55, 58, 60]]];
const MEL = [72, 0, 69, 0, 72, 74, 76, 0, 77, 0, 76, 74, 0, 0, 69, 0, 74, 0, 70, 0, 74, 0, 77, 0, 76, 0, 0, 72, 70, 0, 0, 0,
  72, 0, 69, 0, 76, 0, 72, 0, 74, 0, 72, 0, 66, 0, 69, 0, 70, 0, 74, 0, 77, 0, 74, 0, 76, 0, 79, 0, 76, 0, 0, 0];
const EIGHTH = 60 / 100 / 2;

function keys(m, t, vol, dur) {
  tone({ f: midi(m), t, dur, vol, bus: musicFilter, attack: 0.01 });
  tone({ f: midi(m) * 2, t, dur: dur * 0.5, vol: vol * 0.25, bus: musicFilter, attack: 0.01 });
}
function scheduleStep(s, at) {
  const t = at - ctx.currentTime, bar = Math.floor(s / 8) % 8, e = s % 8, [root, chord] = CH[bar];
  if (e === 0 || e === 3 || e === 6) chord.forEach((m) => keys(m, t, 0.07, 0.9));
  if (e === 0) tone({ f: midi(root), t, dur: 0.6, vol: 0.32, type: "triangle", bus: musicFilter });
  if (e === 4) tone({ f: midi(root + 7), t, dur: 0.5, vol: 0.26, type: "triangle", bus: musicFilter });
  if (e === 7) tone({ f: midi(root + 12), t, dur: 0.2, vol: 0.16, type: "triangle", bus: musicFilter });
  noise({ t, dur: 0.05, vol: e % 2 ? 0.025 : 0.045, type: "highpass", f: 7000, bus: musicFilter });
  const m = MEL[s % 64];
  if (m && Math.floor(s / 64) % 2 === 0) {
    tone({ f: midi(m), t, dur: 0.7, vol: 0.13, bus: musicFilter });
    tone({ f: midi(m) * 4, t, dur: 0.15, vol: 0.015, bus: musicFilter });
  }
}
function startMusic() {
  if (!ctx || musicTimer) return;
  nextT = ctx.currentTime + 0.1;
  musicTimer = setInterval(() => {
    while (nextT < ctx.currentTime + 0.3) {
      scheduleStep(step++, nextT);
      nextT += EIGHTH;
    }
  }, 80);
}
function stopMusic() {
  clearInterval(musicTimer);
  musicTimer = null;
}
export function music(play = true) {
  if (play && musicOn) startMusic();
  else stopMusic();
}
// Outside the store the music sounds muffled; muffle(false) opens it up when the doors open.
export function muffle(on) {
  if (!ctx) return;
  const f = musicFilter.frequency;
  f.cancelScheduledValues(ctx.currentTime);
  f.setValueAtTime(f.value, ctx.currentTime);
  f.exponentialRampToValueAtTime(on ? 500 : 18000, ctx.currentTime + (on ? 0.05 : 1.2));
}

// ---------- the music toggle in the corner ----------
export function initSoundButtons() {
  const mus = document.querySelector("#mus");
  const paint = () => {
    mus.setAttribute("aria-pressed", musicOn);
    mus.textContent = musicOn ? tr("♪ Musique", "♪ Music") : tr("♪ Musique coupée", "♪ Music off");
  };
  mus.onclick = () => {
    unlock();
    musicOn = !musicOn;
    localStorage.setItem("musicOn", musicOn ? "1" : "0");
    music(musicOn);
    paint();
  };
  paint();
}
