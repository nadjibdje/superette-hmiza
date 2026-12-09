import { NPCS } from "../npc/npcData.js";
import { state } from "../gameState.js";
import { tr } from "../i18n.js";

const $ = (s) => document.querySelector(s);
let lastNext = "";

export function renderHud() {
  $("#hud").innerHTML = `<span class="pts">Points <b><i aria-hidden="true">★</i>${state.playerScore}</b></span><span class="dots" title="${tr("Personnes rencontrées", "People met")}">${
    NPCS.map((n) => `<i class="${state.npcs[n.id].played ? "on" : ""}"></i>`).join("")}</span>`;
}

// Tells the player where the next person is. Cheap: only touches the DOM when the text changes.
export function setNext(px, text) {
  if (text == null) {
    const n = NPCS.find((x) => !state.npcs[x.id].played);
    text = !n ? "" : n.x > px ? tr(`Prochain : ${n.name} ›`, `Next: ${n.name} ›`) : tr(`‹ Prochain : ${n.name}`, `‹ Next: ${n.name}`);
  }
  if (text !== lastNext) { $("#next").textContent = text; $("#next").hidden = !text; lastNext = text; }
}
