function buyBtsTicket(fan) {
  if (fan.loggedIn) {
    if (fan.seats < 4) {
      if (fan.cardOk) {
        return "You're going!";
      }
      return "Max 4 seats";
    }
    return "Card failed";
  }
  return "Log in first";
}
