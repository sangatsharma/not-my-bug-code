const words = document.querySelector("h1");
const midnight = new Date(2027, 0, 1);

function two(n) {
  return String(Math.floor(n)).padStart(2, "0");
}

function tick() {
  const now = new Date();
  const left = Math.ceil((midnight - now) / 1000);

  if (left <= 0) {
    clearInterval(timer);
    words.className = "";
    words.innerHTML = "Happy New Year <b>2027</b>";
    burst(W / 2, H / 3, 45);
    draw();
  } else if (left < 60) {
    words.className = "wait last";
    words.innerHTML = `New Year in <b>${left}</b>`;
  } else {
    const time = two(left / 3600) + ":" +
      two(left / 60 % 60) + ":" + two(left % 60);
    words.className = "wait";
    words.innerHTML = `New Year in <b>${time}</b>`;
  }
}

const timer = setInterval(tick, 100);
tick();
