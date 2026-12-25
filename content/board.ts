/** A picture on the moodboard, from public/wall/board. */
export type Piece = {
  name: string;
  alt: string;
  width: number;
  height: number;
  /** Cut out of its background, rather than a whole photo. */
  cut?: true;
  /** Animated. Needs a still version too, named with -still, for people who turn animations off. */
  moves?: true;
  /** Left, top and width in hundredths of the board's width, then the tilt in degrees: on wide screens, then on phones. */
  wide: [number, number, number, number];
  narrow: [number, number, number, number];
};

/** How tall the board is, in hundredths of its width. */
export const tall = { wide: 45.11, narrow: 647.32 };

/** The moodboard, in one run of colour: black and white, blue, green, yellow, orange, red.
 * The man in sunglasses sits right above the horse and dirt bike, same width,
 * so his jacket becomes their sky. Nothing covers the Om or the jet with Hanuman. */
export const pieces: Piece[] = [
  { name: "oakley", alt: "Someone in wraparound white sunglasses and a hooded jacket", width: 720, height: 900, wide: [0.0, 0.0, 13.87, 0], narrow: [0.0, 0.0, 56.53, 0] },
  { name: "deus", alt: "A dirt bike pulling a wheelie beside a galloping horse", width: 736, height: 440, cut: true, wide: [0.0, 16.13, 13.87, 0], narrow: [0.0, 66.06, 56.53, 0] },
  { name: "alyx", alt: "Close up of silver goggles with a snowy peak in both lenses", width: 729, height: 900, cut: true, wide: [25.42, 10.18, 12.53, -1.5], narrow: [0, 211.65, 55.5, -1.5] },
  { name: "tunnel", alt: "A green tunnel at night, with Snoopy waving from behind a man smoking", width: 735, height: 406, wide: [36.9, 17.07, 18.48, -1], narrow: [0.66, 357.0, 64.62, -1] },
  { name: "tiger", alt: "A tiger laughing with its eyes shut", width: 464, height: 386, wide: [67.99, 12.11, 16.28, -1], narrow: [0, 521.96, 49.37, -1] },
  { name: "f1", alt: "A red Formula 1 car spitting flame", width: 712, height: 680, wide: [83.19, 0, 15.84, 1], narrow: [0, 561.53, 38.78, 1] },
  { name: "spider", alt: "Spider-Man hanging upside down, glitching into bright fragments of himself", width: 440, height: 352, moves: true, wide: [83.43, 14.08, 15.37, -1], narrow: [0, 595.87, 64.3, -1] },
  { name: "scouter", alt: "A scouter lens full of yellow hearts", width: 564, height: 356, wide: [83.19, 25.64, 15.84, -1], narrow: [60.3, 597.37, 39.7, -1] },
  { name: "cowboy", alt: "See you in space, cowboy", width: 346, height: 230, wide: [83.19, 34.58, 15.84, 1.5], narrow: [60.3, 620.93, 39.7, 1.5] },
  { name: "bangles", alt: "A pencil drawing of hands in bangles", width: 568, height: 510, cut: true, wide: [14.17, 19.68, 11.13, 0], narrow: [58.27, 66.99, 39.99, 0] },
  { name: "flow", alt: "Fish, a ray and a squid swimming in a circle around the words go with the flow", width: 900, height: 894, cut: true, wide: [37.89, 0.71, 16.5, 0], narrow: [54.25, 311.19, 43.85, 0] },
  { name: "mudra", alt: "A blue hand moving through nine yoga mudras, each one’s name in orange Hindi letters behind it", width: 900, height: 355, cut: true, moves: true, wide: [54.79, 14.79, 13.74, 0], narrow: [2.0, 393.85, 96.0, 0] },
  { name: "jibon", alt: "The Bengali words ek jibon, one life, in heavy red letters", width: 661, height: 497, cut: true, wide: [69.17, 25.57, 13.91, 0], narrow: [50.63, 525.12, 46.22, 0] },
  { name: "leica", alt: "An old silver Leica camera seen from above", width: 1000, height: 535, cut: true, wide: [0.0, 24.47, 13.87, -3], narrow: [5.0, 162.14, 90.0, -3] },
  { name: "batman", alt: "Batman in black brush ink: a red Joker smile is painted across his face, bats burst out and the word ha fills the frame", width: 440, height: 440, cut: true, moves: true, wide: [0.21, 31.65, 13.45, 0], narrow: [45.81, 105.28, 53.36, 0] },
  { name: "snoopy", alt: "Snoopy holding up a photo of a snarling mouth", width: 736, height: 900, cut: true, wide: [13.65, 30.24, 12.16, 3], narrow: [0, 101.16, 50.39, 3] },
  { name: "helmet", alt: "A blue and pink Red Bull helmet", width: 900, height: 814, cut: true, wide: [25.24, 0, 12.89, -4], narrow: [0, 306.46, 58.62, -4] },
  { name: "stamp", alt: "A 50 paise stamp with a mountain and the word parvat", width: 637, height: 900, cut: true, wide: [25.6, 24.82, 12.16, 4], narrow: [54.53, 214.62, 44.3, 4] },
  { name: "edward", alt: "Edward Elric grinning", width: 838, height: 900, cut: true, wide: [54.72, 0, 13.89, 2], narrow: [53.99, 429.86, 46.01, 2] },
  { name: "gundam", alt: "The head of a Gundam in yellow and black halftone", width: 640, height: 678, cut: true, wide: [54.79, 20.43, 13.74, 2], narrow: [0, 473.85, 48.77, 2] },
  { name: "bat", alt: "The Batman emblem glowing gold as light and shadow sweep across it", width: 390, height: 292, cut: true, moves: true, wide: [54.94, 35.03, 13.46, -3], narrow: [0, 429.86, 65.99, -3] },
  { name: "weird", alt: "Too weird to live and too rare to die", width: 820, height: 670, cut: true, wide: [68.38, 0.13, 15.49, -2], narrow: [36.77, 473.85, 63.23, -2] },
  { name: "ducati", alt: "A red Ducati Panigale V4 R", width: 900, height: 511, cut: true, wide: [67.75, 35.6, 16.75, -3], narrow: [29.76, 560.11, 70.24, -3] },
  { name: "plate", alt: "A Red Bull Racing number plate", width: 900, height: 274, cut: true, wide: [25.48, 41.33, 12.41, -3], narrow: [3.5, 279.92, 93.0, -3] },
  { name: "jet", alt: "A Tejas fighter jet with Hanuman painted across its wings", width: 598, height: 900, cut: true, wide: [13.4, 0.19, 12.68, 5], narrow: [57.4, 1.31, 41.73, 5] },
  { name: "om", alt: "Om in thick yellow paint", width: 838, height: 896, cut: true, wide: [37.53, 26.7, 17.22, 0], narrow: [66.62, 357.37, 32.7, 0] },
];
