# A New Year countdown with fireworks

Open `index.html` in a browser. It counts down to midnight on January 1, 2027, then the fireworks start.

**Want to see the ending now?** In `countdown.js`, change the second line to this, and reload the page:

```js
const midnight = new Date(Date.now() + 10000); // 10 seconds from now
```

- **`index.html`** has an empty `<canvas>` and the message.
- **`style.css`** paints the night sky, and makes the countdown numbers big.
- **`fireworks.js`** launches, bursts and moves the fireworks. It waits until something calls `draw()`.
- **`countdown.js`** checks the time ten times a second. When nothing is left, it changes the words and starts the show.

## The trick

The countdown never counts. Each time, it works out midnight minus the time right now, so it's right even if the page was asleep.

## Try changing

| Change | Where | What happens |
|---|---|---|
| `new Date(2027, 0, 1)` | `countdown.js` | Count down to your birthday (months start at 0, so 0 is January) |
| `hue: random(0, 360)` to `hue: 45` | `launch()` in `fireworks.js` | Every firework is gold |
| `35` to `15` | `frame++ % 35` in `draw()` | More than twice as many rockets |
| `12%` to `4%` | `draw()` in `fireworks.js` | Longer trails |

It looks best in a wide window. On a 120 Hz screen the show runs twice as fast.

## Credit

The idea behind the fireworks comes from [fireworks-js](https://github.com/crashmax-dev/fireworks-js) by Vitalij Ryndin, MIT license. This is a small rebuild, written from scratch.
