# Clean code, day 8: cleaner loops

Our own small version of a year in music recap. It adds up the minutes you played one artist. The same function twice: with one loop doing three jobs, and with one line for each job.

This is our own practice code with made-up numbers. It is not affiliated with Spotify, and it is not how Wrapped works.

- **`before.js`** starts counting at 1, so the first song in the list never counts.
- **`after.js`** has no counter, so there is no start to get wrong.

## What goes wrong

A list starts at 0. The loop starts at 1:

```js
for (let i = 1; i < songs.length; i++) {
```

The list is sorted by most played, so the song it skips is your number one.

Changing the 1 to a 0 fixes the bug. But the loop still does three jobs at once: it picks the artist, turns seconds into minutes, and adds them up.

## The steps

1. **Start at 0.** This step changes the result on purpose: it fixes the bug.
2. **`filter`** picks the artist's songs. The result stays the same.
3. **`map`** turns seconds into minutes. The result stays the same.
4. **`reduce`** adds them up. The result stays the same.

## The rule

**Say what you want, not how to loop.**

## When not to

A plain loop is better when you need to stop early, when you wait for each item, or when `reduce` turns into a puzzle. If you only need each item and not its position, `for (const song of songs)` has no counter either.

## Try it

Paste either file into your browser's console, then run:

```js
const songs = [
  { artist: "Bad Bunny", seconds: 18000 },
  { artist: "Drake", seconds: 15000 },
  { artist: "Bad Bunny", seconds: 12000 },
];
wrappedMinutes(songs, "Bad Bunny");
// before.js: 200
// after.js:  500
```

## Your turn

How would you write this without the counter?

```js
const names = [];
for (let i = 0; i < cart.length; i++) {
  if (cart[i].inStock) names.push(cart[i].name);
}
```
