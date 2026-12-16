const sky = document.querySelector("canvas");
const pen = sky.getContext("2d");
const W = sky.width = innerWidth;
const H = sky.height = innerHeight;

const rockets = [], sparks = [];
let frame = 0;

function random(min, max) {
  return min + Math.random() * (max - min);
}

function launch() {
  rockets.push({
    x: random(0.15, 0.85) * W, y: H,
    top: random(0.15, 0.4) * H,
    hue: random(0, 360),
  });
}

function burst(x, y, hue) {
  for (let i = 0; i < 220; i++) {
    const angle = random(0, Math.PI * 2);
    const speed = 13 * Math.sin(random(0, 3));
    sparks.push({
      x, y, life: 1,
      hue: hue + random(-18, 18),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
    });
  }
}

function line(x, y, toX, toY, color) {
  pen.strokeStyle = color;
  pen.beginPath();
  pen.moveTo(x, y);
  pen.lineTo(toX, toY);
  pen.stroke();
}

function moveRocket(r) {
  const y = r.y - (r.y - r.top) * 0.05 - 1;
  line(r.x, r.y, r.x, y, "#ffe9a8");
  r.y = y;
  if (y <= r.top) burst(r.x, y, r.hue);
  return y > r.top;
}

function moveSpark(s) {
  const { x, y } = s;
  s.vx *= 0.96;
  s.vy = s.vy * 0.96 + 0.06;
  s.x += s.vx;
  s.y += s.vy;
  s.life -= 0.01;
  line(x, y, s.x, s.y,
    `hsl(${s.hue} 100% ${random(55, 90)}%
     / ${s.life * 2})`);
  return s.life > 0;
}

function keep(list, move) {
  list.splice(0, list.length,
    ...list.filter(move));
}

function draw() {
  pen.globalCompositeOperation =
    "destination-out";
  pen.fillStyle = "rgb(0 0 0 / 12%)";
  pen.fillRect(0, 0, W, H);
  pen.globalCompositeOperation = "lighter";
  pen.lineWidth = 3;

  if (frame++ % 35 === 0) launch();
  keep(rockets, moveRocket);
  keep(sparks, moveSpark);
  requestAnimationFrame(draw);
}

draw();
