function canWatchNetflix(user) {
  const isAdult = user.age >= 18;
  const screenFree = user.screens < 2;
  const hasPlan = user.paid || user.onTrial;

  if (hasPlan && screenFree && isAdult) {
    return "Now playing";
  }
  return "You can't watch this";
}
