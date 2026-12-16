# Clean code, day 1: variable naming

A small store checkout: add up the cart, add shipping, charge the card. The same function twice, before and after two steps.

- **`before.js`** calls the total `dollars`, but prices are stored in cents. The free-shipping check trusts the name, so a $20 order counts as 2000 and ships free. So does almost every order.
- **`after.js`** names the total `cents`, then works out the real `dollars`. The $20 order now pays $5.99 for shipping.

## The steps

1. **Rename** `dollars` to `cents`. The result stays the same, but `cents > 50` now looks wrong, because it is.
2. **Add the real dollars** (`cents / 100`) and check those. This step changes the result on purpose: it fixes the bug.

## The rule

**A name is a promise. Keep it.**

## When not to rename

If other people's code already uses the name, change every place that uses it in the same step, or leave it until you can.

## Try it

Paste either file into your browser's console, then run:

```js
const cart = [
  { name: "Coffee mug", price: 1250, quantity: 1 },
  { name: "Stickers", price: 250, quantity: 3 },
];
const card = { charge: (cents) => "Paid $" + (cents / 100).toFixed(2) };

checkout(cart, card); // before: "Paid $20.00", after: "Paid $25.99"
```

The `card` here only pretends to charge. A real store would call its payment provider at that point.
