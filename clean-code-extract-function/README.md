# Clean code, day 10: extract function

Our own small New Year workout tracker. You work out two days in a row, and the streak says 1. The same function twice: one long function with comments, and the same steps as functions with names.

This is our own practice code with made-up days.

- **`before.js`** is one function. The reminder at the bottom overwrites the last workout day, so the next workout never counts as "in a row".
- **`after.js`** turns each commented block into a function. Once the reminder is its own function, it's plain that it has no business changing `lastDay`.

## What goes wrong

```js
// update the streak
user.lastDay = today;
// ... badges, stats, sync: 40 lines ...
// remind them tomorrow
user.lastDay = today + 1;
```

In a real app, forty lines of badges and stats sit between the two blocks, so you never see both lines at once. The reminder stores tomorrow in `lastDay`, and the next workout looks like it came on the same day instead of the day after.

A function that does many things in a row is called a **long function**.

## The steps

1. **Move each commented block into a function named after the comment:** `updateStreak(user, today)` and `setReminder(user, today)`. The result stays the same, and the bug is still there. But `logWorkout` now reads like a to-do list.
   Each piece is small enough to check against its name: `updateStreak` sets the last day to today, which is fine. `setReminder` sets it to tomorrow, and a reminder has no business changing the last workout day. Two functions writing one field: that's the bug.
2. **Give the reminder its own field:** `user.remindOn = today + 1;`. This step changes the result on purpose: it fixes the bug.

## The rule

**If a block needs a comment, make it a function.**

## When not to

Leave a short block where it is when the name would say less than the code. And don't split so far that you have to jump between ten tiny functions to follow one idea.

## Try it

Paste either file into your browser's console, then run:

```js
const me = { streak: 5, lastDay: 360 };
logWorkout(me, 361);
logWorkout(me, 362);
me.streak;
// before.js: 1
// after.js:  7
```

## Your turn

Which comment here should become a function, and what would you call it?

```js
function checkout(cart) {
  // add up the prices
  // add tax
  // apply the coupon
}
```
