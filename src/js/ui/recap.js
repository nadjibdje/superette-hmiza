// End of the visit: a picture book for a 6-year-old. No maths, no big words: how to think before choosing,
// and what to do in real life. One page at a time, with ◀ ▶ buttons.
import { getNpc, PLAYER } from "../npc/npcData.js";
import { buildCharacterSvg } from "./characterSvg.js";
import { sfx } from "../audio/sound.js";
import { LANG, tr } from "../i18n.js";

const faces = (ids) => `<div class="rfaces">${ids.map((id) => {
  const look = id === "me" ? PLAYER : getNpc(id).look;
  return `<div class="npc" data-mood="happy">${buildCharacterSvg(look)}</div>`;
}).join("")}</div>`;

// Each lesson: who taught it, what happened in the shop, a real-life situation, and what to do.
const LESSONS_FR = [
  { who: ["noe", "lina", "sonia"], title: "Quand quelqu'un essaie de te deviner",
    shop: "Noé et Lina regardaient ce que tu faisais pour deviner ta prochaine main.",
    life: "À cache-cache, si tu te caches toujours derrière le canapé, tout le monde te trouve tout de suite !",
    todo: "Change de cachette. Ne fais pas toujours la même chose, comme ça personne ne peut deviner." },
  { who: ["odile"], title: "Quand il faut partager",
    shop: "Avec Mme Odile, quand on se disputait, des pommes tombaient par terre. Tout le monde en avait moins.",
    life: "Si deux enfants tirent sur le même jouet, il peut se casser. Ou papa et maman le rangent !",
    todo: "Propose de partager, ou de jouer chacun son tour. Comme ça, personne ne perd rien." },
  { who: ["yanis", "marc"], title: "Quand on veut la même chose en même temps",
    shop: "Le paquet de biscuits se déchirait quand vous tiriez tous les deux. Les camions se bloquaient quand vous passiez tous les deux.",
    life: "Si tout le monde pousse pour monter sur le toboggan, personne ne glisse, et quelqu'un peut tomber.",
    todo: "Attends ton tour, ou laisse passer ton copain. La fois d'après, ce sera toi le premier." },
  { who: ["hugo"], title: "Quand c'est mieux d'être ensemble",
    shop: "Avec Hugo, manger la même tarte ensemble, c'était mieux que manger chacun tout seul.",
    life: "Ton copain veut jouer au ballon et toi aux voitures. Jouer ensemble, c'est plus drôle que jouer seul dans son coin.",
    todo: "Mettez-vous d'accord sur un jeu. Aujourd'hui son jeu, demain le tien." },
  { who: ["karim"], title: "Quand tu ne sais pas ce qui va se passer",
    shop: "Avec Karim, une allée donnait toujours un cadeau, même avec son chariot. C'était le chemin sûr.",
    life: "Tu ne sais pas s'il va pleuvoir ? Si tu prends ton manteau, tu n'auras pas froid, quoi qu'il arrive.",
    todo: "Choisis ce qui ne sera jamais très mauvais. Le choix prudent, c'est souvent le plus malin." },
  { who: ["roche"], title: "Quand on a fait une bêtise",
    shop: "M. Roche regardait la caméra de temps en temps. Un mensonge découvert, ça coûtait beaucoup de points.",
    life: "Tu as cassé un verre. Si tu le dis, on t'aide à ramasser. Si tu mens et qu'on le découvre, c'est bien pire, et on ne te croit plus.",
    todo: "Dis la vérité, même quand c'est difficile. Les gens te feront confiance." },
];
const RULES_FR = [
  "Je ne fais pas toujours pareil quand on essaie de me deviner.",
  "Je partage pour que personne ne perde rien.",
  "J'attends mon tour : c'est mieux pour tout le monde.",
  "Ensemble, c'est souvent mieux que tout seul.",
  "Quand je ne sais pas, je choisis le chemin sûr.",
  "Je dis la vérité, même quand c'est difficile.",
];

