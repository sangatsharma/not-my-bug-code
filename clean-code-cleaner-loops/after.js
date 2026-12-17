function wrappedMinutes(songs, name) {
  return songs
    .filter((song) => song.artist === name)
    .map((song) => song.seconds / 60)
    .reduce((sum, mins) => sum + mins, 0);
}
