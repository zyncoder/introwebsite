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
export const tall = { wide: 42.95, narrow: 579.02 };

/** The moodboard, in one run of colour: black and white, blue, green, yellow, orange, red.
 * The man in sunglasses sits right above the horse and dirt bike, same width,
 * so his jacket becomes their sky. Nothing covers the Om or the jet with Hanuman. */
export const pieces: Piece[] = [
  { name: "oakley", alt: "Someone in wraparound white sunglasses and a hooded jacket", width: 720, height: 900, wide: [0.0, 0.0, 13.64, 0], narrow: [0.0, 0.0, 56.53, 0] },
  { name: "deus", alt: "A dirt bike pulling a wheelie beside a galloping horse", width: 736, height: 440, cut: true, wide: [0.0, 15.85, 13.64, 0], narrow: [0.0, 66.06, 56.53, 0] },
  { name: "alyx", alt: "Close up of silver goggles with a snowy peak in both lenses", width: 729, height: 900, cut: true, wide: [12.87, 28.59, 11.63, -1.5], narrow: [0, 140.36, 55.5, -1.5] },
  { name: "tunnel", alt: "A green tunnel at night, with Snoopy waving from behind a man smoking", width: 735, height: 406, wide: [39.95, 16.26, 17.63, -1], narrow: [0.66, 285.71, 64.62, -1] },
  { name: "tiger", alt: "A tiger laughing with its eyes shut", width: 464, height: 386, wide: [69.43, 11.53, 15.53, -1], narrow: [0, 453.67, 49.37, -1] },
  { name: "f1", alt: "A red Formula 1 car spitting flame", width: 712, height: 680, wide: [83.91, 0, 15.11, 1], narrow: [0, 493.24, 38.78, 1] },
  { name: "spider", alt: "Spider-Man hanging upside down, glitching into bright fragments of himself", width: 440, height: 352, moves: true, wide: [84.13, 13.41, 14.67, -1], narrow: [0, 527.58, 64.3, -1] },
  { name: "scouter", alt: "A scouter lens full of yellow hearts", width: 564, height: 356, wide: [83.91, 24.41, 15.11, -1], narrow: [60.3, 529.08, 39.7, -1] },
  { name: "cowboy", alt: "See you in space, cowboy", width: 346, height: 230, wide: [83.91, 32.91, 15.11, 1.5], narrow: [60.3, 552.64, 39.7, 1.5] },
  { name: "bangles", alt: "A pencil drawing of hands in bangles", width: 568, height: 510, cut: true, wide: [0.95, 31.56, 11.73, 0], narrow: [58.27, 66.99, 39.99, 0] },
  { name: "flow", alt: "Fish, a ray and a squid swimming in a circle around the words go with the flow", width: 900, height: 894, cut: true, wide: [40.89, 0.68, 15.75, 0], narrow: [54.25, 239.9, 43.85, 0] },
  { name: "mudra", alt: "A blue hand in gyan mudra, with the words written behind it in orange", width: 900, height: 382, cut: true, wide: [57.4, 14.12, 12.18, 0], narrow: [5.0, 323.89, 90.0, 0] },
  { name: "jibon", alt: "The Bengali words ek jibon, one life, in heavy red letters", width: 661, height: 497, cut: true, wide: [70.56, 24.34, 13.27, 0], narrow: [50.63, 456.83, 46.22, 0] },
  { name: "leica", alt: "An old silver Leica camera seen from above", width: 1000, height: 535, cut: true, wide: [0.0, 24.21, 13.64, -3], narrow: [30.44, 104.46, 69.56, -3] },
  { name: "snoopy", alt: "Snoopy holding up a photo of a snarling mouth", width: 736, height: 900, cut: true, wide: [13.38, 16.41, 10.62, 3], narrow: [0, 102.22, 34.09, 3] },
  { name: "helmet", alt: "A blue and pink Red Bull helmet", width: 900, height: 814, cut: true, wide: [23.22, 0, 18.09, -4], narrow: [0, 235.16, 58.62, -4] },
  { name: "stamp", alt: "A 50 paise stamp with a mountain and the word parvat", width: 637, height: 900, cut: true, wide: [23.74, 14.84, 17.07, 4], narrow: [54.53, 143.32, 44.3, 4] },
  { name: "edward", alt: "Edward Elric grinning", width: 838, height: 900, cut: true, wide: [56.92, 0, 13.13, 2], narrow: [53.99, 361.56, 46.01, 2] },
  { name: "gundam", alt: "The head of a Gundam in yellow and black halftone", width: 640, height: 678, cut: true, wide: [56.99, 19.67, 12.99, 2], narrow: [0, 405.56, 48.77, 2] },
  { name: "bat", alt: "The Batman emblem glowing gold as light and shadow sweep across it", width: 390, height: 292, cut: true, moves: true, wide: [57.13, 33.43, 12.72, -3], narrow: [0, 361.56, 65.99, -3] },
  { name: "weird", alt: "Too weird to live and too rare to die", width: 820, height: 670, cut: true, wide: [69.81, 0.12, 14.77, -2], narrow: [36.77, 405.56, 63.23, -2] },
  { name: "ducati", alt: "A red Ducati Panigale V4 R", width: 900, height: 511, cut: true, wide: [69.2, 33.88, 15.98, -3], narrow: [29.76, 491.81, 70.24, -3] },
  { name: "plate", alt: "A Red Bull Racing number plate", width: 900, height: 274, cut: true, wide: [23.57, 37.65, 17.41, -3], narrow: [3.5, 208.62, 93.0, -3] },
  { name: "jet", alt: "A Tejas fighter jet with Hanuman painted across its wings", width: 598, height: 900, cut: true, wide: [13.15, 0.17, 11.07, 5], narrow: [57.4, 1.31, 41.73, 5] },
  { name: "om", alt: "Om in thick yellow paint", width: 838, height: 896, cut: true, wide: [40.55, 25.39, 16.43, 0], narrow: [66.62, 286.07, 32.7, 0] },
];
