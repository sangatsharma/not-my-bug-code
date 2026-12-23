function tapBook() {
  return book({ dropoff: "Airport",
    pickup: "Home", car: "XL",
    seats: 4, pet: true });
}
function book({ pickup, dropoff,
    car, seats, pet }) {
  return "Driver to " + pickup;
}
