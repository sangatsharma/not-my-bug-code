# A to-do app in three text files

Open `index.html` in a browser. Type a task, press Enter or **+**, and it joins the list. Tap a task to tick it off; the counter keeps up.

- **`index.html`** lists the parts: a title, a form with a box and a button, an empty list and a counter.
- **`style.css`** makes it pretty: a white card on a plain background, a blue button, and round checkboxes drawn with `li::before`. Ticked tasks get the `done` class: grey, struck through, and the circle fills in.
- **`todo.js`** makes it work. `add()` builds a list item, `count()` counts the items without `done`, and the form's submit adds what you typed.

## The demo lines

The last six lines of `todo.js` add three tasks and tick them off, so the video shows the app working without anyone typing. Delete them for an empty list.

## Why `min-width: 0`

A text box has a built-in minimum width (about 20 characters), so `flex: 1` alone can't shrink it, and the + button gets pushed out of the card. `min-width: 0` lets the box shrink to fit beside it.

## Try changing

| Change | Where | What happens |
|---|---|---|
| `#2563eb` | `button`, `li::before` and `.done::before` in `style.css` | A new accent color |
| `"Today"` | `index.html` | Your own list name |
| `li.classList.toggle("done")` to `li.remove()` | `todo.js` | Tapping a task deletes it |

## Your turn

Add a "Clear done" button that removes every ticked task. (Hint: `list.querySelectorAll(".done")`.)
