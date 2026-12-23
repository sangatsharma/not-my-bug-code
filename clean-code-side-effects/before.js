function getScore(user) {
  if (!user.solved) user.streak = 0;
  return user.wins * 10;
}
function showStats(user) {
  const points = getScore(user);
  return points + " pts, streak "
    + user.streak;
}
