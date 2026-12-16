# Clean code, day 3: magic numbers

A tiny wanted level, inspired by GTA 6: enough stars bring a helicopter, and hiding long enough sends it away. The same function twice: with two bare fives, and with a name for each number.

This is our own practice code. It is not code from the game, and it is not affiliated with Rockstar Games.

- **`before.js`** uses `5` twice. One is the number of stars, the other is the number of minutes you have to hide. Nothing in the code says which is which.
- **`after.js`** names both, after the helicopter moved from five stars to six.

## What goes wrong

The helicopter should wait for six stars. You search for `5` and replace it with `6`, and now players have to hide for six minutes too. One change to one rule broke another.

## The steps

1. **Name the stars.** `HELI_STARS = 6`. The result stays the same.
2. **Name the minutes** and set them back to five: `HIDE_MINUTES = 5`. This step changes the result on purpose: it fixes the hiding time.

## The rule

**If a number means something, give it a name.**

## When a number needs no name

Zero, one and a plain divide by one hundred are usually clear. A constant called `SEVEN` explains nothing.

## Try it

Paste either file into your browser's console, then run:

```js
// before.js
gta6Wanted(5, 0); // "Helicopter for 5 minutes"
gta6Wanted(5, 2); // "Helicopter for 3 minutes": you have hidden for two

// after.js
gta6Wanted(6, 0); // "Helicopter for 5 minutes"
gta6Wanted(5, 0); // "No helicopter"
```

## Your turn

One of these numbers is fine without a name. Which one, and what would you call the other two?

```js
const withTax = price * 1.08;
const nextPage = page + 1;
const tooBig = fileSize > 5000000;
```
