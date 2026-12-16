# Clean code, day 2: true or false names

A like button, the way a photo app keeps it on your phone: tap once to like, tap again to take it back. The same function twice, before and after two steps.

- **`before.js`** stores the like as `unliked`. The check says "if not unliked", it was read the wrong way round, and every new like takes one away: 128 becomes 127.
- **`after.js`** stores it as `isLiked`. The check reads like a sentence, and 128 becomes 129.

## The steps

1. **Rename** `unliked` to `isLiked`, a yes or no question. The meaning flips, so `!post.unliked` becomes `post.isLiked`. The result stays the same, but "if it's liked, add a like" now looks wrong, because it is.
2. **Swap the two lines.** This step changes the result on purpose: it fixes the bug.

## The rule

**A boolean should read like a yes or no question.**

## When it isn't a boolean

If there are three or more answers (sending, sent, failed), use a named status instead.

## Try it

Paste either file into your browser's console, then run:

```js
// before.js
tapLike({ likes: 128, unliked: true }); // 127

// after.js
const post = { likes: 128, isLiked: false };
tapLike(post); // 129
tapLike(post); // 128: the second tap takes the like back
```
