function canWatchNetflix(user) {
  if (user.paid || user.onTrial
    && user.screens < 2
    && user.age >= 18) {
    return "Now playing";
  }
  return "You can't watch this";
}
