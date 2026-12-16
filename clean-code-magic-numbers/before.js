function gta6Wanted(stars, minutesHidden) {
  const left = 5 - minutesHidden;
  if (stars < 5 || left <= 0) {
    return "No helicopter";
  }
  return `Helicopter for ${left} minutes`;
}
