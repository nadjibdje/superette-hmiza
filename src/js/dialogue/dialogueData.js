// Dialogues written for a 6-year-old: short sentences, everyday words, one idea per bubble.
// hello: bubbles shown one after the other. ask: [question the child can pick, [answer bubbles]].
// go: said just before the game. end(me, them, hist): what the character says after the game. again: on a replay.
import { LANG } from "../i18n.js";
import { DIALOGUES_EN } from "./dialogueData.en.js";

const score = (me, them, win, lose, even) => (me > them ? win : me < them ? lose : even);

const DIALOGUES_FR = {
  noe: {
    hello: [`Salut ! Moi, c'est Noé. J'ai six ans !`, `Tu veux jouer à pierre, feuille, ciseaux avec moi ? Je suis le champion du magasin !`],
    ask: [
      [`Comment on joue ?`, [`On cache une main derrière le dos. Puis on la montre en même temps !`, `Le poing fermé, c'est la pierre. La main toute plate, c'est la feuille. Deux doigts, ce sont les ciseaux.`]],
      [`Qui gagne ?`, [`La pierre casse les ciseaux. Les ciseaux coupent la feuille. Et la feuille emballe la pierre !`, `Si ta main gagne, tu as un point. Si on montre la même main, personne ne gagne.`]],
      [`Tu as un truc secret ?`, [`Chut... Moi, je joue souvent un peu pareil.`, `Si tu regardes bien ce que je fais, tu peux peut-être me battre !`]],
    ],
    go: `On fait six parties. Prêt ? Pierre... feuille... ciseaux !`,
    end: (me, them) => score(me, them,
      `Bravo, tu m'as battu ! Tu as bien regardé ce que je faisais.`,
      `Hihi, j'ai gagné ! Astuce : ne montre pas toujours la même main.`,
      `Égalité ! On est aussi forts l'un que l'autre. Tope là !`),
    again: `Te revoilà ! On refait une partie ? Les points ne comptent plus, c'est pour s'entraîner.`,
  },
  lina: {
    hello: [`Psst ! Coucou, je m'appelle Lina.`, `J'ai un bonbon secret. Tu le caches dans une de tes mains, et moi, je devine laquelle !`],
    ask: [
      [`Comment je gagne ?`, [`Si je me trompe de main, tu gagnes un point.`, `Si je trouve le bonbon, c'est moi qui gagne le point.`]],
      [`Tu devines bien ?`, [`Oh oui ! Je regarde bien ce que tu as fait avant.`, `Si tu fais toujours pareil, je vais vite comprendre !`]],
      [`Je peux le mettre où je veux ?`, [`Oui ! À gauche ou à droite. C'est toi qui décides, à chaque fois.`]],
    ],
    go: `On joue cinq fois. Cache bien le bonbon !`,
    end: (me, them, h) => {
      const left = h.filter((r) => r.me === 0).length, same = Math.max(left, h.length - left);
      return same >= h.length - 1
        ? `Tu l'as caché presque toujours dans la même main ! C'était facile pour moi.`
        : score(me, them, `Tu m'as bien eue ! Tu changeais de main, je ne pouvais pas deviner.`, `J'ai trouvé souvent ! Essaie de changer de main sans que je devine.`, `Pile la moitié ! Bien joué.`);
    },
    again: `Encore toi ! Tu veux recacher le bonbon ? C'est juste pour s'amuser maintenant.`,
  },
  odile: {
    hello: [`Oh, bonjour mon petit ! C'est moi, Mme Odile, ta voisine.`, `Regarde : j'ai acheté dix belles pommes rouges. On les partage, toi et moi ?`],
    ask: [
      [`Je peux en prendre beaucoup ?`, [`Hihi, tu as faim ! Tu peux en prendre beaucoup...`, `Mais alors moi, j'en aurai très peu. Ce n'est pas très gentil, non ?`]],
      [`Et si on se dispute ?`, [`Oh là là ! Si on tire sur le sac, des pommes vont tomber par terre.`, `Les pommes tombées sont abîmées. Personne ne pourra les manger !`]],
      [`C'est quoi, bien partager ?`, [`Bien partager, c'est quand aucune pomme n'est perdue.`, `Et c'est encore mieux quand tout le monde est content.`]],
    ],
    go: `À toi de choisir comment on partage les dix pommes.`,
    end: (me, them, h) => {
      const c = h[0]?.me;
      return [`Huit pour toi... Tu as beaucoup de pommes ! Moi, un peu moins. Aucune n'est perdue, au moins.`,
        `Six et quatre, c'est gentil ! Aucune pomme n'est perdue.`,
        `Cinq chacun ! Tout le monde est content et aucune pomme n'est perdue. Merci, mon petit !`,
        `Oh non ! On s'est disputés et des pommes sont tombées. Tout le monde en a moins...`][c] || `Merci, mon petit !`;
    },
    again: `Tu veux qu'on partage encore des pommes ? Cette fois, c'est juste pour essayer.`,
  },
  karim: {
    hello: [`Attention, attention ! Je range les boîtes. Moi, c'est Karim.`, `Il y a un cadeau caché au bout des allées. Tu veux jouer à le trouver ?`],
    ask: [
      [`Comment on joue ?`, [`Il y a trois allées : les pâtes, les boissons et les conserves.`, `Tu choisis une allée. Moi, je pose mon chariot dans une allée. Le cadeau dépend des deux !`]],
      [`Ton chariot, il fait quoi ?`, [`Il rend le cadeau plus petit dans certaines allées.`, `Moi, je veux que tu aies le plus petit cadeau possible. Hé hé !`]],
      [`Il y a une allée sûre ?`, [`Hmm... Regarde bien les cadeaux. Une allée te donne toujours au moins deux points.`, `Quand on ne sait pas ce que l'autre va faire, le chemin sûr, c'est malin !`]],
    ],
    go: `Trois essais ! Choisis ton allée.`,
    end: (me) => (me >= 6 ? `Bien joué ! Tu as trouvé de beaux cadeaux.` : `Mon chariot t'a un peu embêté ! Le chemin sûr, c'est celui qui n'est jamais très mauvais.`),
    again: `Tu reviens chercher un cadeau ? Allez, on rejoue pour s'entraîner.`,
  },
  marc: {
    hello: [`Oh non... Regarde ! C'est le dernier paquet de biscuits !`, `Moi, c'est Marc. Je le veux... et toi aussi, on dirait ?`],
    ask: [
      [`Et si on le prend tous les deux ?`, [`Si on tire tous les deux dessus, le paquet va se déchirer !`, `Les biscuits tombent par terre. Personne n'en mange.`]],
      [`Et si personne ne le prend ?`, [`Alors le paquet reste là... et personne ne mange de biscuits non plus.`]],
      [`Alors on fait comment ?`, [`Le mieux, c'est qu'un seul le prenne, et que l'autre le laisse.`, `Une fois toi, une fois moi. C'est chacun son tour !`]],
    ],
    go: `On décide en même temps. On le fait trois fois !`,
    end: (me, them, h) => (h.some((r) => r.me === 0 && r.npc === 0)
      ? `Le paquet s'est déchiré une fois... Quand on tire tous les deux, tout le monde perd.`
      : `Super ! On ne s'est jamais disputés. Chacun son tour, ça marche bien !`),
    again: `Encore un paquet de biscuits ? On rejoue, juste pour voir.`,
  },
  hugo: {
    hello: [`Bienvenue dans ma pâtisserie ! Je suis Hugo, le pâtissier.`, `Moi, ma tarte préférée, c'est au citron. Et toi, tu adores la fraise, non ?`],
    ask: [
      [`On mange ensemble ?`, [`Oui ! Si on choisit la même tarte, on la mange ensemble. C'est bien plus rigolo !`, `Si on ne choisit pas la même, chacun mange tout seul dans son coin.`]],
      [`Et si on n'aime pas la même ?`, [`C'est ça, le problème ! Toi la fraise, moi le citron.`, `Mais manger ensemble une tarte qu'on aime moins, c'est mieux que manger tout seul.`]],
      [`Tu vas choisir quoi ?`, [`Hmm... C'est une surprise !`, `Peut-être que je vais faire comme toi, la fois d'après.`]],
    ],
    go: `On choisit trois fois. À toi !`,
    end: (me, them, h) => (h.filter((r) => r.me === r.npc).length >= 2
      ? `Miam ! On a souvent mangé ensemble. Être d'accord, c'est mieux pour nous deux !`
      : `On s'est souvent ratés... La prochaine fois, essayons de choisir la même tarte.`),
    again: `Encore faim ? On refait le jeu des tartes, juste pour le plaisir.`,
  },
  yanis: {
    hello: [`Oh là là ! Bonjour, moi c'est Yanis, le livreur.`, `Il n'y a qu'une seule place devant la porte pour décharger. Et on est deux !`],
    ask: [
      [`Et si on passe tous les deux ?`, [`Alors on se bloque ! Les deux camions sont coincés. C'est un gros bouchon !`]],
      [`Et si j'attends ?`, [`Si on attend chacun son tour, ça va vite pour tout le monde.`, `Mais si moi j'attends et que toi tu passes devant... je ne serai pas content !`]],
      [`Tu es gentil, toi ?`, [`Moi, j'attends mon tour si tu attends aussi.`, `Mais si tu passes devant, la prochaine fois, je passerai devant aussi !`]],
    ],
    go: `Trois livraisons ! Tu attends ou tu passes devant ?`,
    end: (me, them, h) => (h.every((r) => r.me === 0)
      ? `Merci ! On a toujours attendu notre tour. Tout s'est bien passé pour nous deux.`
      : h.some((r) => r.me === 1 && r.npc === 1)
        ? `On s'est bloqués ! Quand tout le monde veut passer devant, personne n'avance.`
        : `Tu es passé devant... Ça t'a aidé une fois, mais après, je n'avais plus envie d'attendre.`),
    again: `Encore une livraison ? On rejoue, juste pour s'entraîner.`,
  },
  roche: {
    hello: [`Bonjour. Je suis M. Roche, le gardien du magasin.`, `Il y a une voiture rouge garée de travers dehors. Elle est à toi ? Dis-moi la vérité.`],
    ask: [
      [`Et si je dis oui ?`, [`Si tu dis la vérité, tu as une petite amende. Juste un peu de points en moins.`]],
      [`Et si je dis non ?`, [`Alors je regarderai peut-être la caméra...`, `Si je vois que tu as menti, tu perds beaucoup de points !`]],
      [`Tu regardes toujours la caméra ?`, [`Pas toujours. Je n'ai pas le temps de tout regarder.`, `Mais je regarde de temps en temps... et tu ne sais jamais quand !`]],
    ],
    go: `On fait ça trois fois. Alors, cette voiture ?`,
    end: (me, them, h) => (h.some((r) => r.me === 1 && r.npc === 0)
      ? `Je t'ai vu sur la caméra ! Un mensonge découvert, ça coûte cher. Et après, j'ai du mal à te croire.`
      : h.every((r) => r.me === 0)
        ? `Tu as toujours dit la vérité. Je te fais confiance, merci !`
        : `Hmm... Je ne t'ai pas vu cette fois. Mais un jour, la caméra regarde. Dire la vérité, c'est plus sûr.`),
    again: `Encore cette voiture ? On rejoue la scène, pour s'entraîner.`,
  },
  sonia: {
    hello: [`Bonjour et bienvenue à la caisse ! Je suis Sonia.`, `On fait un dernier jeu : pile ou face ! Je lance une pièce en l'air.`],
    ask: [
      [`C'est quoi, pile ou face ?`, [`Une pièce a deux côtés. D'un côté, il y a un chiffre : c'est pile.`, `De l'autre côté, il y a un visage : c'est face.`]],
      [`Comment je gagne ?`, [`Tu dis « pile » ou « face » avant que je lance.`, `Si la pièce tombe sur ton côté, tu gagnes deux points !`]],
      [`Il y a un truc pour gagner ?`, [`Non ! La pièce tombe au hasard. Même moi, je ne sais pas.`, `Tu gagnes à peu près une fois sur deux, quoi que tu choisisses.`]],
    ],
    go: `Cinq lancers ! Pile ou face ?`,
    end: (me) => (me >= 6 ? `Quelle chance ! La pièce était avec toi aujourd'hui.` : `La pièce n'écoute personne ! Parfois on gagne, parfois on perd. C'est le hasard.`),
    again: `On relance la pièce ? Les points ne comptent plus, c'est juste pour jouer.`,
  },
};

export const DIALOGUES = LANG === "en" ? DIALOGUES_EN : DIALOGUES_FR;
