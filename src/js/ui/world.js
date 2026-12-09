import { NPCS, PLAYER } from "../npc/npcData.js";
import { buildCharacterSvg } from "./characterSvg.js";
import { startDialogue, stopDialogue } from "../dialogue/dialogueManager.js";
import { setMood } from "./mood.js";
import { state, doneCount } from "../gameState.js";
import { renderHud, setNext } from "./hud.js";
import { shake } from "./fx.js";
import { playIntro } from "./intro.js";
import { showRecap } from "./recap.js";
import { unlock, music, sfx, initSoundButtons } from "../audio/sound.js";
import { tr } from "../i18n.js";

const $ = (s) => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (l) => l[Math.floor(Math.random() * l.length)];
const W = 650;
const SPEED = 26; // store units per second
const ZONES = [
  { x: 62, w: 58, n: tr("JOUETS", "TOYS"), k: "box", c: ["#e4572e", "#29a19c", "#f3a712", "#4b88a2", "#d65db1"] },
  { x: 123, w: 58, n: tr("CONFISERIE", "SWEETS"), k: "round", c: ["#ff6f91", "#ffd166", "#06d6a0", "#9b5de5", "#f15bb5"] },
  { x: 184, w: 58, n: tr("FRUITS & LÉGUMES", "FRUIT & VEG"), k: "round", c: ["#e63946", "#f4a261", "#7cb518", "#ffd23f", "#8338ec"] },
  { x: 245, w: 58, n: tr("BOISSONS", "DRINKS"), k: "bottle", c: ["#d6332b", "#3f8f45", "#e8a526", "#2b7bb9"] },
  { x: 306, w: 58, n: tr("BISCUITS", "COOKIES"), k: "box", c: ["#c9803b", "#e8c27a", "#7a4a2a", "#e9d58b", "#d9534f"] },
  { x: 367, w: 58, n: tr("PÂTISSERIE", "BAKERY"), k: "bake" },
  { x: 428, w: 58, n: tr("LIVRAISONS", "DELIVERIES"), k: "dock" },
  { x: 489, w: 58, n: tr("SORTIE PARKING", "CAR PARK EXIT"), k: "exit" },
  { x: 550, w: 96, n: tr("CAISSES", "CHECKOUTS"), k: "tills" },
];

let px = 24, cam = 0, dir = 1, target = null;
let enabled = false, intro = false, busy = false;
const keys = new Set();

function zoneHtml(z) {
  const sign = `<div class="sign" style="left:${z.x + z.w / 2}cqw">${z.n}</div>`;
  if (z.k === "bake") return sign + `<div class="bk" style="left:${z.x + 3}cqw;width:${z.w - 6}cqw">${Array.from({ length: 7 }, (_, i) => `<i style="left:${6 + i * 12}%;transform:rotate(${(rand(-20, 20) | 0)}deg)"></i>`).join("")}</div>`;
  if (z.k === "dock") return sign + `<div class="dockdoor" style="left:${z.x + 6}cqw"></div><div class="pallet" style="left:${z.x + 36}cqw"></div>`;
  if (z.k === "exit") return sign + `<div class="exitdoor" style="left:${z.x + 4}cqw"><div class="car"></div></div>`;
  if (z.k === "tills") return sign + [0, 1, 2].map((i) => `<div class="till" style="left:${z.x + 4 + i * 30}cqw"><b>${i + 1}</b></div>`).join("");
  const rows = [0, 1, 2].map(() => `<div class="row">${Array.from({ length: z.k === "bottle" ? 16 : z.k === "round" ? 9 : 8 }, () =>
    `<b class="${z.k}" style="height:${rand(60, 100) | 0}%;background:${pick(z.c)}"></b>`).join("")}</div>`).join("");
  return sign + `<div class="zone" style="left:${z.x}cqw;width:${z.w}cqw">${rows}</div>`;
}

function actor(id, look, x, s, extra = "") {
  return `<div class="npc ${extra}" id="${id}" data-id="${id}" data-mood="idle" style="left:${x}cqw;--s:${s}">${buildCharacterSvg(look)}</div>`;
}

