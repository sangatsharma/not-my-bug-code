function tapLike(post) {
  if (post.isLiked) {
    post.likes -= 1;
  } else {
    post.likes += 1;
  }
  post.isLiked = !post.isLiked;
  return post.likes;
}
