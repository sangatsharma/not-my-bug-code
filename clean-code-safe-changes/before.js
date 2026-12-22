const byPrice = (a, b) => a.price - b.price;

function myView(list) {
  const sorted = list;
  sorted.sort(byPrice);
  return sorted;
}
