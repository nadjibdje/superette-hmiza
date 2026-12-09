import { NPCS } from "./npc/npcData.js";

export const state = {
  playerScore: 0,
  npcs: Object.fromEntries(NPCS.map((n) => [n.id, { score: 0, played: false, memory: [] }])),
};
export const doneCount = () => NPCS.filter((n) => state.npcs[n.id].played).length;