function buildWorld() {
  const lights = Array.from({ length: 14 }, (_, i) => `<div class="lt" style="left:${38 + i * 45}cqw"></div>`).join("");
  $("#world").innerHTML = `
<div class="wall"></div><div class="ceil"></div>${lights}<div class="floor"></div>
<div class="outside"></div><div class="tree"></div>
<div class="frame"><div class="dp l"></div><div class="dp r"></div></div>
<div class="baskets"></div><div class="plant" style="left:56cqw;top:50%"></div>
${ZONES.map(zoneHtml).join("")}
${NPCS.map((n) => actor(n.id, n.look, n.x, n.s, "todo")).join("")}
${actor("player", PLAYER, px, 1)}`;
  NPCS.forEach((n, i) => ($(`#${n.id}`).style.setProperty("--d", n.delay)));
}

function hint(text, ms = 4500) {
  setNext(0, text);
  setTimeout(() => setNext(px), ms);
}

function checkEncounter() {
  for (const n of NPCS) {
    const d = Math.abs(px - n.x);
    if (d > 22) n.cool = false;
    if (d < 12 && !n.cool && !state.npcs[n.id].played) { meet(n); return; }
  }
}

function meet(n) {
  busy = true;
  target = null;
  $("#player").classList.remove("walking");
  dir = Math.sign(n.x - px) || 1;
  setMood(n.id, "happy");
  sfx("meet");
  shake(1);
  setTimeout(() => {
    setMood(n.id, "idle");
    startDialogue(n, () => end(n));
  }, 700);
}

function end(n) {
  const played = state.npcs[n.id].played;
  stopDialogue();
  $("#speech").hidden = true;
  setMood(n.id, "idle");
  if (played) $(`#${n.id}`).classList.remove("todo");
  else n.cool = true;
  busy = false;
  renderHud();
  setNext(px);
  if (doneCount() === NPCS.length) finale();
}

function finale() {
  enabled = false;
  showRecap(state.playerScore);
}

let last = 0, stepT = 0;
function tick(t) {
  const dt = Math.min(0.05, (t - last) / 1000);
  last = t;
  let v = 0;
  if (!busy) {
    if (enabled) v = (keys.has("arrowright") || keys.has("d") ? 1 : 0) - (keys.has("arrowleft") || keys.has("q") || keys.has("a") ? 1 : 0);
    if (v) target = null;
    else if (target != null) {
      const d = target - px;
      if (Math.abs(d) < 0.8) target = null;
      else v = Math.sign(d);
    }
    if (v) {
      px = Math.max(4, Math.min(W - 8, px + v * SPEED * dt));
      dir = v;
      if ((stepT += dt) > 0.32) { stepT = 0; sfx("step"); }
    }
    if (intro && target == null) {
      intro = false;
      enabled = true;
      hint(tr("Bienvenue ! Marche avec ← → (ou touche le sol) et va parler aux gens.", "Welcome! Walk with ← → (or tap the floor) and go and talk to people."), 6000);
    }
  }
  const pl = $("#player");
  pl.style.left = `${px}cqw`;
  pl.style.setProperty("--f", dir);
  pl.classList.toggle("walking", !!v);
  cam += (Math.max(0, Math.min(W - 100, px - 42)) - cam) * Math.min(1, dt * 6);
  $("#world").style.transform = `translate3d(${-cam}cqw,0,0)`;
  if (enabled && !busy) {
    checkEncounter();
    setNext(px);
  }
  requestAnimationFrame(tick);
}

export function initWorld() {
  buildWorld();
  renderHud();
  $("#next").hidden = true;
  initSoundButtons();
  $("#enter").onclick = () => {
    unlock();
    music(true);
    sfx("click");
    $("#title").hidden = true;
    playIntro(() => {
      $("#world").classList.add("open");
      setTimeout(() => { target = 38; intro = true; }, 500);
    });
  };
  document.addEventListener("keydown", (e) => keys.add(e.key.toLowerCase()));
  document.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
  for (const [id, k] of [["#pl", "arrowleft"], ["#pr", "arrowright"]]) {
    const b = $(id);
    b.onpointerdown = () => keys.add(k);
    b.onpointerup = b.onpointerleave = () => keys.delete(k);
  }
  $("#game").addEventListener("pointerdown", (e) => {
    if (!enabled || busy || e.target.closest("#speech,#mini,#pad,#hud,#next,#title,#final")) return;
    const r = $("#game").getBoundingClientRect();
    target = ((e.clientX - r.left) / r.width) * 100 + cam;
  });
  requestAnimationFrame(tick);
}
