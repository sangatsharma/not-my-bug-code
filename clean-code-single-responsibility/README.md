# Clean code, day 11: single responsibility

Our own small group chat, planning New Year's Eve. Someone asks: "show who sent each message in the chat". The same function twice: one that does two jobs, and one where each job has its own function.

This is our own practice code with a made-up chat.

- **`before.js`** adds the sender's name to `msg`. But `sendMessage` also builds the notification from `msg`, so the notification says "Mia: Mia: NYE at my place?".
- **`after.js`** gives each job its own function, and only `addToChat` adds the name for the chat.

## What goes wrong

```js
const msg = from + ": " + text.trim();
chat.messages.push(msg);
chat.notice = from + ": " + msg;
```

The change was only for the chat. But both jobs share `msg`, so a change made for one job leaks into the other.

A function that does more than one job has **multiple responsibilities**.

## The steps

1. **Give each job its own function:** `addToChat` and `notify`. The result stays the same, and the bug is still there.
2. **Put the name only where the chat needs it:** `msg` goes back to `text.trim()`, and `addToChat` adds the name. This step changes the result on purpose: it fixes the bug.

Now the next change to the chat touches only `addToChat`. The notification can't break by accident.

## The rule

**One function, one reason to change.**

## When not to

Two lines that always change together are one job. Splitting them only spreads one idea over two places.

## Try it

Paste either file into your browser's console, then run:

```js
const chat = { messages: [] };
sendMessage(chat, "Mia", "NYE at my place? ");
chat.messages[0]; // "Mia: NYE at my place?"
chat.notice;
// before.js: "Mia: Mia: NYE at my place?"
// after.js:  "Mia: NYE at my place?"
```

## Your turn

This function has two jobs. Which two, and what would you call each one?

```js
function checkout(cart) {
  cart.total = sum(cart.items);
  emailReceipt(cart);
}
```
