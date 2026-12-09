// Immersive scenes. build(g,npc,round) -> HTML with [data-i] choices; reveal(box,i,j,p) animates the outcome.
import { shake } from "./fx.js";
import { sfx } from "../audio/sound.js";
import { tr } from "../i18n.js";
const K = "#1d1a1a";
const $$ = (b, s) => b.querySelector(s);
const wait = (ms, fn) => setTimeout(fn, ms);
const ME = "#f3c6a0";
const YOU = tr("TOI", "YOU");
const buttons = (g) => `<div class="opts">${g.rows.map((r, i) => `<button type="button" data-i="${i}">${r}</button>`).join("")}</div>`;

// Comic hands (pierre, feuille, ciseaux) with forearm, thick outline and shading.
const comic = (k, c) => {
  const f = `fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const arm = `<path d="M88 130L76 242H176L162 130Z" ${f}/><path d="M122 150L118 242H176L162 130Z" fill="rgba(0,0,0,.15)"/><path d="M80 214H172" stroke="${K}" stroke-width="5"/>`;
  const shapes = [
    `<rect x="78" y="58" width="90" height="82" rx="34" ${f}/><path d="M104 66v30M126 62v34M148 66v30" stroke="${K}" stroke-width="4" fill="none"/><path d="M80 96q-24-4-18 20q8 14 28 8" ${f}/>`,
    `${[0, 1, 2, 3].map((n) => `<rect x="${82 + n * 21}" y="${n === 1 || n === 2 ? 14 : 28}" width="18" height="88" rx="9" ${f}/>`).join("")}<rect x="80" y="86" width="86" height="60" rx="22" ${f}/><path d="M82 112q-30-6-34-34q10-10 22 6q8 14 18 14" ${f}/>`,
    `<rect x="96" y="10" width="20" height="100" rx="10" transform="rotate(-16 106 110)" ${f}/><rect x="134" y="10" width="20" height="100" rx="10" transform="rotate(16 144 110)" ${f}/><rect x="82" y="92" width="84" height="54" rx="22" ${f}/><path d="M104 120q8 12 18 0M130 120q8 12 18 0" stroke="${K}" stroke-width="4" fill="none"/>`,
  ];
  return `<svg viewBox="0 0 240 250">${arm}${shapes[k]}</svg>`;
};

// Glossy cartoon hands (Lina).
const GRAD = `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc3a0"/><stop offset="1" stop-color="#ee8664"/></linearGradient></defs></svg>`;
const fist = () => `<svg viewBox="0 0 120 140"><path d="M22 70Q18 40 42 36H90Q114 40 108 72L104 110Q100 130 80 132H46Q26 128 24 106Z" fill="url(#sk)"/><path d="M48 38v26M68 36v28M88 38v26" stroke="#d6674b" stroke-width="4" fill="none" opacity=".6"/><path d="M20 80Q2 70 14 56Q30 46 46 60Q42 80 28 86Z" fill="#ffb592"/><path d="M40 46Q60 40 84 46" stroke="#fff" stroke-width="5" opacity=".5" fill="none" stroke-linecap="round"/></svg>`;
const palm = () => `<svg viewBox="0 0 120 140"><rect x="26" y="62" width="74" height="66" rx="24" fill="url(#sk)"/>${[[28, 18, 72], [46, 6, 78], [64, 4, 80], [82, 16, 70]].map(([x, y, h]) => `<rect x="${x}" y="${y}" width="16" height="${h}" rx="8" fill="url(#sk)"/>`).join("")}<path d="M28 96Q6 90 8 70Q22 62 34 80Z" fill="#ffb592"/><circle cx="56" cy="96" r="8" fill="#ff9d1c"/><circle cx="72" cy="94" r="8" fill="#1fcf94"/><circle cx="64" cy="108" r="8" fill="#c0203a"/></svg>`;

const APPLE = `<svg viewBox="0 0 100 110"><path d="M50 30C34 18 8 28 8 58c0 26 18 46 34 46 4 0 6-2 8-2s4 2 8 2c16 0 34-20 34-46 0-30-26-40-42-28Z" fill="#ff1744" stroke="#5a1a14" stroke-width="5"/><path d="M26 44c-6 10-6 26 2 38" stroke="#ff8fa3" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50 30c0-12 2-18 8-22" stroke="#8b4a1f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M54 24c4-12 20-16 32-14-2 12-16 22-32 14Z" fill="#1fa12b" stroke="#0b4d12" stroke-width="4"/></svg>`;
const PACK = `<svg viewBox="0 0 80 100"><rect x="4" y="4" width="72" height="92" rx="6" fill="#e8a526" stroke="${K}" stroke-width="4"/><rect x="4" y="30" width="72" height="30" fill="#c0392b" stroke="${K}" stroke-width="3"/><text x="40" y="51" text-anchor="middle" font-size="13" font-weight="900" fill="#fff" font-family="sans-serif" textLength="62" lengthAdjust="spacingAndGlyphs">${tr("BISCUITS", "COOKIES")}</text>${[[22, 78], [40, 82], [58, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#b8793a" stroke="${K}" stroke-width="2.5"/>`).join("")}<path d="M4 4l8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8" stroke="${K}" stroke-width="3" fill="none"/></svg>`;
const STRAW = `<svg viewBox="0 0 120 90"><path d="M8 50v18q52 26 104 0V50Z" fill="#d9a04f" stroke="${K}" stroke-width="3"/><ellipse cx="60" cy="50" rx="52" ry="26" fill="#e7a63a" stroke="${K}" stroke-width="3"/>${[[26, 46], [42, 36], [60, 32], [78, 36], [94, 46], [34, 58], [52, 52], [70, 52], [88, 58]].map(([x, y]) => `<path d="M${x} ${y + 9}c-10-4-11-16 0-18c11 2 10 14 0 18Z" fill="#d11a2a" stroke="#6b0f18" stroke-width="2"/><circle cx="${x - 2}" cy="${y}" r="1.2" fill="#ffe08a"/>`).join("")}<path d="M54 38q6-14 18-8q-4 12-18 8ZM60 40q-12-6-8-16q10 2 8 16Z" fill="#3fae49" stroke="#1d6b25" stroke-width="2"/></svg>`;
const LEMON = `<svg viewBox="0 0 120 90"><path d="M8 50v18q52 26 104 0V50Z" fill="#d9a04f" stroke="${K}" stroke-width="3"/><ellipse cx="60" cy="50" rx="52" ry="26" fill="#ffe66b" stroke="${K}" stroke-width="3"/>${[[30, 50], [48, 42], [70, 42], [88, 50], [60, 54]].map(([x, y]) => `<path d="M${x - 9} ${y + 8}q2-18 9-22q8 4 9 22q-9 5-18 0Z" fill="#fff" stroke="#c9c9c9" stroke-width="2"/><path d="M${x - 4} ${y + 6}q4-8 8 0" stroke="#e0e0e0" stroke-width="2" fill="none"/>`).join("")}<circle cx="66" cy="24" r="17" fill="#ffd23f" stroke="#e08a00" stroke-width="4"/><path d="M66 24L52 18M66 24l14-6M66 24v18M66 24L54 34M66 24l12 10" stroke="#fff" stroke-width="2"/></svg>`;
const CAR = `<svg viewBox="0 0 220 110"><path d="M10 78Q10 60 30 56L58 54Q70 30 100 28H150Q172 32 184 54L206 60Q214 66 214 80Z" fill="#e63946" stroke="${K}" stroke-width="4"/><path d="M72 54Q80 38 100 36H124V54Z" fill="#bfe6ff" stroke="${K}" stroke-width="3"/><path d="M130 36H150Q164 40 172 54H130Z" fill="#bfe6ff" stroke="${K}" stroke-width="3"/><circle cx="58" cy="82" r="18" fill="#2b2b33" stroke="${K}" stroke-width="3"/><circle cx="58" cy="82" r="8" fill="#cfd3d8"/><circle cx="168" cy="82" r="18" fill="#2b2b33" stroke="${K}" stroke-width="3"/><circle cx="168" cy="82" r="8" fill="#cfd3d8"/><rect x="204" y="62" width="10" height="9" fill="#ffe14d" stroke="${K}" stroke-width="2"/><rect x="10" y="62" width="8" height="9" fill="#ff7b7b" stroke="${K}" stroke-width="2"/></svg>`;
const CAM = `<svg viewBox="0 0 100 80"><rect x="42" y="0" width="14" height="16" fill="#666" stroke="${K}" stroke-width="3"/><g transform="rotate(20 50 34)"><rect x="8" y="18" width="70" height="32" rx="9" fill="#e8e8ee" stroke="${K}" stroke-width="4"/><circle cx="74" cy="34" r="13" fill="#222" stroke="${K}" stroke-width="4"/><circle cx="74" cy="34" r="5" fill="#3a8fe0"/></g></svg>`;
const THUMB = `<svg viewBox="0 0 200 220"><path d="M50 122Q40 98 66 94L140 92Q172 94 170 126L166 178Q160 206 130 208H80Q52 202 50 172Z" fill="#ffc9b0" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M72 96v40M102 94v44M132 94v44" stroke="${K}" stroke-width="5"/><path d="M50 150q60 24 118 0v20q-58 20-118 0Z" fill="${K}" opacity=".8"/><g class="thumb"><rect x="132" y="14" width="32" height="98" rx="16" fill="#ffc9b0" stroke="${K}" stroke-width="7" transform="rotate(10 148 110)"/></g><path d="M100 206L196 210V220H100Z" fill="${K}"/></svg>`;
const TRUCK = (c) => `<svg viewBox="0 0 160 92"><rect x="4" y="6" width="98" height="62" rx="4" fill="${c}" stroke="${K}" stroke-width="4"/><path d="M4 44H102" stroke="#fff" stroke-width="6" opacity=".7"/><path d="M102 24H134Q146 26 152 44L156 68H102Z" fill="${c}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M110 30H132Q140 32 144 46H110Z" fill="#bfe6ff" stroke="${K}" stroke-width="3"/>${[32, 130].map((x) => `<circle cx="${x}" cy="72" r="14" fill="#2b2b33" stroke="${K}" stroke-width="3"/><circle cx="${x}" cy="72" r="6" fill="#cfd3d8"/>`).join("")}<rect x="150" y="52" width="8" height="8" fill="#ffe14d" stroke="${K}" stroke-width="2"/></svg>`;
const BUST = `<svg viewBox="0 0 40 40"><circle cx="20" cy="14" r="8" fill="#7a5a10"/><path d="M5 38c2-14 28-14 30 0Z" fill="#7a5a10"/></svg>`;

