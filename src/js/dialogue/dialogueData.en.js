// English dialogues. Same shape and same rules as dialogueData.js: short sentences, everyday words, one idea per bubble.
const score = (me, them, win, lose, even) => (me > them ? win : me < them ? lose : even);

export const DIALOGUES_EN = {
  noe: {
    hello: [`Hi! I'm Noé. I'm six!`, `Do you want to play rock, paper, scissors with me? I'm the champion of the shop!`],
    ask: [
      [`How do we play?`, [`We hide one hand behind our back. Then we show it at the same time!`, `A closed fist is rock. A flat hand is paper. Two fingers are scissors.`]],
      [`Who wins?`, [`Rock breaks scissors. Scissors cut paper. And paper wraps rock!`, `If your hand wins, you get a point. If we show the same hand, nobody wins.`]],
      [`Do you have a secret trick?`, [`Shh... I often play a bit the same way.`, `If you watch what I do, maybe you can beat me!`]],
    ],
    go: `We play six times. Ready? Rock... paper... scissors!`,
    end: (me, them) => score(me, them,
      `Well done, you beat me! You watched what I was doing.`,
      `Hee hee, I won! Tip: don't always show the same hand.`,
      `A tie! We're just as good as each other. High five!`),
    again: `You're back! Shall we play again? The points don't count now, it's just for practice.`,
  },
  lina: {
    hello: [`Psst! Hello, my name is Lina.`, `I have a secret sweet. You hide it in one of your hands, and I guess which one!`],
    ask: [
      [`How do I win?`, [`If I pick the wrong hand, you get a point.`, `If I find the sweet, I get the point.`]],
      [`Are you good at guessing?`, [`Oh yes! I look carefully at what you did before.`, `If you always do the same thing, I'll figure it out fast!`]],
      [`Can I put it where I want?`, [`Yes! Left or right. You decide, every time.`]],
    ],
    go: `We play five times. Hide the sweet well!`,
    end: (me, them, h) => {
      const left = h.filter((r) => r.me === 0).length, same = Math.max(left, h.length - left);
      return same >= h.length - 1
        ? `You hid it in the same hand almost every time! That was easy for me.`
        : score(me, them, `You tricked me! You kept changing hands, so I couldn't guess.`, `I found it a lot! Try changing hands without me guessing.`, `Exactly half! Well played.`);
    },
    again: `You again! Do you want to hide the sweet again? It's just for fun now.`,
  },
  odile: {
    hello: [`Oh, hello, dear! It's me, Mrs Odile, your neighbour.`, `Look: I bought ten lovely red apples. Shall we share them, you and me?`],
    ask: [
      [`Can I take lots?`, [`Hee hee, you're hungry! You can take lots...`, `But then I'll have very few. That's not very kind, is it?`]],
      [`What if we argue?`, [`Oh dear! If we pull on the bag, some apples will fall on the floor.`, `Fallen apples get bruised. Nobody can eat them!`]],
      [`What is sharing well?`, [`Sharing well is when no apple is lost.`, `And it's even better when everyone is happy.`]],
    ],
    go: `You choose how we share the ten apples.`,
    end: (me, them, h) => {
      const c = h[0]?.me;
      return [`Eight for you... You have lots of apples! I have a bit less. At least none were lost.`,
        `Six and four, that's kind! No apple was lost.`,
        `Five each! Everyone is happy and no apple was lost. Thank you, dear!`,
        `Oh no! We argued and some apples fell. Now everyone has less...`][c] || `Thank you, dear!`;
    },
    again: `Do you want to share apples again? This time it's just to try.`,
  },
  karim: {
    hello: [`Watch out, watch out! I'm putting boxes away. I'm Karim.`, `There's a present hidden at the end of the aisles. Do you want to find it?`],
    ask: [
      [`How do we play?`, [`There are three aisles: pasta, drinks and tins.`, `You pick an aisle. I park my trolley in an aisle. The present depends on both!`]],
      [`What does your trolley do?`, [`It makes the present smaller in some aisles.`, `I want you to get the smallest present possible. Hee hee!`]],
      [`Is there a safe aisle?`, [`Hmm... Look at the presents. One aisle always gives you at least two points.`, `When you don't know what the other person will do, the safe path is smart!`]],
    ],
    go: `Three tries! Pick your aisle.`,
    end: (me) => (me >= 6 ? `Well played! You found some nice presents.` : `My trolley got in your way a bit! The safe path is the one that's never really bad.`),
    again: `Back for another present? Come on, let's play again for practice.`,
  },
  marc: {
    hello: [`Oh no... Look! It's the last packet of cookies!`, `I'm Marc. I want it... and so do you, it seems?`],
    ask: [
      [`What if we both take it?`, [`If we both pull on it, the packet will tear!`, `The cookies fall on the floor. Nobody gets to eat them.`]],
      [`What if nobody takes it?`, [`Then the packet stays there... and nobody eats cookies either.`]],
      [`So what do we do?`, [`The best is that one of us takes it, and the other lets it go.`, `Once you, once me. Taking turns!`]],
    ],
    go: `We decide at the same time. We do it three times!`,
    end: (me, them, h) => (h.some((r) => r.me === 0 && r.npc === 0)
      ? `The packet tore once... When we both pull, everyone loses.`
      : `Great! We never fought. Taking turns works really well!`),
    again: `Another packet of cookies? Let's play again, just to see.`,
  },
  hugo: {
    hello: [`Welcome to my bakery! I'm Hugo, the baker.`, `My favourite tart is lemon. And you love strawberry, don't you?`],
    ask: [
      [`Can we eat together?`, [`Yes! If we pick the same tart, we eat it together. It's much more fun!`, `If we don't pick the same one, we each eat alone in our corner.`]],
      [`What if we don't like the same one?`, [`That's the problem! You like strawberry, I like lemon.`, `But eating a tart you like less together is better than eating alone.`]],
      [`What will you pick?`, [`Hmm... It's a surprise!`, `Maybe I'll do what you did, the next time.`]],
    ],
    go: `We choose three times. Your turn!`,
    end: (me, them, h) => (h.filter((r) => r.me === r.npc).length >= 2
      ? `Yum! We often ate together. Agreeing is better for both of us!`
      : `We kept missing each other... Next time, let's try to pick the same tart.`),
    again: `Still hungry? Let's play the tart game again, just for fun.`,
  },
  yanis: {
    hello: [`Oh dear! Hello, I'm Yanis, the delivery driver.`, `There's only one spot in front of the door to unload. And there are two of us!`],
    ask: [
      [`What if we both go?`, [`Then we get stuck! Both trucks are blocked. It's a big traffic jam!`]],
      [`What if I wait?`, [`If we each wait our turn, it's quick for everyone.`, `But if I wait and you cut in front... I won't be happy!`]],
      [`Are you nice?`, [`I wait my turn if you wait too.`, `But if you cut in front, next time I'll cut in front too!`]],
    ],
    go: `Three deliveries! Do you wait or cut in front?`,
    end: (me, them, h) => (h.every((r) => r.me === 0)
      ? `Thank you! We always waited our turn. It all went well for both of us.`
      : h.some((r) => r.me === 1 && r.npc === 1)
        ? `We got stuck! When everyone wants to go first, nobody moves.`
        : `You cut in front... It helped you once, but after that, I didn't want to wait any more.`),
    again: `Another delivery? Let's play again, just for practice.`,
  },
  roche: {
    hello: [`Hello. I'm Mr Roche, the shop's security guard.`, `There's a red car parked crookedly outside. Is it yours? Tell me the truth.`],
    ask: [
      [`What if I say yes?`, [`If you tell the truth, you get a small fine. Just a few points less.`]],
      [`What if I say no?`, [`Then maybe I'll check the camera...`, `If I see that you lied, you lose lots of points!`]],
      [`Do you always check the camera?`, [`Not always. I don't have time to watch everything.`, `But I check from time to time... and you never know when!`]],
    ],
    go: `We do this three times. So, about that car?`,
    end: (me, them, h) => (h.some((r) => r.me === 1 && r.npc === 0)
      ? `I saw you on the camera! A lie that gets found out costs a lot. And now it's hard for me to believe you.`
      : h.every((r) => r.me === 0)
        ? `You always told the truth. I trust you, thank you!`
        : `Hmm... I didn't catch you this time. But one day, the camera is watching. Telling the truth is safer.`),
    again: `That car again? Let's act it out again, for practice.`,
  },
  sonia: {
    hello: [`Hello and welcome to the checkout! I'm Sonia.`, `Let's play one last game: heads or tails! I toss a coin in the air.`],
    ask: [
      [`What is heads or tails?`, [`A coin has two sides. One side has a face on it: that's heads.`, `The other side has a number: that's tails.`]],
      [`How do I win?`, [`You say "heads" or "tails" before I toss it.`, `If the coin lands on your side, you win two points!`]],
      [`Is there a trick to win?`, [`No! The coin lands by chance. Even I don't know.`, `You win about one time out of two, whatever you choose.`]],
    ],
    go: `Five tosses! Heads or tails?`,
    end: (me) => (me >= 6 ? `How lucky! The coin was on your side today.` : `The coin doesn't listen to anyone! Sometimes you win, sometimes you lose. That's chance.`),
    again: `Shall I toss the coin again? The points don't count now, it's just for fun.`,
  },
};
