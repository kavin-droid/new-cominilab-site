// Animoos (owner, 2026-12-17): the letters card game, from the hand-off page Animoos.zip. The pictures it carried inside
// its scripts are files in public/lab/animoos now; the rounds are as they were.
export const ART = "/lab/animoos";

/** left, top, right, bottom of a tap area, as a share of the card */
export type Box = [number, number, number, number];
export type MeetCard = {
  letter: string;
  img: string;
  animal: { name: string; boxes: Box[] };
  object: { name: string; boxes: Box[] };
  say: string;
  shape: string;
};
export const MEET: MeetCard[] = [
  {
    letter: "A",
    img: `${ART}/meet-a.webp`,
    animal: { name: "Ant", boxes: [[0.08, 0.4, 0.33, 0.85], [0.5, 0.4, 0.82, 0.85]] },
    object: { name: "Apple", boxes: [[0.38, 0.47, 0.6, 0.65]] },
    say: "Ant and apple both start with /a/.",
    shape: "The ants make an A!",
  },
  {
    letter: "D",
    img: `${ART}/meet-d.webp`,
    animal: { name: "Dinosaur", boxes: [[0.23, 0.42, 0.82, 0.81], [0.23, 0.19, 0.49, 0.41]] },
    object: { name: "Dosa", boxes: [[0.355, 0.315, 0.64, 0.438]] },
    say: "Dinosaur and dosa both start with /d/.",
    shape: "The dinosaur is shaped like D!",
  },
  {
    letter: "P",
    img: `${ART}/meet-p.webp`,
    animal: { name: "Penguin", boxes: [[0.21, 0.19, 0.56, 0.8]] },
    object: { name: "Popcorn", boxes: [[0.47, 0.34, 0.7, 0.54]] },
    say: "Penguin and popcorn both start with /p/.",
    shape: "The penguin is shaped like P!",
  },
];

/** Animoo Ditto: each card is one picture with six things on it, two across and three down, read left to right.
 *  `match` is the place (0 to 5) of the one that has a partner on the other card. */
export type DittoCard = { img: string; names: string[]; match: number };
const ditto = (n: number, names: string, match: number): DittoCard => ({ img: `${ART}/ditto-${n}.webp`, names: names.split(" "), match });
export const DITTO: { say: string; cards: [DittoCard, DittoCard] }[] = [
  { say: "S … snake!", cards: [ditto(19, "Tiger S Kangaroo P F Quail", 1), ditto(21, "Vulture Monkey H Snake U R", 3)] },
  { say: "E … elephant!", cards: [ditto(5, "R Whale B Fish E Cat", 4), ditto(7, "Yak T D Horse Elephant G", 4)] },
  { say: "Octopus … octopus!", cards: [ditto(17, "Q Iguana D Octopus N Kangaroo", 3), ditto(23, "T Umpire W X-ray J Octopus", 5)] },
  { say: "X and X!", cards: [ditto(1, "Snake A X Yak Butterfly N", 2), ditto(11, "Iguana X Lion Cat H K", 1)] },
];

/** Ditto Ditto: a picture on one card, the letter or letters its name starts with on the other */
export type WordItem = { pic?: string; text?: string; match?: boolean };
export const WORDS: { say: string; cards: [WordItem[], WordItem[]] }[] = [
  {
    say: "r as in rainbow!",
    cards: [
      [{ pic: "chair" }, { pic: "kite" }, { pic: "blocks" }, { pic: "pig" }, { text: "j" }, { pic: "swing" }, { text: "r", match: true }],
      [{ pic: "hat" }, { pic: "plug" }, { pic: "rainbow", match: true }, { text: "sh" }, { pic: "grapes" }, { pic: "glove" }, { text: "x" }],
    ],
  },
  {
    say: "ch as in cheese!",
    cards: [
      [{ text: "pl" }, { pic: "spoon" }, { pic: "cheese", match: true }, { pic: "zebra" }, { text: "v" }, { text: "fr" }, { text: "tr" }, { text: "o" }],
      [{ text: "wh" }, { pic: "printer" }, { text: "sl" }, { text: "l" }, { pic: "sun" }, { text: "ch", match: true }, { text: "cl" }, { pic: "thumb" }],
    ],
  },
  {
    say: "tr as in train!",
    cards: [
      [{ pic: "clock" }, { pic: "queen" }, { text: "cr" }, { pic: "ant" }, { text: "gl" }, { text: "tr", match: true }, { text: "y" }],
      [{ pic: "sun" }, { text: "wh" }, { pic: "twins" }, { pic: "train", match: true }, { pic: "ball" }, { text: "g" }, { text: "bl" }, { text: "n" }],
    ],
  },
  {
    say: "w as in watermelon!",
    cards: [
      [{ text: "gr" }, { pic: "snail" }, { text: "cr" }, { text: "fr" }, { pic: "leaf" }, { text: "w", match: true }, { pic: "mango" }, { text: "b" }],
      [{ text: "sm" }, { pic: "photos" }, { text: "k" }, { text: "cl" }, { text: "z" }, { pic: "watermelon", match: true }, { pic: "sun" }, { pic: "elephant" }],
    ],
  },
];
