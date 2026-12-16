async function saveRobloxPet(player) {
  await save(player.coins);
  // wait 6 seconds
  await wait(6);
  // save the pet
  return save(player.pet);
}