const LESSONS_EN = [
  { who: ["noe", "lina", "sonia"], title: "When someone tries to guess what you'll do",
    shop: "Noé and Lina watched what you did to guess your next hand.",
    life: "At hide-and-seek, if you always hide behind the sofa, everyone finds you straight away!",
    todo: "Change your hiding place. Don't always do the same thing, so nobody can guess." },
  { who: ["odile"], title: "When you need to share",
    shop: "With Mrs Odile, when you argued, apples fell on the floor. Everyone had less.",
    life: "If two children pull on the same toy, it can break. Or Mum and Dad put it away!",
    todo: "Offer to share, or to take turns. That way, nobody loses anything." },
  { who: ["yanis", "marc"], title: "When you both want the same thing at the same time",
    shop: "The packet of cookies tore when you both pulled. The trucks got stuck when you both went first.",
    life: "If everyone pushes to get on the slide, nobody slides, and someone might fall.",
    todo: "Wait your turn, or let your friend go first. Next time, you'll be first." },
  { who: ["hugo"], title: "When it's better to be together",
    shop: "With Hugo, eating the same tart together was better than each eating alone.",
    life: "Your friend wants to play ball and you want to play cars. Playing together is more fun than playing alone in your corner.",
    todo: "Agree on one game. Today their game, tomorrow yours." },
  { who: ["karim"], title: "When you don't know what will happen",
    shop: "With Karim, one aisle always gave a present, even with his trolley. It was the safe path.",
    life: "You don't know if it will rain? If you take your coat, you won't be cold, whatever happens.",
    todo: "Pick what will never be really bad. The careful choice is often the smartest." },
  { who: ["roche"], title: "When you've done something wrong",
    shop: "Mr Roche checked the camera from time to time. A lie that got found out cost lots of points.",
    life: "You broke a glass. If you say so, someone helps you clean up. If you lie and it's found out, it's much worse, and people stop believing you.",
    todo: "Tell the truth, even when it's hard. People will trust you." },
];
const RULES_EN = [
  "I don't always do the same thing when someone tries to guess me.",
  "I share so that nobody loses anything.",
  "I wait my turn: it's better for everyone.",
  "Together is often better than alone.",
  "When I don't know, I pick the safe path.",
  "I tell the truth, even when it's hard.",
];
const LESSONS = LANG === "en" ? LESSONS_EN : LESSONS_FR;
const RULES = LANG === "en" ? RULES_EN : RULES_FR;

export function showRecap(score) {
  const f = document.querySelector("#final");
  const pages = [
    { html: `<h2>${tr("Bravo, tu as réussi !", "Well done, you did it!")}</h2>${faces(["me"])}
<div class="rcard"><h3>🧺 ${tr("Le panier gratuit est à toi !", "The free basket is yours!")}</h3><p>${tr(`Tu as fait tout le tour du magasin et tu as ${score} points.`, `You went all around the shop and you have ${score} points.`)}</p><p>${tr("Tu as joué avec plein de gens. Maintenant, regardons ensemble ce que tu as appris, pour la vraie vie.", "You played with lots of people. Now let's look together at what you learned, for real life.")}</p></div>` },
    { html: `<h2>${tr("Les 3 questions magiques", "The 3 magic questions")}</h2><p>${tr("Avant de choisir, quand tu joues ou décides avec quelqu'un, pose-toi ces questions :", "Before you choose, when you play or decide with someone, ask yourself these questions:")}</p>
<div class="rq"><div class="rcard"><b>1</b><h3>${tr("Qu'est-ce que l'autre veut ?", "What does the other person want?")}</h3><p>${tr("Mets-toi à sa place.", "Put yourself in their shoes.")}</p></div>
<div class="rcard"><b>2</b><h3>${tr("Et si on fait pareil ?", "What if we both do the same?")}</h3><p>${tr("Imagine ce qui se passe si vous faites tous les deux la même chose.", "Imagine what happens if you both do the same thing.")}</p></div>
<div class="rcard"><b>3</b><h3>${tr("Tout le monde est content ?", "Is everyone happy?")}</h3><p>${tr("Cherche le choix où personne ne perd.", "Look for the choice where nobody loses.")}</p></div></div>` },
    ...LESSONS.map((l) => ({
      html: `<h2>${l.title}</h2>${faces(l.who)}<div class="rcard">
<p><span class="tag shop">${tr("Dans le magasin", "In the shop")}</span>${l.shop}</p>
<p><span class="tag life">${tr("Dans la vraie vie", "In real life")}</span>${l.life}</p>
<p><span class="tag do">${tr("Ce que tu fais", "What you do")}</span><b>${l.todo}</b></p></div>`,
    })),
    { html: `<h2>${tr("Ce que je retiens", "What I remember")}</h2><ul class="rules rcard">${RULES.map((r) => `<li>⭐ ${r}</li>`).join("")}</ul>
<p>${tr("Et surtout : avant de choisir, je pense aussi à l'autre !", "And above all: before I choose, I think about the other person too!")}</p>` },
  ];
  let k = 0;
  const render = () => {
    const last = k === pages.length - 1;
    f.innerHTML = `<div class="rpage">${pages[k].html}</div>
<div class="rnav"><button type="button" class="prev" ${k ? "" : "disabled"}>◀ ${tr("Avant", "Back")}</button><div class="rdots">${pages.map((_, i) => `<i class="${i === k ? "on" : ""}"></i>`).join("")}</div>
${last ? `<button type="button" class="again">${tr("Refaire une visite", "Visit again")}</button>` : `<button type="button" class="next">${tr("Suivant", "Next")} ▶</button>`}</div>`;
    f.querySelector(".prev").onclick = () => { k--; sfx("page"); render(); };
    const nx = f.querySelector(".next");
    if (nx) nx.onclick = () => { k++; sfx("page"); render(); };
    else f.querySelector(".again").onclick = () => location.reload();
    (nx || f.querySelector(".again")).focus();
  };
  f.classList.add("recap");
  f.hidden = false;
  sfx("fanfare");
  render();
}
