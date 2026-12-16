function buyBtsTicket(fan) {
  if (!fan.loggedIn) return "Log in first";
  if (fan.seats >= 4) return "Max 4 seats";
  if (!fan.cardOk) return "Card failed";

  return "You're going!";
}
