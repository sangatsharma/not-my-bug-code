// A pretend save store, so you can run the example without a real game.
// It ignores a save that comes less than 6 seconds after the last one.
const player = { coins: 250, pet: "Baby Dragon" };
let clock = 0;
let lastSave = -60;

// Moves the pretend clock forward, so you don't really have to wait.
const wait = async (seconds) => {
  clock += seconds;
};

const save = async (thing) => {
  if (clock - lastSave < 6) return `${thing} was not saved`;
  lastSave = clock;
  return `${thing} saved`;
};
