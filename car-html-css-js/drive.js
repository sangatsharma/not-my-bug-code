const page = document.body.style;

function drive(time) {
  page.setProperty("--x", time / 2);
  requestAnimationFrame(drive);
}

requestAnimationFrame(drive);
