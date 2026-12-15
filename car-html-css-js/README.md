# A sports car in three text files

Open `index.html` in a browser and the car drives.

- **`index.html`** lists the parts: a road, and a car with a roof, a body and two wheels.
- **`style.css`** paints them. There are no images: the car, the moon and the skyline are all CSS.
- **`drive.js`** counts up one number, `--x`, as time passes.

## The trick

The car never moves. `style.css` uses `--x` to slide the road to the left, slide the skyline more slowly (so it looks far away) and turn the wheels.

## Try changing

| Change | Where | What happens |
|---|---|---|
| `time / 2` to `time` | `drive.js` | The car goes twice as fast |
| `#ff3b4e, #a4001d` | `.body` in `style.css` | A new paint color |
| `NMB GT` | `index.html` | Your own name on the door |
| `-0.2px` to `-0.6px` | `.road::before` in `style.css` | The skyline feels closer |
