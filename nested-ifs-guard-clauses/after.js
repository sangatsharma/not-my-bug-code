function stealEgg(player) {
  if (!player.online) return "Log in first";
  if (!player.nearEgg) return "Get closer";
  if (!player.canCarry) return "Hands full";

  return "Egg stolen!";
}
