const byPrice = (a, b) => a.price - b.price;

function myView(list) {
  return list.toSorted(byPrice);
}
