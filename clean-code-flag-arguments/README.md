# Clean code, day 12: flag arguments

Our own small photo app. You post a story and tap "Close Friends", so only your close friends should see it. The same code twice: one call that passes `true`, and one that names the function it wants.

This is our own practice code with a made-up story.

- **`before.js`**: the Close Friends button calls `share(story, true)`. Whoever wrote the button guessed `true` meant "private". Inside `share`, `true` means public, so all 312 followers see the story.
- **`after.js`**: the two functions the flag was hiding, `sharePublic` and `shareCloseFriends`, and the button calls the one it means.

## What goes wrong

```js
return share(story, true);
```

True what? Private? Public? Reading the call, you can't tell. You have to open `share` to find out, and the button's author guessed wrong.

A `true` or `false` argument that picks between two jobs is a **flag argument**.

## The steps

1. **Write the two functions the flag was hiding:** `sharePublic` and `shareCloseFriends`. The button now calls `sharePublic(story)`, because that is what `true` really did. The result stays the same and the bug is still there, but now it's plain to see: a Close Friends button calls `sharePublic`.
2. **Call the right one:** `shareCloseFriends(story)`. This step changes the result on purpose: only your 8 close friends see the story.

## The rule

**A true or false argument means two functions.**

## When not to

When the flag is real data, like a setting the user turned on, passing it is fine. Just don't let it switch the whole function's job.

## Try it

Paste either file into your browser's console, then run:

```js
tapCloseFriends({ id: 7 });
// before.js: "Seen by 312 followers"
// after.js:  "Seen by 8 close friends"
```

## Your turn

What would you name the two functions hiding in this call?

```js
saveDraft(post, true);
```
