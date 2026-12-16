async function saveRobloxPet(player) {
  await save(player.coins);
  // Saves under 6s apart get ignored
  await wait(6);
  return save(player.pet);
}
