function tapLike(post) {
  if (!post.unliked) {
    post.likes += 1;
  } else {
    post.likes -= 1;
  }
  post.unliked = !post.unliked;
  return post.likes;
}
