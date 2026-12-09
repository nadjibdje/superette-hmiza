// Outside the store, seen from above at an angle (a busy illustrated street). The camera follows the
// player along the sidewalk, the sliding doors open, the camera dives through them, then done() runs.
import { buildCharacterSvg } from "./characterSvg.js";
import { PLAYER } from "../npc/npcData.js";
import { sfx, muffle } from "../audio/sound.js";
import { tr } from "../i18n.js";

const K = "#14110f";
// Facade plane: x along the wall, y down the wall. Ground plane: u along the wall, w away from it.
const SLOPE = 0.25;
const G = (u, w) => [u - 0.6 * w, SLOPE * u + 0.85 * w + 420];
const pct = ([x, y]) => [(x / 1600) * 100, (y / 900) * 100];

const look = (o) => ({ build: "m", age: "a", face: "o", ex: "", accent: "#fff", skin: "#e0ac69", hair: "short", hc: "#2a1d16", top: "#4f7fb8", bottom: "#2d3a4f", ...o });
const PEOPLE = [
  { u: 250, w: 60, look: look({ hair: "bob", hc: "#6b3b1f", skin: "#f0c9a0", top: "#e07a5f", bottom: "#3b4a6b", ex: "glasses" }) },
  { u: 640, w: 75, mood: "happy", look: look({ hair: "wavy", hc: "#3a2418", skin: "#c68642", top: "#4f6fb8", skirt: "#a0525e", bottom: "#a0525e" }) },
  { u: 1085, w: 40, look: look({ build: "l", skin: "#8d5a3c", hat: ["cap", "#2f6b3a", "#1d4a26"], top: "#ffd23f", pat: ["stripes", "#cfd3d8"], bottom: "#c98a2b", ex: "badge" }) },
  { u: 1395, w: 100, look: look({ hair: "bun", hc: "#b5651d", skin: "#f6d3b3", top: "#5a8f4a", pat: ["stripes", "#fff"], bottom: "#4a3a5a" }) },
  { u: 60, w: 175, look: look({ build: "s", hair: "crop", hc: "#111", skin: "#e8bda0", top: "#3b3b3b", bottom: "#f1ead7", ex: "glasses" }) },
  { u: 420, w: 235, h: 14, look: look({ age: "c", build: "s", face: "r", hair: "bob", hc: "#1f1410", skin: "#8d5a3c", top: "#ff8fb8", bottom: "#3b6e9c" }) },
  { u: 480, w: 228, look: look({ hair: "bob", hc: "#1f1410", skin: "#8d5a3c", top: "#7b4fc0", skirt: "#3b3b5a", bottom: "#3b3b5a", ex: "hoop" }) },
  { u: 1190, w: 205, look: look({ age: "s", hair: "short", hc: "#d8d8d8", skin: "#e8bda0", top: "#7a8f4a", pat: ["checker", "#5a6b36"], bottom: "#6b5a4a", ex: "glasses" }) },
  { u: 1255, w: 212, look: look({ age: "s", hair: "bun", hc: "#c9ccd2", skin: "#f0c9a0", top: "#556b2f", bottom: "#6b4f3a" }) },
];
// Passers-by crossing the whole sidewalk forever: from (u0,w) to (u1,w).
const WALKERS = [
  { u0: 1900, u1: -350, w: 150, dur: 21000, delay: -6000, look: look({ skin: "#6b4226", top: "#e63946", bottom: "#1d1a1a", hair: "short", hc: "#111" }) },
  { u0: -350, u1: 1900, w: 205, dur: 25000, delay: -15000, look: look({ build: "s", skin: "#f0c9a0", hat: ["beanie", "#a83232", "#7a1f1f"], top: "#8a5a3b", bottom: "#d9c48b", ex: "stubble" }) },
];

