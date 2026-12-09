import { DIALOGUES } from "./dialogueData.js";
import { setMood } from "../ui/mood.js";
import { playGame } from "../ui/miniGameUI.js";
import { state } from "../gameState.js";
import { sfx } from "../audio/sound.js";
import { tr } from "../i18n.js";

const $ = (s) => document.querySelector(s);
let typer = null;
let thinker = null;

export function stopDialogue() {
  clearInterval(typer);
  clearTimeout(thinker);
}

// Flow: hello bubbles -> questions the child may ask (each answered, then back to the menu) -> game -> goodbye line.
export function startDialogue(npc, onEnd) {
  const d = DIALOGUES[npc.id];
  const played = state.npcs[npc.id].played;
  const asked = new Set();

  const menu = (opts) => {
    const el = $("#choices");
    el.innerHTML = "";
    opts.forEach(([t, fn, cls]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = t;
      if (cls) b.className = cls;
      b.onclick = () => { sfx("click"); fn(); };
      el.append(b);
    });
    el.firstChild?.focus();
  };
  // Types one bubble, reads it aloud, then shows opts.
  const bubble = (text, opts) => {
    stopDialogue();
    $("#choices").innerHTML = "";
    const out = $("#speech-text");
    let i = 0;
    out.textContent = "";
    setMood(npc.id, "talk");
    typer = setInterval(() => {
      out.textContent = text.slice(0, ++i);
      if (i % 3 === 0) sfx("blip");
      if (i >= text.length) {
        clearInterval(typer);
        setMood(npc.id, "idle");
        menu(opts);
      }
    }, 24);
  };
  // Several bubbles in a row, with a "Suivant" button between them.
  const lines = (list, then) => {
    const [first, ...rest] = list;
    if (!rest.length) return bubble(first, then());
    bubble(first, [[tr("Suivant ›", "Next ›"), () => lines(rest, then), "next-line"]]);
  };
  const questions = () => [
    ...d.ask.filter(([q]) => !asked.has(q)).map(([q, answer]) => [q, () => { asked.add(q); lines(answer, questions); }]),
    [tr("On joue ! ▶", "Let's play! ▶"), ready, "go"],
    [tr("Pas maintenant", "Not now"), onEnd, "later"],
  ];
  const ready = () => bubble(d.go, [[tr("C'est parti ! ▶", "Here we go! ▶"), play, "go"]]);
  const play = () => {
    stopDialogue();
    $("#speech").hidden = true;
    setMood(npc.id, "idle");
    playGame(npc, (total, hist) => {
      $("#speech").hidden = false;
      const [me, them] = total;
      setMood(npc.id, me >= them ? "happy" : "idle");
      bubble(d.end(me, them, hist), [[tr("Au revoir ! 👋", "Goodbye! 👋"), onEnd, "go"]]);
    });
  };

  $("#speech").hidden = false;
  $("#speech").style.setProperty("--c", npc.color);
  $("#speech-name").textContent = `${npc.name}, ${npc.role.toLowerCase()}`;
  $("#speech-text").textContent = "";
  $("#choices").innerHTML = "";
  setMood(npc.id, "think");
  thinker = setTimeout(() => {
    if (played) bubble(d.again, [[tr("On rejoue ! ▶", "Play again! ▶"), play, "go"], [tr("Plus tard", "Later"), onEnd, "later"]]);
    else lines(d.hello, questions);
  }, 650);
}
