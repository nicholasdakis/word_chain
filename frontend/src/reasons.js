export const REASON_TEXT = {
  invalid_word: "Not a valid word.",
  already_used: "Word already used.",
  wrong_starting_letter: "Wrong starting letter.",
  not_your_turn: "It is not your turn.",
  not_enough_players: "Waiting for another player to join.",
};

export function reasonToText(reason) {
  return REASON_TEXT[reason] ?? "Something went wrong.";
}