const bike = ([x, y], c) => `<g transform="translate(${x} ${y})" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round">
<circle cx="-48" cy="-34" r="32"/><circle cx="48" cy="-34" r="32"/><path d="M-48 -34L-12 -34L18 -78L-22 -78ZM-12 -34L-30 -86M48 -34L22 -96L40 -100" stroke="${c}" stroke-width="7"/><path d="M-40 -88H-20M30 -100H48" stroke-width="7"/></g>`;
const bench = ([x, y]) => `<g transform="translate(${x} ${y}) matrix(1 ${SLOPE} 0 1 0 0)" stroke="${K}" stroke-width="5" stroke-linejoin="round">
<rect x="-110" y="-70" width="220" height="16" rx="4" fill="#b07a45"/><rect x="-110" y="-96" width="220" height="14" rx="4" fill="#b07a45"/><rect x="-110" y="-120" width="220" height="14" rx="4" fill="#b07a45"/>
<path d="M-96 -54V0M96 -54V0M-100 -120V-54M100 -120V-54" stroke-width="8" fill="none"/></g>`;
const carts = ([x, y]) => `<g transform="translate(${x} ${y}) matrix(1 ${SLOPE} 0 1 0 0)" stroke="${K}" stroke-width="4" fill="none">${[0, 22, 44, 66].map((d) =>
  `<g transform="translate(${d} 0)"><path d="M-60 -110H40L30 -40H-52Z" fill="rgba(200,210,220,.5)"/><path d="M-50 -95H34M-48 -80H32M-46 -65H30M-40 -110V-40M-20 -110V-40M0 -110V-40M20 -110V-40M40 -110L56 -126H70"/><circle cx="-44" cy="-14" r="10" fill="#333"/><circle cx="24" cy="-14" r="10" fill="#333"/><path d="M-50 -40L-44 -24M30 -40L24 -24"/></g>`).join("")}</g>`;
const pot = ([x, y]) => `<g transform="translate(${x} ${y})" stroke="${K}" stroke-width="4"><path d="M-30 -60H30L22 0H-22Z" fill="#c0603a"/><path d="M0 -60C-40 -100 -50 -150 -10 -170C0 -130 10 -110 0 -60ZM0 -60C40 -100 60 -140 26 -165C10 -120 0 -100 0 -60Z" fill="#4f9a4a"/></g>`;
const lamp = ([x, y]) => `<g transform="translate(${x} ${y})" stroke="${K}" stroke-width="5"><rect x="-8" y="-380" width="16" height="380" fill="#2f3a3a"/><rect x="-26" y="-12" width="52" height="14" fill="#2f3a3a"/><path d="M-30 -380H30L20 -440H-20Z" fill="#ffe9a8"/><path d="M-36 -380H36" stroke-width="8"/></g>`;
const leaves = Array.from({ length: 30 }, (_, i) => {
  const [x, y] = G((i * 397) % 1900 - 200, (i * 131) % 330);
  return `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" transform="rotate(${(i * 47) % 180} ${x} ${y})" fill="${["#c98a2b", "#a0522d", "#d9a04f"][i % 3]}" stroke="${K}" stroke-width="2"/>`;
}).join("");

