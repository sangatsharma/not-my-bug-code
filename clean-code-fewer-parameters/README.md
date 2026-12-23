# Clean code, day 13: fewer parameters

Our own small ride app. You're at home, you book a ride to the airport, and the driver heads to the airport to pick you up. The same code twice: a call with five arguments in a row, and a call that passes one object.

This is our own practice code with a made-up ride.

- **`before.js`**: the Book button calls `book("Airport", "Home", "XL", 4, true)`. Whoever wrote the button put the airport first, but the first slot is the pickup. Both are strings, so nothing complains.
- **`after.js`**: `book` takes one object, and every value has its name beside it: `{ dropoff: "Airport", pickup: "Home", ... }`. The order no longer matters.

## What goes wrong

```js
return book("Airport", "Home",
  "XL", 4, true);
```

Arguments are matched only by their order. Two of the same type can swap without an error, and at the call you can't tell what `4` and `true` mean.

A row of more inputs than a reader can hold is a **long parameter list**.

## The step

**Pass one object.** `book` destructures `{ pickup, dropoff, car, seats, pet }`, and the call names every value. This step changes the result on purpose: the driver now goes to your home.

## The rule

**More than three inputs? Pass one object.**

## When not to

Two or three arguments that read naturally in order, like `add(a, b)`, are clearer as they are.

## Try it

Paste either file into your browser's console, then run:

```js
tapBook();
// before.js: "Driver to Airport"
// after.js:  "Driver to Home"
```

## Your turn

Turn this into one object:

```js
sendEmail(to, from, subject, body, cc);
```
