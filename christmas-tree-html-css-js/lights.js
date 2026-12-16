const page = document.body.style;

function play(time) {
  const beat = (time / 545) % 1;
  page.setProperty("--glow", 1 - beat / 2);
  page.setProperty("--snow", time / 14);
  requestAnimationFrame(play);
}

requestAnimationFrame(play);