function sceneSvg() {
  const winUp = (x) => `<g><rect x="${x}" y="-300" width="170" height="230" fill="#9fd0e8" stroke="${K}" stroke-width="8"/><path d="M${x + 85} -300V-70M${x} -185H${x + 170}" stroke="${K}" stroke-width="6"/><path d="M${x + 8} -292Q${x + 40} -200 ${x + 10} -110Z" fill="#fff3d6" opacity=".9"/><rect x="${x - 10}" y="-70" width="190" height="24" fill="#c9a87a" stroke="${K}" stroke-width="5"/><g fill="#e63946" stroke="${K}" stroke-width="3">${[20, 60, 100, 140].map((d) => `<circle cx="${x + d + 10}" cy="-78" r="12"/>`).join("")}</g></g>`;
  const shopWin = (x, w) => `<g><rect x="${x}" y="190" width="${w}" height="200" fill="#d6f1ff" stroke="${K}" stroke-width="8"/>${[0, 1, 2].map((r) => `<path d="M${x + 10} ${250 + r * 55}H${x + w - 10}" stroke="#8a5a3b" stroke-width="7"/>${Array.from({ length: Math.floor(w / 42) }, (_, i) => `<circle cx="${x + 26 + i * 42}" cy="${236 + r * 55}" r="14" fill="${["#e63946", "#ffd23f", "#7cb518", "#ff8c1a"][(i + r) % 4]}" stroke="${K}" stroke-width="3"/>`).join("")}`).join("")}
<rect x="${x + w - 130}" y="200" width="110" height="46" rx="6" fill="#ffe14d" stroke="${K}" stroke-width="4"/><text x="${x + w - 75}" y="232" text-anchor="middle" font-size="24" font-weight="900" fill="${K}">${tr("PROMO", "SALE")}</text>
<path d="M${x - 20} 140H${x + w + 20}L${x + w} 190H${x}Z" fill="url(#awn)" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`;
  const wallLamp = (x) => `<g stroke="${K}" stroke-width="5"><path d="M${x} 230H${x + 30}V250" fill="none"/><path d="M${x + 14} 250H${x + 46}L${x + 42} 300H${x + 18}Z" fill="#ffe9a8"/><path d="M${x + 10} 250L${x + 30} 236L${x + 50} 250Z" fill="#2f3a3a"/></g>`;
  return `<svg class="iback" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
<pattern id="stone" width="120" height="40" patternUnits="userSpaceOnUse"><rect width="120" height="40" fill="#f4dcae"/><path d="M0 0H120M60 0V20M0 20H120M0 20V40" stroke="#d9bd8c" stroke-width="3"/></pattern>
<pattern id="pave" width="100" height="80" patternUnits="userSpaceOnUse"><rect width="100" height="80" fill="#ece1cc"/><path d="M0 0H100M0 0V80" stroke="#cfbd9f" stroke-width="4"/></pattern>
<pattern id="awn" width="60" height="10" patternUnits="userSpaceOnUse"><rect width="30" height="10" fill="#e63946"/><rect x="30" width="30" height="10" fill="#fff"/></pattern>
</defs>
<g transform="matrix(1 ${SLOPE} 0 1 0 0)">
<rect x="-200" y="-460" width="2100" height="880" fill="url(#stone)"/>
${[-150, 70, 300].map((y, i) => `<ellipse cx="${80 + i * 140}" cy="${y}" rx="${160 - i * 30}" ry="70" fill="rgba(60,40,20,.08)"/>`).join("")}
${[40, 300, 1350, 1610].map(winUp).join("")}
<rect x="-200" y="118" width="2100" height="24" fill="#d9bb88" stroke="${K}" stroke-width="6"/>
${shopWin(90, 480)}${shopWin(1150, 520)}
<rect x="500" y="-40" width="780" height="140" rx="12" fill="#1f6b45" stroke="${K}" stroke-width="9"/>
<text x="890" y="35" text-anchor="middle" font-size="58" font-weight="900" fill="#ffe14d" stroke="${K}" stroke-width="2" font-family="Comic Sans MS, Chalkboard SE, sans-serif">${tr("SUPÉRETTE DE HMIZA", "HMIZA'S CORNER SHOP")}</text>
<text x="890" y="78" text-anchor="middle" font-size="24" font-weight="700" fill="#fff" font-family="Comic Sans MS, Chalkboard SE, sans-serif">${tr("OUVERT TOUS LES JOURS · DEPUIS 1985", "OPEN EVERY DAY · SINCE 1985")}</text>
<rect x="750" y="150" width="280" height="270" fill="#2b2f3a" stroke="${K}" stroke-width="8"/>
<rect x="764" y="164" width="252" height="256" fill="#fff1b8"/>
<g opacity=".8">${[0, 1, 2].map((r) => `<path d="M780 ${230 + r * 60}H1000" stroke="#d9a04f" stroke-width="10"/>`).join("")}</g>
<g class="dl"><rect x="764" y="164" width="126" height="256" fill="rgba(170,220,245,.85)" stroke="${K}" stroke-width="5"/><text x="827" y="200" text-anchor="middle" font-size="20" font-weight="900" fill="${K}">${tr("ENTRÉE", "WAY IN")}</text><path d="M790 250L860 330M800 300L830 335" stroke="#fff" stroke-width="6" opacity=".7"/></g>
<g class="dr"><rect x="890" y="164" width="126" height="256" fill="rgba(170,220,245,.85)" stroke="${K}" stroke-width="5"/><circle cx="953" cy="230" r="22" fill="#ff5c8a" stroke="${K}" stroke-width="4"/><path d="M916 260L986 340" stroke="#fff" stroke-width="6" opacity=".7"/></g>
${wallLamp(670)}${wallLamp(1060)}
<rect x="-200" y="392" width="2100" height="28" fill="#c9a87a" stroke="${K}" stroke-width="5"/>
</g>
<g transform="matrix(1 ${SLOPE} -0.6 0.85 0 420)">
<rect x="-600" y="0" width="3200" height="262" fill="url(#pave)"/>
<rect x="-600" y="0" width="3200" height="38" fill="rgba(60,40,20,.12)"/>
<rect x="-600" y="262" width="3200" height="18" fill="#bdb8ad" stroke="${K}" stroke-width="4"/>
<rect x="-600" y="280" width="3200" height="500" fill="#6b6f78"/>
<path d="M-600 420H2600" stroke="#fff" stroke-width="8" stroke-dasharray="60 50"/>
</g>
${leaves}
${bench(G(210, 30))}${pot(G(730, 22))}${pot(G(1050, 22))}${carts(G(1470, 45))}
${bike(G(260, 305), "#2f6fe0")}${bike(G(420, 310), "#e63946")}${bike(G(580, 305), "#7cb518")}${bike(G(740, 312), "#ff8c1a")}
${lamp(G(1320, 255))}
</svg>`;
}

