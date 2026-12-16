# New Year fireworks in three text files

Open `index.html` in a browser and the show starts.

- **`index.html`** has two things on it: an empty `<canvas>`, and the message.
- **`style.css`** paints the night sky and makes the words glow.
- **`fireworks.js`** launches the rockets, bursts them and moves every spark. There are no images, no video and no library.

Want the countdown to midnight too? It's in [new-year-fireworks-countdown](../new-year-fireworks-countdown).

## The trick

The canvas is never wiped clean. Before each new picture, `draw()` rubs out only 12% of the old one, so the front of each spark stays bright and its tail fades away.

## Try changing

| Change | Where | What happens |
|---|---|---|
| `hue: random(0, 360)` to `hue: 45` | `launch()` in `fireworks.js` | Every firework is gold |
| `35` to `15` | `frame++ % 35` in `draw()` | More than twice as many rockets |
| `220` to `500` | `burst()` in `fireworks.js` | Fuller bursts |
| `12%` to `4%` | `draw()` in `fireworks.js` | Longer trails |
| `2027` | `index.html` | Any year, or a name |

On a 120 Hz screen the show runs twice as fast, because the browser draws twice as many pictures a second.

## Credit

The idea (fading trails, adding light on light, air drag and gravity) comes from [fireworks-js](https://github.com/crashmax-dev/fireworks-js) by Vitalij Ryndin, MIT license. This is a small rebuild, written from scratch.
