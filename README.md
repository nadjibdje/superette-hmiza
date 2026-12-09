<p align="center">
  <img src="docs/images/banner.svg" alt="La Supérette de Hmiza" width="100%">
</p>

<p align="center">
  <b>A browser game that teaches six-year-olds how to <i>think before choosing</i> with others.</b><br>
  Nine shoppers, nine mini-games, nine ideas from game theory, with no maths on screen.
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/Vanilla_JS-ES_Modules-F7DF1E?logo=javascript&logoColor=black">
  <img alt="Web Audio" src="https://img.shields.io/badge/Web_Audio-synthesised_sound-8A2BE2">
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-brightgreen">
  <img alt="Languages" src="https://img.shields.io/badge/languages-français_|_English-0055A4">
</p>

---

## About

**La Supérette de Hmiza** is a small corner shop. The child walks along the aisles, meets the customers and the staff, and plays a short game with each one to win a free basket. Every encounter hides a game-theory idea, such as a zero-sum game, a Nash equilibrium or a mixed strategy. The idea is told as an everyday situation the child already knows: sharing apples, hiding a sweet, waiting your turn at the loading dock.

At the end, a **picture book** goes through what happened and turns each idea into advice for real life.

- 🎮 **No install, no build, no dependencies.** It is plain HTML, CSS and JavaScript modules.
- 🔊 **No audio files.** The background music and every sound effect are synthesised live with the Web Audio API.
- 🎨 **No image files.** Every character, aisle and scene is drawn in SVG and CSS.
- 📱 It plays with the **keyboard, mouse or touch**.
- 🌍 It plays in **French or English**. Pick the language on the title screen, or add `?lang=en` / `?lang=fr` to the URL. The choice is remembered.

### Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/images/title.png" alt="Title screen"><br><sub><b>Title screen</b></sub></td>
    <td width="50%"><img src="docs/images/street.png" alt="Street intro in front of the shop"><br><sub><b>Street intro</b>: the camera follows the player to the door</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/shop.png" alt="Inside the shop, talking to Noé"><br><sub><b>Inside the shop</b>: Noé says hello</sub></td>
    <td><img src="docs/images/minigame.png" alt="Mme Odile's apple-sharing mini-game"><br><sub><b>A mini-game</b>: share ten apples with Mme Odile</sub></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="docs/images/recap.png" alt="Picture-book recap" width="50%"><br><sub><b>The picture-book recap</b>: three magic questions to ask before choosing</sub></td>
  </tr>
</table>

## Quick start

Browsers block ES modules on `file://`, so the game needs a local web server:

```bash
git clone https://github.com/nadjibdje/superette-hmiza.git
cd superette-hmiza
python -m http.server 8000
```

Then open **http://localhost:8000**.

<details>
<summary>Other ways to serve it</summary>

```bash
npx serve .            # Node.js
php -S localhost:8000  # PHP
```

You can also use the **Live Server** extension in VS Code, or publish the repo with **GitHub Pages** (Settings → Pages → *Deploy from branch* → `main` / root). `index.html` is at the root, so it works with no setup.
</details>

### Controls

| Action | Keyboard | Mouse / touch |
|---|---|---|
| Walk | `←` `→` (or `Q` / `A` and `D`) | Tap the floor where you want to go, or use the ◀ ▶ pad |
| Talk / choose | — | Tap an answer |
| Music on/off | — | **♪ Musique** button |

## The nine encounters

| Character | Role | Mini-game | Idea taught |
|---|---|---|---|
| **Noé** | The little boy | Rock-paper-scissors | Zero-sum game |
| **Lina** | The little girl | Which hand hides the sweet? | Pure strategy |
| **Mme Odile** | Your neighbour | Share ten apples | Pareto optimum |
| **Karim** | Shelf stocker | Pick an aisle, dodge his trolley | Saddle point |
| **Marc** | Another customer | The last packet of biscuits | Nash equilibrium |
| **Hugo** | The baker | Choose the same tart | Pareto dominance |
| **Yanis** | Delivery driver | Wait your turn or cut in? | Prisoner's dilemma, dominant strategy |
| **M. Roche** | Security guard | Your badly parked car | Mixed-strategy equilibrium |
| **Sonia** | The cashier | Heads or tails | Chance: the mixed strategy |

Each character plays with their own **deterministic strategy** ([npcStrategies.js](src/js/npc/npcStrategies.js)). Lina guesses the hand you use most. Yanis plays fair until you cut in once. Sonia flips a fair coin. The child can find each pattern and learn to use it.