function person(p, cls = "") {
  const [x, y] = pct(G(p.u, p.w));
  return `<div class="ip npc ${cls}" data-mood="${p.mood || "idle"}" style="left:${x}%;top:${y}%;--h:${p.h || 21};z-index:${Math.round(y * 10)}">${buildCharacterSvg(p.look)}</div>`;
}

export function playIntro(done) {
  const game = document.querySelector("#game");
  const box = document.createElement("section");
  box.id = "intro";
  box.innerHTML = `<div class="icam">${sceneSvg()}<div class="ilayer">${PEOPLE.map((p) => person(p)).join("")}${WALKERS.map((p) => person({ ...p, u: p.u0 }, "walking")).join("")}${person({ u: -150, w: 200, look: PLAYER }, "me walking")}</div></div>
<p class="icap" aria-live="polite"></p><button type="button" class="iskip">${tr("Passer ›", "Skip ›")}</button><div class="iflash"></div>`;
  game.append(box);
  const cam = box.querySelector(".icam"), cap = box.querySelector(".icap"), me = box.querySelector(".ip.me");
  const timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const anims = [];
  const say = (t) => { cap.textContent = t; cap.classList.remove("on"); void cap.offsetWidth; cap.classList.add("on"); };

  box.querySelectorAll(".ip.walking:not(.me)").forEach((el, i) => {
    const w = WALKERS[i], a = pct(G(w.u0, w.w)), b = pct(G(w.u1, w.w));
    el.style.setProperty("--f", w.u1 > w.u0 ? 1 : -1);
    anims.push(el.animate([{ left: `${a[0]}%`, top: `${a[1]}%` }, { left: `${b[0]}%`, top: `${b[1]}%` }], { duration: w.dur, delay: w.delay, iterations: Infinity }));
  });
  me.classList.remove("walking");

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    clearInterval(steps);
    anims.forEach((a) => a.cancel());
    muffle(false);
    box.remove();
    done();
  };
  let steps = null;
  box.querySelector(".iskip").onclick = () => { sfx("click"); sfx("chime"); finish(); };

  muffle(true);
  say(tr("Voici la Supérette de Hmiza ! Aujourd'hui, il y a plein de monde.", "Here is Hmiza's Corner Shop! It's very busy today."));
  at(300, () => sfx("bird"));
  at(1700, () => sfx("bikebell"));
  at(1300, () => {
    const a = pct(G(-150, 200)), b = pct(G(880, 85));
    me.classList.add("walking");
    anims.push(me.animate([{ left: `${a[0]}%`, top: `${a[1]}%` }, { left: `${b[0]}%`, top: `${b[1]}%` }], { duration: 5000, easing: "ease-out", fill: "forwards" }));
    steps = setInterval(() => sfx("step"), 330);
    cam.classList.add("follow");
  });
  at(3300, () => sfx("bird"));
  at(3600, () => say(tr("Allez, on y va ! Tu vas rencontrer des gens et jouer avec eux.", "Come on, let's go! You'll meet people and play with them.")));
  at(6300, () => {
    clearInterval(steps);
    me.classList.remove("walking");
    box.classList.add("open");
    sfx("door");
    say(tr("Les portes s'ouvrent toutes seules... On entre !", "The doors open all by themselves... Let's go in!"));
  });
  at(7400, () => {
    const a = pct(G(880, 85)), b = pct(G(890, 0));
    me.classList.add("walking");
    anims.push(me.animate([{ left: `${a[0]}%`, top: `${a[1]}%`, opacity: 1 }, { left: `${b[0]}%`, top: `${b[1]}%`, opacity: 0, transform: "translate(-50%,-100%) scale(.8)" }], { duration: 1000, fill: "forwards" }));
    cam.classList.add("dive");
    sfx("chime");
    muffle(false);
  });
  at(8300, () => box.classList.add("white"));
  at(8900, finish);
}
