function wrappedMinutes(songs, name) {
  let total = 0;
  for (let i = 1; i < songs.length; i++) {
    if (songs[i].artist === name) {
      total += songs[i].seconds / 60;
    }
  }
  return total;
}
