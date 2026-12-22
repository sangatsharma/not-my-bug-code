function logWorkout(user, today) {
  // update the streak
  const kept = today - user.lastDay === 1;
  user.streak = kept ? user.streak + 1 : 1;
  user.lastDay = today;

  // ... badges, stats, sync: in a real app, 40 lines ...

  // remind them tomorrow
  user.lastDay = today + 1;
}
