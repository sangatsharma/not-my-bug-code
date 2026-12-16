function checkout(cart, card) {
  let cents = 0;
  for (const item of cart) {
    cents += item.price * item.quantity;
  }
  const dollars = cents / 100;
  const shipping = dollars > 50 ? 0 : 599;
  return card.charge(cents + shipping);
}
