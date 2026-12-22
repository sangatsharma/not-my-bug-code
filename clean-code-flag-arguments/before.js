function tapCloseFriends(story) {
  return share(story, true);
}
function share(story, isPublic) {
  if (isPublic) {
    return "Seen by 312 followers";
  }
  return "Seen by 8 close friends";
}
