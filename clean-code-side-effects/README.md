# Clean code, day 14: hidden side effects

Our own small word game. You never missed a day, but opening your stats reset your streak. The same code three times: with a hidden side effect, with an honest name, and with the change moved out.

This is our own practice code with a made-up word game, not any real game's code.

- **`before.js`**: `getScore` sounds like it only reads, but it also sets `user.streak` to zero when you haven't solved today. It was written for the midnight job, where that's right. The stats screen calls it at noon.
- **`renamed.js`**: the quick fix. `getScoreAndReset` tells the truth, and now the stats screen plainly asks for a reset. Honest, but the stats screen still can't show your points without losing your streak.
- **`after.js`**: the better fix. `getScore` only reads; the reset lives in `endDay`, named for its change. The midnight job calls `endDay`; anything can call `getScore`, any number of times.

## What goes wrong

```js
function getScore(user) {
  if (!user.solved) user.streak = 0;
  return user.wins * 10;
}
```

A change the function's name doesn't mention is a **hidden side effect**. It was right for its first caller and wrong for the next one, and nothing in the name warned them.

## The steps

1. **Rename it** to `getScoreAndReset`. Same result (`"410 pts, streak 0"`), but now every call says what it does.
2. **Move the change out** into `endDay`. This step changes the result on purpose: the stats screen now shows `"410 pts, streak 41"`.

## The rule

**A function's name must tell everything it does.**

## When not to

A function named for its change, like `endDay` or `resetStreak`, is supposed to change things. The problem is only a change the name hides.

## Going further

This is the idea behind **command–query separation** (Bertrand Meyer): a function either answers a question or changes something, not both. Martin Fowler's note on it, with the exceptions: https://martinfowler.com/bliki/CommandQuerySeparation.html

## Try it

Paste a file into your browser's console, then run:

```js
const user = { wins: 41, streak: 41, solved: false };
showStats(user);
// before.js, renamed.js: "410 pts, streak 0"
// after.js:              "410 pts, streak 41"
```

## Your turn

Find a getter that changes something. Rename it, or move the change out.
