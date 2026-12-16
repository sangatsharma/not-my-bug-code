# Nested ifs, flattened with guard clauses

A tiny check for an egg-stealing game: are you online, are you near the egg, and can you carry it? The same function twice: three ifs deep, and flat.

This is our own practice code, inspired by *Steal an Egg* on Roblox. It is not code from the game, and it is not affiliated with Roblox or the game's makers.

- **`before.js`** puts each check inside the one before it. The answer "Log in first" sits at the bottom, far from the check that causes it.
- **`after.js`** checks for each problem first and leaves right away. Each check is a guard at the door.

## The steps

1. **Flip the outer check.** `if (player.online) {` becomes `if (!player.online) return "Log in first";`. Everything that was inside it moves one step left.
2. **Do the same for the next two.** The results stay the same after every step.
3. **Keep the real work for last.** Whoever gets past all three guards takes the egg.

These early exits are called **guard clauses**.

## The rule

**Guards first. The real work goes last.**

## When not to

If both branches are real work, and neither one is a problem, a plain `if` / `else` says it better.

## Try it

Paste either file into your browser's console, then run:

```js
stealEgg({ online: true, nearEgg: true, canCarry: true }); // "Egg stolen!"
stealEgg({ online: false }); // "Log in first"
stealEgg({ online: true }); // "Get closer"
stealEgg({ online: true, nearEgg: true }); // "Hands full"
```

## Your turn

Flatten this one:

```js
function canJoin(player, server) {
  if (server.isUp) {
    if (server.players < server.limit) {
      if (!player.isBanned) {
        return "Welcome!";
      }
      return "You are banned";
    }
    return "Server full";
  }
  return "Server down";
}
```
