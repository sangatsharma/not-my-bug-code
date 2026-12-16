function checkout(cart, card) {
  let dollars = 0;
  for (const item of cart) {
    dollars += item.price * item.quantity;
  }
  const shipping = dollars > 50 ? 0 : 599;
  return card.charge(dollars + shipping);
}
