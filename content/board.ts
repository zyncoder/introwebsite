/** A picture on the moodboard, from public/wall/board. */
export type Piece = {
  name: string;
  alt: string;
  width: number;
  height: number;
  /** Cut out of its background, rather than a whole photo. */
  cut?: true;
  /** Left, top and width in hundredths of the board's width, then the tilt in degrees: on wide screens, then on phones. */
  wide: [number, number, number, number];
  narrow: [number, number, number, number];
};

/** How tall the board is, in hundredths of its width. */
export const tall = { wide: 67.27, narrow: 444.08 };

/** The moodboard, in one run of colour: black and white, blue, green, yellow, orange, red.
 * The Om and the jet with Hanuman stay at the top, uncovered. */
export const pieces: Piece[] = [
  { name: "oakley", alt: "Someone in wraparound white sunglasses and a hooded jacket", width: 720, height: 900, wide: [0, 0, 17.93, -1], narrow: [0, 113.48, 33.65, -1] },
  { name: "deus", alt: "A dirt bike pulling a wheelie beside a galloping horse", width: 736, height: 440, cut: true, wide: [0, 21.0, 17.93, 0], narrow: [29.65, 113.48, 70.35, 0] },
  { name: "alyx", alt: "Close up of silver goggles with a snowy peak in both lenses", width: 729, height: 900, cut: true, wide: [16.57, 21.84, 15.96, -1.5], narrow: [0, 153.41, 55.5, -1.5] },
  { name: "tunnel", alt: "A green tunnel at night, with Snoopy waving from behind a man smoking", width: 735, height: 406, wide: [31.41, 56.11, 20.22, -1], narrow: [0.66, 298.76, 64.72, -1] },
  { name: "tiger", alt: "A tiger laughing with its eyes shut", width: 464, height: 386, wide: [50.35, 45.54, 26.13, -1], narrow: [48.47, 334.05, 51.53, -1] },
  { name: "f1", alt: "A red Formula 1 car spitting flame", width: 712, height: 680, wide: [74.76, 12.96, 25.24, 1], narrow: [0, 375.38, 38.78, 1] },
  { name: "scouter", alt: "A scouter lens full of yellow hearts", width: 564, height: 356, wide: [74.76, 35.88, 25.24, -1], narrow: [0, 410.41, 53.35, -1] },
  { name: "cowboy", alt: "See you in space, cowboy", width: 346, height: 230, wide: [74.76, 50.49, 25.24, 1.5], narrow: [49.35, 410.41, 50.65, 1.5] },
  { name: "bangles", alt: "A pencil drawing of hands in bangles", width: 568, height: 510, cut: true, wide: [0.7, 31.59, 16.01, 0], narrow: [44.65, 64.58, 53.05, 0] },
  { name: "flow", alt: "Fish, a ray and a squid swimming in a circle around the words go with the flow", width: 900, height: 894, cut: true, wide: [32.49, 38.32, 18.06, 0], narrow: [54.25, 252.95, 43.85, 0] },
  { name: "snoopy", alt: "Snoopy holding up a photo of a snarling mouth", width: 736, height: 900, cut: true, wide: [0, 43.22, 19.67, 3], narrow: [0, 59.4, 47.42, 3] },
  { name: "stamp", alt: "A 50 paise stamp with a mountain and the word parvat", width: 637, height: 900, cut: true, wide: [16.96, 39.88, 15.19, 4], narrow: [54.53, 156.37, 44.3, 4] },
  { name: "helmet", alt: "A blue and pink Red Bull helmet", width: 900, height: 814, cut: true, wide: [31.31, 20.83, 20.41, -4], narrow: [0, 248.22, 58.62, -4] },
  { name: "edward", alt: "Edward Elric grinning", width: 838, height: 900, cut: true, wide: [49.08, 0, 28.66, 2], narrow: [61.96, 296.21, 38.04, 2] },
  { name: "weird", alt: "Too weird to live and too rare to die", width: 820, height: 670, cut: true, wide: [51.11, 25.35, 24.61, -2], narrow: [0, 332.4, 56.5, -2] },
  { name: "ducati", alt: "A red Ducati Panigale V4 R", width: 900, height: 511, cut: true, wide: [72.31, 0, 27.69, -3], narrow: [29.76, 373.96, 70.24, -3] },
  { name: "plate", alt: "A Red Bull Racing number plate", width: 900, height: 274, cut: true, wide: [16.49, 61.96, 16.12, -3], narrow: [3.5, 221.68, 93.0, -3] },
  { name: "jet", alt: "A Tejas fighter jet with Hanuman painted across its wings", width: 598, height: 900, cut: true, wide: [16.96, 0.23, 15.19, 5], narrow: [59.71, 1.88, 39.04, 5] },
  { name: "om", alt: "Om in thick yellow paint", width: 838, height: 896, cut: true, wide: [32.68, 1.05, 17.66, 0], narrow: [3.51, 3.75, 51.45, 0] },
];
