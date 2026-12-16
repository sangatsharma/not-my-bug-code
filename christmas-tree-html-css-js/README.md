# A Christmas tree from nine plain boxes

Open `index.html` in a browser and it starts to snow.

- **`index.html`** has nine empty boxes: the night, the tree, its trunk, three layers of leaves, the star, the lights and the snow.
- **`style.css`** turns those boxes into the picture. There are no images.
- **`lights.js`** makes the lights glow and the snow fall.

## The trick

All ten lights are one box: a small round dot, and nine copies of it made with `box-shadow`. All the snow is one empty box too, with a few dots painted as its background and repeated across the sky. `lights.js` only changes two numbers, `--glow` and `--snow`, and the CSS does the rest.

## Try changing

| Change | Where | What happens |
|---|---|---|
| `545` to `1500` | `lights.js` | The lights pulse more slowly |
| `time / 14` to `time / 5` | `lights.js` | A snowstorm |
| `#23a55a` and `#15803d` | `.leaves` in `style.css` | A tree in any two colors |
| `#ff6b6b` | `.lights` in `style.css` | New colors for the red lights |