## How a visit flows

```mermaid
flowchart LR
    A[Title screen] --> B[Street intro<br/>camera follows the player]
    B --> C[Inside the shop<br/>walk the aisles]
    C --> D{Meet a character}
    D --> E[Dialogue<br/>the child asks questions]
    E --> F[Mini-game<br/>several rounds]
    F --> G[Lesson in kids' words]
    G --> C
    C -->|all 9 met| H[Picture-book recap<br/>real-life advice]
```

## Project structure

```
superette-hmiza/
├── index.html                  # Entry point (kept at root for GitHub Pages)
├── LICENSE                     # MIT
├── src/
│   ├── css/
│   │   ├── main.css            # Layout and base
│   │   ├── theme.css           # Colours and typography
│   │   ├── environment.css     # Shop, aisles, lighting
│   │   ├── characters.css      # SVG characters and moods
│   │   ├── dialogue.css        # Speech bubbles and choices
│   │   ├── minigames.css       # Mini-game scenes
│   │   ├── animations.css      # Keyframes
│   │   └── extras.css          # Intro, recap, HUD extras
│   └── js/
│       ├── main.js             # Bootstraps the world
│       ├── gameState.js        # Score and per-character memory
│       ├── i18n.js             # Language choice (fr/en) and the tr() helper
│       ├── audio/
│       │   └── sound.js        # Web Audio music + sound effects
│       ├── dialogue/
│       │   ├── dialogueData.js     # All lines, written for children (French)
│       │   ├── dialogueData.en.js  # The same lines in English
│       │   └── dialogueManager.js  # Runs a conversation
│       ├── minigames/
│       │   └── gamesData.js    # Payoff matrices, rounds, lessons
│       ├── npc/
│       │   ├── npcData.js      # Characters: looks, position, concept
│       │   └── npcStrategies.js# How each character plays
│       ├── systems/
│       │   └── gameTheory.js   # Nash, Pareto, saddle points (pure functions)
│       └── ui/
│           ├── world.js        # Shop, movement, camera, encounters
│           ├── intro.js        # Street intro scene
│           ├── stages.js       # Animated mini-game scenes
│           ├── miniGameUI.js   # Rounds, scoring, results
│           ├── recap.js        # End-of-game picture book
│           ├── characterSvg.js # Procedural character drawing
│           └── hud.js · mood.js · fx.js
└── docs/
    ├── images/                 # README assets
    └── presentations/
        ├── superette-hmiza.html    # Project presentation deck
        └── theorie-des-jeux.html   # Game theory in a metaheuristic
```

### Architecture

```mermaid
flowchart TD
    main[main.js] --> world[ui/world.js]
    world --> intro[ui/intro.js]
    world --> dm[dialogue/dialogueManager.js]
    world --> recap[ui/recap.js]
    world --> hud[ui/hud.js]
    world --> sound[audio/sound.js]
    dm --> dd[(dialogueData.js)]
    dm --> mg[ui/miniGameUI.js]
    mg --> gd[(gamesData.js)]
    mg --> pol[npc/npcStrategies.js]
    mg --> stages[ui/stages.js]
    world --> npc[(npc/npcData.js)]
    world --> state[(gameState.js)]
    mg --> state
```

**Data and behaviour are kept apart.** Text, payoffs and characters are plain data objects in `*Data.js`. The English text sits next to the French: `dialogueData.en.js` for the dialogues, and an `EN` block in `gamesData.js`, `npcData.js` and `recap.js`. Short UI strings use `tr("français", "English")`. Each strategy is a pure function `(history) → choice`. The UI modules only read them. You can add a character or reword a lesson without touching the engine.

## Presentations

The [`docs/presentations`](docs/presentations) folder has two decks. Each is a single HTML file you can open in a browser:

- **[La Supérette de Hmiza](docs/presentations/superette-hmiza.html)**: the project pitch, in a comic-book style.
- **[Théorie des jeux dans une métaheuristique](docs/presentations/theorie-des-jeux.html)**: the theory behind it.

> Use ← → or swipe to change slides. The decks load fonts (and Three.js for the second one) from a CDN, so they need an internet connection.

## Contributing

Ideas and fixes are welcome. Please open an issue first if you want to discuss a bigger change. Keep the tone and the words suitable for young children.

## Authors

- El Hadjen Hamza Hocine
- Djebara Nadjib
- Aliche Zakaria

## License

Released under the [MIT License](LICENSE).

---

<p align="center"><i>Made with ❤️ for curious little shoppers.</i></p>
