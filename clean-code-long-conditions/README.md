# Clean code, day 7: long conditions

A tiny streaming app decides who can watch an 18+ horror movie. The same function twice: with one long condition, and with a name for each part.

This is our own practice code. It is not affiliated with Netflix, and it is not how its app works.

- **`before.js`** checks the plan, the free screens and the age in one condition. A ten year old on a paid account can still watch.
- **`after.js`** gives each part a name. The ten year old can't watch any more.

## What goes wrong

JavaScript reads `&&` (and) before `||` (or). So this:

```js
user.paid || user.onTrial && user.screens < 2 && user.age >= 18
```

really means this:

```js
user.paid || (user.onTrial && user.screens < 2 && user.age >= 18)
```

A paid account skips every other check.

## The steps

1. **Name the age check:** `isAdult`. The result stays the same.
2. **Name the screen check:** `screenFree`. The result stays the same.
3. **Name the plan check:** `hasPlan`. Paid or on trial is one question, so it gets one name. This step changes the result on purpose: it fixes the bug.

## The rule

**Give a long condition a short name.**

Brackets around `(user.paid || user.onTrial)` fix the bug too. The names also tell the next person what each part is for.

## When not to

One simple comparison is already clear. A name that only repeats it sends the reader away for nothing.

## Try it

Paste either file into your browser's console, then run:

```js
canWatchNetflix({ paid: true, onTrial: false, screens: 0, age: 10 });
// before.js: "Now playing"
// after.js:  "You can't watch this"
```

## Your turn

Who gets in without a ticket here? And how would you write it so nobody has to guess?

```js
if (isMember || isGuest && hasTicket) {
  letIn();
}
```
