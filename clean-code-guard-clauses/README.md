# Clean code, day 6: guard clauses

A tiny ticket line for a BTS concert. It checks three things before you get a seat. The same function twice: with ifs inside ifs, and with guard clauses.

This is our own practice code. It is not affiliated with BTS or any ticket company.

- **`before.js`** has three nested ifs, and a bug: two of its messages are swapped. Can you find them?
- **`after.js`** has one line per check, with the messages in the right place.

## What goes wrong

Your card fails, but the app says "Max 4 seats". With deep nesting, every answer sits far from its check, so nobody notices that two answers are swapped.

## The steps

1. **Flip the first check** and answer right there: `if (!fan.loggedIn) return "Log in first";`
2. **Flip the second.** Under 4 becomes 4 or more: `<` turns into `>=`, not `>`.
3. **Flip the third.** The result is the same after every step so far, bug included.
4. **Swap the two messages back.** Now they sit right beside their checks, so the mistake is easy to see. This step changes the result on purpose.

## The rule

**Handle the bad cases first. Then do the work.**

## When not to

- When both branches are just as normal, a plain `if` and `else` says so better.
- If the function opened a file or took a lock, make sure leaving early still cleans up (`try` and `finally`).

## Try it

Paste either file into your browser's console, then run:

```js
buyBtsTicket({ loggedIn: true, seats: 1, cardOk: false });
// before.js: "Max 4 seats"
// after.js:  "Card failed"

buyBtsTicket({ loggedIn: true, seats: 4, cardOk: true });
// before.js: "Card failed"
// after.js:  "Max 4 seats"
```

## Your turn

Flip this check into a guard clause. Careful with the number!

```js
function enter(person) {
  if (person.age >= 18) {
    return "Come in";
  }
  return "Sorry, adults only";
}
```
