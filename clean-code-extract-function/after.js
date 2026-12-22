function logWorkout(user, today) {
  updateStreak(user, today);
  setReminder(user, today);
}

function updateStreak(user, today) {
  const kept = today - user.lastDay === 1;
  user.streak = kept ? user.streak + 1 : 1;
  user.lastDay = today;
}

function setReminder(user, today) {
  user.remindOn = today + 1;
}
