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
export const tall = { wide: 44.95, narrow: 644.79 };

/** The moodboard, in one run of colour: black and white, blue, green, yellow, orange, red.
 * The man in sunglasses sits right above the horse and dirt bike, same width,
 * so his jacket becomes their sky. Nothing covers the Om or the jet with Hanuman. */
export const pieces: Piece[] = [
  { name: "oakley", alt: "Someone in wraparound white sunglasses and a hooded jacket", width: 720, height: 900, wide: [0.0, 0.0, 14.16, 0], narrow: [0.0, 0.0, 56.53, 0] },
  { name: "deus", alt: "A dirt bike pulling a wheelie beside a galloping horse", width: 736, height: 440, cut: true, wide: [0.0, 16.5, 14.16, 0], narrow: [0.0, 66.06, 56.53, 0] },
  { name: "alyx", alt: "Close up of silver goggles with a snowy peak in both lenses", width: 729, height: 900, cut: true, wide: [25.67, 10.14, 12.49, -1.5], narrow: [0, 209.12, 55.5, -1.5] },
  { name: "tunnel", alt: "A green tunnel at night, with Snoopy waving from behind a man smoking", width: 735, height: 406, wide: [37.11, 17.01, 18.42, -1], narrow: [0.66, 354.47, 64.62, -1] },
  { name: "tiger", alt: "A tiger laughing with its eyes shut", width: 464, height: 386, wide: [68.09, 12.07, 16.22, -1], narrow: [0, 519.43, 49.37, -1] },
  { name: "f1", alt: "A red Formula 1 car spitting flame", width: 712, height: 680, wide: [83.25, 0, 15.78, 1], narrow: [0, 559.0, 38.78, 1] },
  { name: "spider", alt: "Spider-Man hanging upside down, glitching into bright fragments of himself", width: 440, height: 352, moves: true, wide: [83.48, 14.04, 15.32, -1], narrow: [0, 593.34, 64.3, -1] },
  { name: "scouter", alt: "A scouter lens full of yellow hearts", width: 564, height: 356, wide: [83.25, 25.55, 15.78, -1], narrow: [60.3, 594.84, 39.7, -1] },
  { name: "cowboy", alt: "See you in space, cowboy", width: 346, height: 230, wide: [83.25, 34.46, 15.78, 1.5], narrow: [60.3, 618.4, 39.7, 1.5] },
  { name: "bangles", alt: "A pencil drawing of hands in bangles", width: 568, height: 510, cut: true, wide: [14.46, 19.62, 11.09, 0], narrow: [58.27, 66.99, 39.99, 0] },
  { name: "flow", alt: "Fish, a ray and a squid swimming in a circle around the words go with the flow", width: 900, height: 894, cut: true, wide: [38.09, 0.71, 16.45, 0], narrow: [54.25, 308.66, 43.85, 0] },
  { name: "mudra", alt: "A blue hand moving through nine yoga mudras, each one’s name in orange Hindi letters behind it", width: 900, height: 355, cut: true, moves: true, wide: [54.94, 14.74, 13.7, 0], narrow: [2.0, 391.32, 96.0, 0] },
  { name: "jibon", alt: "The Bengali words ek jibon, one life, in heavy red letters", width: 661, height: 497, cut: true, wide: [69.27, 25.48, 13.86, 0], narrow: [50.63, 522.59, 46.22, 0] },
  { name: "leica", alt: "An old silver Leica camera seen from above", width: 1000, height: 535, cut: true, wide: [0.0, 25.16, 14.16, -3], narrow: [5.0, 159.61, 90.0, -3] },
  { name: "batman", alt: "Batman as a black brush-ink silhouette with narrowed white eyes", width: 720, height: 662, cut: true, wide: [0.0, 31.94, 14.16, 0], narrow: [41.21, 103.67, 58.79, 0] },
  { name: "snoopy", alt: "Snoopy holding up a photo of a snarling mouth", width: 736, height: 900, cut: true, wide: [13.95, 30.13, 12.12, 3], narrow: [0, 101.31, 48.07, 3] },
  { name: "helmet", alt: "A blue and pink Red Bull helmet", width: 900, height: 814, cut: true, wide: [25.49, 0, 12.85, -4], narrow: [0, 303.93, 58.62, -4] },
  { name: "stamp", alt: "A 50 paise stamp with a mountain and the word parvat", width: 637, height: 900, cut: true, wide: [25.85, 24.73, 12.12, 4], narrow: [54.53, 212.09, 44.3, 4] },
  { name: "edward", alt: "Edward Elric grinning", width: 838, height: 900, cut: true, wide: [54.87, 0, 13.84, 2], narrow: [53.99, 427.33, 46.01, 2] },
  { name: "gundam", alt: "The head of a Gundam in yellow and black halftone", width: 640, height: 678, cut: true, wide: [54.94, 20.36, 13.7, 2], narrow: [0, 471.32, 48.77, 2] },
  { name: "bat", alt: "The Batman emblem glowing gold as light and shadow sweep across it", width: 390, height: 292, cut: true, moves: true, wide: [55.09, 34.91, 13.41, -3], narrow: [0, 427.33, 65.99, -3] },
  { name: "weird", alt: "Too weird to live and too rare to die", width: 820, height: 670, cut: true, wide: [68.48, 0.13, 15.43, -2], narrow: [36.77, 471.32, 63.23, -2] },
  { name: "ducati", alt: "A red Ducati Panigale V4 R", width: 900, height: 511, cut: true, wide: [67.85, 35.48, 16.69, -3], narrow: [29.76, 557.58, 70.24, -3] },
  { name: "plate", alt: "A Red Bull Racing number plate", width: 900, height: 274, cut: true, wide: [25.73, 41.19, 12.37, -3], narrow: [3.5, 277.39, 93.0, -3] },
  { name: "jet", alt: "A Tejas fighter jet with Hanuman painted across its wings", width: 598, height: 900, cut: true, wide: [13.69, 0.19, 12.64, 5], narrow: [57.4, 1.31, 41.73, 5] },
  { name: "om", alt: "Om in thick yellow paint", width: 838, height: 896, cut: true, wide: [37.73, 26.6, 17.16, 0], narrow: [66.62, 354.84, 32.7, 0] },
];
