# Clean code, day 5: dead code

A tiny World Cup goal alert. Fans want to see the score in it. The same file twice: with an old copy and a commented-out copy still in it, and with only the code that runs.

This is our own practice code. It is not affiliated with FIFA.

- **`before.js`** has three versions of one function. The score was added, but to `notifyGoalOld`, which nothing uses.
- **`after.js`** has one version, with the score in it.

## What goes wrong

You look for the function, find the old copy first, and add the score there. The alert never changes, because the app calls `notifyGoal`.

## The steps

1. **Search everywhere** for `notifyGoalOld`: this project, other projects that use it, and scheduled jobs.
2. **Delete the old copy.** The result stays the same.
3. **Delete the commented-out copy.** The result stays the same.
4. **Add the score** in the one place that is left. This step changes the result on purpose.

## The rule

**Delete it. Git remembers.**

To find a deleted function again:

```sh
git log -S "notifyGoalOld" --oneline
```

That lists the commits that added or removed the name. Git only remembers what you committed, so commit before you delete.

## When to be careful

A search can miss code that is called by a name built while the program runs. If you aren't sure, log a message when the function is called, and wait long enough before you delete it.

## Try it

Paste either file into your browser's console, then run:

```js
notifyGoal("USA", "1-0");
// before.js: "GOAL! USA"
// after.js:  "GOAL! USA 1-0"
```

## Your turn

A search finds no calls to `sendReminder()`. Is it dead code?

```js
const jobs = {
  sendReminder() {
    return "Reminder sent";
  },
};

const name = "send" + "Reminder";
jobs[name]();
```