export const STAGES = {
  rps: {
    delay: 2100,
    build: (g, npc) => `<div class="comic rps"><div class="burst"></div><div class="hh me" id="hm">${comic(0, ME)}</div><div class="hh him" id="hn">${comic(0, npc.look.skin)}</div><div class="say" id="say"></div></div><div class="opts">${
      g.rows.map((r, i) => `<button type="button" data-i="${i}"><span class="mini">${comic(i, ME)}</span>${r}</button>`).join("")}</div>`,
    reveal(box, i, j) {
      const hs = box.querySelectorAll(".hh"), say = $$(box, "#say");
      hs.forEach((h) => h.classList.add("go"));
      tr(["PIERRE...", "FEUILLE...", "CISEAUX !"], ["ROCK...", "PAPER...", "SCISSORS!"]).forEach((t, k) => wait(k * 450, () => { sfx("drum"); say.textContent = t; say.classList.remove("p"); void say.offsetWidth; say.classList.add("p"); }));
      wait(1400, () => {
        hs.forEach((h) => h.classList.remove("go"));
        $$(box, "#hm").innerHTML = comic(i, ME);
        $$(box, "#hn").innerHTML = comic(j, box.dataset.skin);
        say.textContent = "POW !";
        sfx("pow");
        $$(box, ".burst").classList.add("boom");
        shake(2);
      });
    },
  },
  hands: {
    delay: 2400,
    build: (g) => `${GRAD}<div class="comic cand">${[0, 1].map((c) => `<div class="colm"><div class="her" data-c="${c}">${fist()}</div><button type="button" class="mine" data-i="${c}"><span class="f">${fist()}</span><i class="candy"></i><b>${g.rows[c]}</b></button></div>`).join("")}</div><p class="tip">${tr("Touche la main où tu veux cacher le bonbon.", "Tap the hand you want to hide the sweet in.")}</p>`,
    reveal(box, i, j) {
      const mine = $$(box, `.mine[data-i="${i}"]`), her = box.querySelectorAll(".her"), hj = $$(box, `.her[data-c="${j}"]`);
      mine.classList.add("drop");
      sfx("candy");
      wait(600, () => {
        sfx("shuffle"); box.querySelectorAll(".mine").forEach((m) => m.classList.add("jig")); her.forEach((h) => h.classList.add("wig")); });
      wait(1400, () => { her.forEach((h) => h.classList.remove("wig")); hj.classList.add("pick"); sfx("pop"); });
      wait(1900, () => {
        box.querySelectorAll(".mine").forEach((m) => m.classList.remove("jig"));
        $$(mine, ".f").innerHTML = palm();
        mine.classList.add("open");
        if (i === j) { hj.classList.add("grab"); sfx("grab"); shake(2); } else sfx("tada");
      });
    },
  },
  apples: {
    delay: 2200,
    build: (g) => `<div class="comic orchard"><div class="bsk" id="bm"><b>${YOU}</b></div><div class="table">${Array.from({ length: 10 }, () => `<i class="ap">${APPLE}</i>`).join("")}</div><div class="bsk" id="bh"><b>${tr("TA VOISINE", "NEIGHBOUR")}</b></div></div><div class="opts col">${g.rows.map((r, i) => `<button type="button" data-i="${i}">${r}</button>`).join("")}</div>`,
    reveal(box, i, j, p) {
      const to = (el, r, k) => {
        const a = el.getBoundingClientRect(), dx = ((k % 3) - 1) * a.width * 0.45, dy = -Math.floor(k / 3) * a.height * 0.35;
        return `translate(${r.left + r.width / 2 - a.left - a.width / 2 + dx}px,${r.top + r.height * 0.62 - a.top - a.height / 2 + dy}px) scale(.7)`;
      };
      const bm = $$(box, "#bm").getBoundingClientRect(), bh = $$(box, "#bh").getBoundingClientRect();
      box.querySelectorAll(".ap").forEach((a, n) => wait(150 * n, () => {
        sfx(n < p[0] + p[1] ? "plop" : "rot");
        if (n < p[0]) a.style.transform = to(a, bm, n);
        else if (n < p[0] + p[1]) a.style.transform = to(a, bh, n - p[0]);
        else a.classList.add("rot");
      }));
      if (i === 3) wait(1500, () => shake(2));
    },
  },
  aisles: {
    delay: 2200,
    build: (g) => `<div class="comic map"><div class="start">${YOU}</div>${g.rows.map((r, i) => `<button type="button" class="lane" data-i="${i}"><span class="top">${r.replace(/^Allée | aisle$/, "")}</span><span class="gift">?</span><span class="path"></span></button>`).join("")}<div class="walker"></div><div class="cartk">${tr("CHARIOT", "TROLLEY")}</div></div><p class="tip">${tr("Touche le chemin que tu veux prendre. Karim pose son chariot dans une allée.", "Tap the path you want to take. Karim parks his trolley in one aisle.")}</p>`,
    reveal(box, i, j, p) {
      const ln = box.querySelectorAll(".lane"), w = $$(box, ".walker"), c = $$(box, ".cartk");
      const mid = (l) => `${l.offsetLeft + l.offsetWidth / 2}px`;
      w.style.left = mid(ln[i]); c.style.left = mid(ln[j]);
      wait(100, () => w.classList.add("go"));
      [100, 400, 700, 1000, 1300].forEach((t) => wait(t, () => sfx("step")));
      wait(700, () => { c.classList.add("drop"); sfx("cart"); });
      wait(1500, () => { ln[i].classList.add("hit"); $$(ln[i], ".gift").textContent = `+${p[0]}`; sfx("pop"); shake(i === j ? 2 : 1); });
    },
  },
  shelf: {
    delay: 2500,
    build: (g, npc) => `<div class="comic shelfs"><div class="board"></div><div class="pack">${PACK}</div><div class="hnd L">${comic(1, ME)}</div><div class="hnd R">${comic(1, npc.look.skin)}</div></div>${buttons(g)}`,
    reveal(box, i, j) {
      const s = $$(box, ".shelfs"), L = $$(box, ".hnd.L"), R = $$(box, ".hnd.R");
      wait(300, () => { s.classList.add("lean"); sfx("whoosh"); });
      wait(1000, () => {
        if (i === 0 || j === 0) sfx("grab");
        if (i === 0) { L.classList.add("dash"); L.innerHTML = comic(0, ME); }
        if (j === 0) { R.classList.add("dash"); R.innerHTML = comic(0, box.dataset.skin); }
      });
      wait(1600, () => {
        if (i === 0 && j === 0) { s.classList.add("torn"); s.insertAdjacentHTML("beforeend", `<div class="stamp no">${tr("RIIIP !", "RRRIP!")}</div>`); sfx("rip"); shake(3); }
        else if (i === 0) { s.classList.add("takeme"); sfx("whoosh"); }
        else if (j === 0) { s.classList.add("takehim"); sfx("whoosh"); }
        else { s.insertAdjacentHTML("beforeend", `<div class="stamp yes">${tr("PERSONNE...", "NOBODY...")}</div>`); sfx("stamp"); }
      });
    },
  },
  pastry: {
    delay: 2400,
    build: (g) => `<div class="comic pastry"><div class="who me"><b>${YOU}</b><small>${tr("tu adores la fraise", "you love strawberry")}</small></div><div class="who him"><b>HUGO</b><small>${tr("il adore le citron", "he loves lemon")}</small></div><div class="plate L"></div><div class="plate R"></div><div class="mid"></div></div><div class="opts">${[STRAW, LEMON].map((t, i) => `<button type="button" data-i="${i}"><span class="tart">${t}</span>${g.rows[i]}</button>`).join("")}</div>`,
    reveal(box, i, j) {
      const s = $$(box, ".pastry");
      $$(s, ".plate.L").innerHTML = i ? LEMON : STRAW;
      $$(s, ".plate.R").innerHTML = j ? LEMON : STRAW;
      wait(100, () => { s.classList.add("serve"); sfx("whoosh"); });
      wait(1300, () => {
        s.classList.add(i === j ? "same" : "apart");
        sfx("clink");
        if (i === j) wait(250, () => sfx("yum"));
        $$(s, ".mid").textContent = i === j ? tr("ON MANGE ENSEMBLE !", "WE EAT TOGETHER!") : tr("CHACUN SON COIN...", "EACH ALONE...");
        shake(i === j ? 1 : 2);
      });
    },
  },
  guard: {
    delay: 2400,
    build: () => `<div class="comic lot"><i class="ln a"></i><i class="ln b"></i><i class="ln c"></i><div class="cargo">${CAR}</div><div class="cam">${CAM}<span class="rec">REC</span></div><div class="cone"></div><div class="monitor"><div class="screen">${CAR}</div><small>${tr("ÉCRAN DE M. ROCHE", "MR ROCHE'S SCREEN")}</small></div></div><div class="opts col"><button type="button" data-i="0">${tr("Avouer&nbsp;: «&nbsp;C'est ma voiture, pardon&nbsp;!&nbsp;»", "Own up: “It's my car, sorry!”")}</button><button type="button" data-i="1">${tr("Mentir&nbsp;: «&nbsp;Ce n'est pas ma voiture&nbsp;!&nbsp;»", "Lie: “It's not my car!”")}</button></div>`,
    reveal(box, i, j) {
      const s = $$(box, ".lot");
      wait(400, () => { s.classList.add(j === 0 ? "watch" : "blind"); sfx(j === 0 ? "beep" : "hum"); if (j === 0) wait(250, () => sfx("zoom")); });
      wait(1400, () => {
        const lied = i === 1 && j === 0;
        s.insertAdjacentHTML("beforeend", `<div class="stamp ${lied || i === 0 ? "no" : "yes"}">${lied ? tr("MENSONGE DÉCOUVERT !", "LIE FOUND OUT!") : i === 0 ? tr("AMENDE", "FINE") : tr("AFFAIRE CLASSÉE", "CASE CLOSED")}</div>`);
        sfx("stamp");
        shake(lied ? 3 : 1);
      });
    },
  },
  dock: {
    delay: 2200,
    build: () => `<div class="comic dock"><div class="bay"><b>${tr("QUAI", "BAY")}</b></div><i class="lane-mark"></i><div class="trk me"><b>${YOU}</b>${TRUCK("#2f6fe0")}</div><div class="trk him"><b>YANIS</b>${TRUCK("#ff8c1a")}</div></div><div class="opts"><button type="button" data-i="0">${tr("Attendre mon tour", "Wait my turn")}</button><button type="button" data-i="1">${tr("Passer devant", "Cut in front")}</button></div>`,
    reveal(box, i, j) {
      const s = $$(box, ".dock");
      const [cls, txt, ok] = i === 1 && j === 1 ? ["jam", tr("BOUCHON !", "TRAFFIC JAM!"), false] : i === 1 ? ["inme", tr("TU PASSES DEVANT !", "YOU GO FIRST!"), true] : j === 1 ? ["inhim", tr("YANIS PASSE DEVANT !", "YANIS GOES FIRST!"), false] : ["inme", tr("CHACUN SON TOUR !", "TAKING TURNS!"), true];
      wait(300, () => { s.classList.add(cls); sfx("engine"); });
      if (i === 1 || j === 1) wait(600, () => sfx("honk"));
      if (cls === "jam") wait(1100, () => sfx("crash"));
      wait(1300, () => {
        s.insertAdjacentHTML("beforeend", `<div class="stamp ${ok ? "yes" : "no"}">${txt}</div>`);
        sfx("stamp");
        shake(cls === "jam" ? 3 : 1);
      });
    },
  },
  coin: {
    delay: 2400,
    build: () => `<div class="comic flip"><div class="thumbhand">${THUMB}</div><div class="coinbox"><div class="coin"><div class="fc pile"><b>1</b><small>${tr("PILE", "TAILS")}</small></div><div class="fc face">${BUST}<small>${tr("FACE", "HEADS")}</small></div></div></div></div><div class="opts"><button type="button" data-i="0">${tr("PILE", "TAILS")}</button><button type="button" data-i="1">${tr("FACE", "HEADS")}</button></div>`,
    reveal(box, i, j) {
      const s = $$(box, ".flip");
      s.classList.add("toss", `land${j}`);
      sfx("flick");
      wait(80, () => sfx("spin"));
      wait(1750, () => { sfx("ting"); shake(2); s.insertAdjacentHTML("beforeend", `<div class="stamp ${i === j ? "yes" : "no"}">${i === j ? tr("GAGNÉ !", "YOU WIN!") : tr("PERDU !", "YOU LOSE!")}</div>`); });
    },
  },
};
