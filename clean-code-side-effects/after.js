function getScore(user) {
  return user.wins * 10;
}
function endDay(user) {
  if (!user.solved) user.streak = 0;
}
function showStats(user) {
  const points = getScore(user);
  return points + " pts, streak "
    + user.streak;
}
