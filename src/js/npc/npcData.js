import { LANG } from "../i18n.js";

// x = position in the store (cqw, store is 650 wide). s = size. look: age c/a/s, build s/m/l, face r/o/q.
const look = (o) => ({ build: "m", age: "a", face: "o", ex: "", accent: "#fff", ...o });
const NPCS_ALL = [
  { id: "noe", name: "Noé", role: "Le petit garçon", concept: "La somme nulle", color: "#6fcf8f", x: 90, s: 0.66, delay: "-0.4s", look: look({ age: "c", build: "s", face: "r", skin: "#f0c9a0", hair: "crop", hc: "#4a2e1c", top: "#e8534a", pat: ["stripes", "#fff"], bottom: "#3b6e9c", accent: "#ffd23f" }) },
  { id: "lina", name: "Lina", role: "La fillette", concept: "La stratégie pure", color: "#f5a3c7", x: 145, s: 0.62, delay: "-1.1s", look: look({ age: "c", build: "s", face: "r", skin: "#8d5a3c", hair: "bob", hc: "#1f1410", top: "#a46ad8", bottom: "#a46ad8", skirt: "#7b4fc0", accent: "#ff8fb8", ex: "hoop" }) },
  { id: "odile", name: "Mme Odile", role: "Ta voisine", concept: "L'optimum de Pareto", color: "#c9ccd2", x: 205, s: 0.92, delay: "-1.8s", look: look({ age: "s", build: "m", face: "o", skin: "#e8bda0", hair: "bun", hc: "#c9ccd2", top: "#7fbf7a", bottom: "#6b4f9a", skirt: "#8a5ca8", ex: "glasses,hoop,collar" }) },
  { id: "karim", name: "Karim", role: "L'employé de rayon", concept: "Le point selle", color: "#e8645c", x: 265, s: 1, delay: "-0.9s", look: look({ build: "l", face: "q", skin: "#c68642", hair: "short", hc: "#1a1210", hat: ["cap", "#d8342c", "#9a1f1a"], top: "#d8342c", apron: "#8a1f1a", bottom: "#2d3a4f", accent: "#ffd23f", ex: "stubble,badge" }) },
  { id: "marc", name: "Marc", role: "Un autre client", concept: "L'équilibre de Nash", color: "#8ec5ff", x: 325, s: 1, delay: "-2.1s", look: look({ build: "m", face: "o", skin: "#e0ac69", hair: "short", hc: "#4a3320", top: "#5a7a8a", pat: ["checker", "#3b5566"], bottom: "#35405a", ex: "glasses,stubble" }) },
  { id: "hugo", name: "Hugo", role: "Le pâtissier", concept: "La dominance de Pareto", color: "#f4d9a0", x: 385, s: 1, delay: "-0.6s", look: look({ build: "l", face: "r", skin: "#f0c9a0", hair: "short", hc: "#6a3b1f", hat: ["toque", "#fff"], top: "#4f7fb8", apron: "#fff", bottom: "#3a3a4a", ex: "mustache" }) },
  { id: "yanis", name: "Yanis", role: "Le livreur", concept: "Le dilemme du prisonnier et la stratégie dominante", color: "#ffb347", x: 450, s: 1, delay: "-1.5s", look: look({ build: "s", face: "o", skin: "#8d5a3c", hair: "short", hc: "#1a1210", hat: ["cap", "#e07a1f", "#b85c10"], top: "#ffd23f", pat: ["stripes", "#cfd3d8"], bottom: "#2f3b4a", accent: "#cfd3d8", ex: "hoop,stubble" }) },
  { id: "roche", name: "M. Roche", role: "L'agent de sécurité", concept: "L'équilibre en stratégie mixte", color: "#7a8fb8", x: 520, s: 1.04, delay: "-2.4s", look: look({ build: "l", face: "q", skin: "#e0ac69", hair: "short", hc: "#2a2a2a", hat: ["cap", "#1f2a4a", "#14203a"], top: "#2e3f66", bottom: "#232c45", accent: "#ffd23f", ex: "mustache,badge" }) },
  { id: "sonia", name: "Sonia", role: "La caissière", concept: "Le hasard : la stratégie mixte", color: "#6fcf8f", x: 590, s: 0.98, delay: "-0.2s", look: look({ build: "m", face: "o", skin: "#f6d3b3", hair: "bob", hc: "#c8542b", top: "#2e8b57", bottom: "#2d3a4f", ex: "hoop,badge" }) },
];
// English names, roles and ideas. Noé, Lina, Karim... keep their names.
const EN = {
  noe: ["Noé", "The little boy", "The zero-sum game"],
  lina: ["Lina", "The little girl", "The pure strategy"],
  odile: ["Mrs Odile", "Your neighbour", "The Pareto optimum"],
  karim: ["Karim", "The shelf stacker", "The saddle point"],
  marc: ["Marc", "Another shopper", "The Nash equilibrium"],
  hugo: ["Hugo", "The baker", "Pareto dominance"],
  yanis: ["Yanis", "The delivery driver", "The prisoner's dilemma and the dominant strategy"],
  roche: ["Mr Roche", "The security guard", "The mixed-strategy equilibrium"],
  sonia: ["Sonia", "The cashier", "Chance: the mixed strategy"],
};
export const NPCS = LANG === "en"
  ? NPCS_ALL.map((n) => ({ ...n, name: EN[n.id][0], role: EN[n.id][1], concept: EN[n.id][2] }))
  : NPCS_ALL;
export const PLAYER = { skin: "#f0c9a0", hair: "short", hc: "#3a2a1a", top: "#2f6fe0", bottom: "#2b2f4a", accent: "#ffe14d", build: "m", age: "a", face: "r", ex: "collar" };
export const getNpc = (id) => NPCS.find((n) => n.id === id);
