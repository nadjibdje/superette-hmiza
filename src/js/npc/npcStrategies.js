// Each policy: (history, game) -> column index. Deterministic and testable.
// history entries: { me: player's row, npc: NPC's column, p: [playerPayoff, npcPayoff] }
const lastMe = (h) => h[h.length - 1].me;
const mostUsed = (h) => { const n = [0, 0]; h.forEach((r) => n[r.me]++); return n[0] >= n[1] ? 0 : 1; };
export const POLICY = {
  noe: (h) => [0, 2, 1, 1, 0, 2][h.length % 6], // kid pattern: not random, not easy either
  lina: (h) => (h.length ? mostUsed(h) : 0), // guesses your favourite hand
  odile: () => 0,
  karim: () => 1, // blocks the middle aisle: his saddle-point column
  marc: (h) => (h.length ? (lastMe(h) === 0 ? 1 : 0) : 0), // takes it, but gives way if you grabbed last time
  hugo: (h) => (h.length === 1 ? lastMe(h) : 1), // loves lemon, but follows your choice in round 2
  yanis: (h) => (h.some((r) => r.me === 1) ? 1 : 0), // fair until you cut in once
  roche: (h) => (!h.length ? 1 : lastMe(h) === 1 || h.length === 2 ? 0 : 1), // checks after a lie, and sometimes anyway
  sonia: () => (Math.random() < 0.5 ? 0 : 1), // a fair coin
};
