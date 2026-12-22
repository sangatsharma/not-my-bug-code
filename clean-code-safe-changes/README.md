# Clean code, day 9: safe changes

Our own small wish list. You sort Grandma's Christmas wish list by price to find a gift you can afford. The same function twice: one that sorts her list itself, and one that sorts a copy.

This is our own practice code with made-up prices. It is not affiliated with Apple or LEGO.

- **`before.js`** sorts Grandma's own list, so her top wish turns into socks.
- **`after.js`** sorts a copy, so her list stays the way she wrote it.

## What goes wrong

```js
const sorted = list;
sorted.sort(byPrice);
```

`const sorted = list` doesn't copy anything. It's a second name for the same list. And `sort()` changes the list it's called on, so sorting "your" list sorts hers too.

Two parts of the code changing one list is called **shared mutable state**.

`const` doesn't help here. It stops the name from pointing at another list. It doesn't stop the list from changing.

## The steps

1. **Copy it first:** `const sorted = [...list];`. This step changes the result on purpose: it fixes the bug.
2. **Let `toSorted()` make the copy:** `return list.toSorted(byPrice);`. The result stays the same.

`toSorted()` needs a recent browser or Node 20 or newer. On older ones, use `[...list].sort(byPrice)`.

## The rule

**Change a copy, not the original.**

## When not to

Changing a list you just made inside the same function is fine. Copying a huge list on every step can be slow.

## Try it

Paste either file into your browser's console, then run:

```js
const grandma = [
  { name: "AirPods", price: 129 },
  { name: "Lego set", price: 60 },
  { name: "Socks", price: 8 },
];
myView(grandma)[0].name; // "Socks" (the cheapest, for you)
grandma[0].name;
// before.js: "Socks"
// after.js:  "AirPods"
```

## Your turn

This function changes the cart it was given. How would you fix it?

```js
function addGift(cart, gift) {
  cart.push(gift);
  return cart;
}
```
