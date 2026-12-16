function stealEgg(player) {
  if (player.online) {
    if (player.nearEgg) {
      if (player.canCarry) {
        return "Egg stolen!";
      }
      return "Hands full";
    }
    return "Get closer";
  }
  return "Log in first";
}
