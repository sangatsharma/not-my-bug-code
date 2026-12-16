# Clean code, day 4: better comments

A tiny Roblox style pet game saves your coins, waits, then saves your new pet. The same function twice: with comments that repeat the code, and with one comment that gives the reason.

This is our own practice code with our own pretend save store. It is not code from Roblox, it does not describe Roblox's real limits, and it is not affiliated with Roblox.

- **`store.js`** is the pretend save store. It ignores a save that comes less than 6 seconds after the last one.
- **`before.js`** has two comments. Both only repeat the line below them.
- **`after.js`** has one comment. It says why the wait is there.

## What goes wrong

`// wait 6 seconds` says what `wait(6)` already says. Nobody can tell why the game waits, so someone deletes the wait to make the game faster. Now the second save comes too soon, the store ignores it, and the new pet is gone.

## The steps

1. **Write the reason down:** `// Saves under 6s apart get ignored`.
2. **Delete the comment that repeats the code:** `// save the pet`. The result stays the same.

## The rule

**Code says what. Comments say why.**

## When a comment should say what

Documentation for a function other people call should say what it does. So should a note on a truly cryptic pattern, like a long regular expression.

## Try it

Paste `store.js` into your browser's console, then `before.js` or `after.js`, then run:

```js
await saveRobloxPet(player); // "Baby Dragon saved"
```

Now delete the `await wait(6);` line, refresh the page, paste `store.js` and the function again, and run it once more:

```js
await saveRobloxPet(player); // "Baby Dragon was not saved"
```

## Your turn

Which comment would you keep, and which would you delete?

```js
// add 1 to page
const nextPage = page + 1;

// page starts at 0, but people count from 1
const label = `Page ${page + 1}`;
```
