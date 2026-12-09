import { GAMES } from "../minigames/gamesData.js";
import { POLICY } from "../npc/npcStrategies.js";
import { STAGES } from "./stages.js";
import { shake } from "./fx.js";
import { state } from "../gameState.js";
import { setMood } from "./mood.js";
import { renderHud } from "./hud.js";
import { sfx } from "../audio/sound.js";
import { tr } from "../i18n.js";

const $ = (s) => document.querySelector(s);
const sign = (v) => (v > 0 ? `+${v}` : `${v}`);
// French: "0 point", "2 points". English: "0 points", "1 point".
const pts = (v) => `${sign(v)} point${tr(Math.abs(v) > 1, Math.abs(v) !== 1) ? "s" : ""}`;
const q = (t) => tr(`« ${t} »`, `"${t}"`);

export function playGame(npc, done) {
  const g = GAMES[npc.id];
  const stg = STAGES[g.stage];
  const box = $("#mini");
  const hist = [];
  const total = [0, 0];
  box.hidden = false;
  box.dataset.skin = npc.look.skin;

  const round = () => {
    const n = hist.length;
    box.innerHTML = `<h3>${npc.name}${g.rounds > 1 ? tr(` : manche ${n + 1} sur ${g.rounds}`, `: round ${n + 1} of ${g.rounds}`) : ""}</h3><p>${g.q}</p>${
      stg ? stg.build(g, npc, n) : `<div class="opts">${g.rows.map((r, i) => `<button type="button" data-i="${i}">${r}</button>`).join("")}</div>`
    }<div class="res" aria-live="polite"></div>`;
    box.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => choose(+b.dataset.i)));
    box.querySelector("[data-i]")?.focus();
  };

  const choose = (i) => {
    box.querySelectorAll("[data-i]").forEach((b) => (b.disabled = true));
    sfx("click");
    const j = POLICY[npc.id](hist, g);
    const p = g.pay[i][j];
    hist.push({ me: i, npc: j, p });
    total[0] += p[0];
    total[1] += p[1];
    setMood(npc.id, "think");
    box.querySelector(".res").textContent = tr(`${npc.name} réfléchit...`, `${npc.name} is thinking...`);
    stg?.reveal(box, i, j, p, g);
    setTimeout(() => {
      setMood(npc.id, p[1] >= p[0] ? "happy" : "sad");
      const last = hist.length >= g.rounds;
      const verdict = p[0] > p[1] ? tr("Bravo ! 🎉", "Well done! 🎉") : p[0] < p[1] ? tr("Oh non !", "Oh no!") : tr("Égalité.", "A tie.");
      box.querySelector(".res").innerHTML = tr(`${verdict} Tu as choisi ${q(g.rows[i])}. ${npc.name} : ${q(g.cols[j])}. Toi : ${pts(p[0])}. ${npc.name} : ${pts(p[1])}.`,
        `${verdict} You chose ${q(g.rows[i])}. ${npc.name}: ${q(g.cols[j])}. You: ${pts(p[0])}. ${npc.name}: ${pts(p[1])}.`);
      sfx(p[0] > p[1] ? "win" : p[0] < p[1] ? "lose" : "even");
      if (!stg) shake(p[0] < p[1] ? 2 : 1);
      const next = document.createElement("button");
      next.className = "next";
      next.type = "button";
      next.textContent = last ? tr("Voir ce qu'il faut retenir", "See what to remember") : tr("Manche suivante", "Next round");
      next.onclick = last ? finish : round;
      box.append(next);
      next.focus();
    }, stg?.delay || 900);
  };

  const finish = () => {
    const st = state.npcs[npc.id];
    const first = !st.played;
    if (first) {
      state.playerScore += total[0];
      st.score += total[1];
      st.played = true;
      renderHud();
    }
    st.memory.push(...hist);
    box.innerHTML = `<h3>${tr(`Ce que tu as appris avec ${npc.name}`, `What you learned with ${npc.name}`)}</h3>
<p>${tr(`Total : toi ${pts(total[0])}, ${npc.name} ${pts(total[1])}.`, `Total: you ${pts(total[0])}, ${npc.name} ${pts(total[1])}.`)} ${first ? "" : tr("(Partie pour s'entraîner : les points ne comptent pas.)", "(Practice game: the points don't count.)")}</p>
<p class="lesson">${g.lesson}</p>${g.extra ? `<p>${g.extra(hist)}</p>` : ""}${g.word ? `<p class="word">${tr(`Pour les grands, ça s'appelle : ${g.word}.`, `Grown-ups call this: ${g.word}.`)}</p>` : ""}`;
    sfx("tada");
    const back = document.createElement("button");
    back.className = "next";
    back.type = "button";
    back.textContent = tr("Continuer ma visite", "Continue my visit");
    back.onclick = () => {
      box.hidden = true;
      setMood(npc.id, "idle");
      done(total, hist);
    };
    box.append(back);
    back.focus();
  };

  round();
}
