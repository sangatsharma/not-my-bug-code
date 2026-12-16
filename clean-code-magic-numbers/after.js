const HELI_STARS = 6;
const HIDE_MINUTES = 5;

function gta6Wanted(stars, minutesHidden) {
  const left = HIDE_MINUTES - minutesHidden;
  if (stars < HELI_STARS || left <= 0) {
    return "No helicopter";
  }
  return `Helicopter for ${left} minutes`;
}
