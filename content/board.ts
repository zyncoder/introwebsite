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
export const tall = { wide: 39.44, narrow: 496.92 };

/** The moodboard, in one run of colour: black and white, blue, green, yellow, orange, red.
 * The man in sunglasses sits right above the horse and dirt bike, same width,
 * so his jacket becomes their sky. Nothing covers the Om or the jet with Hanuman. */
export const pieces: Piece[] = [
  { name: "oakley", alt: "Someone in wraparound white sunglasses and a hooded jacket", width: 720, height: 900, wide: [0.0, 0.0, 13.43, 0], narrow: [0.0, 0.0, 56.53, 0] },
  { name: "deus", alt: "A dirt bike pulling a wheelie beside a galloping horse", width: 736, height: 440, cut: true, wide: [0.0, 15.59, 13.43, 0], narrow: [0.0, 66.06, 56.53, 0] },
  { name: "alyx", alt: "Close up of silver goggles with a snowy peak in both lenses", width: 729, height: 900, cut: true, wide: [12.66, 25.02, 11.68, -1.5], narrow: [34.32, 103.6, 36.07, -1.5] },
  { name: "tunnel", alt: "A green tunnel at night, with Snoopy waving from behind a man smoking", width: 735, height: 406, wide: [38.46, 14.93, 16.24, -1], narrow: [0.66, 225.42, 64.62, -1] },
  { name: "tiger", alt: "A tiger laughing with its eyes shut", width: 464, height: 386, wide: [66.43, 23.01, 19.74, -1], narrow: [48.47, 347.22, 51.53, -1] },
  { name: "f1", alt: "A red Formula 1 car spitting flame", width: 712, height: 680, wide: [85.08, 0, 13.92, 1], narrow: [54.19, 388.42, 45.81, 1] },
  { name: "spider", alt: "Spider-Man hanging upside down, glitching into bright fragments of himself", width: 440, height: 352, moves: true, wide: [85.28, 12.31, 13.52, -1], narrow: [0, 430.67, 43.17, -1] },
  { name: "scouter", alt: "A scouter lens full of yellow hearts", width: 564, height: 356, wide: [85.08, 22.39, 13.92, -1], narrow: [0, 463.24, 53.35, -1] },
  { name: "cowboy", alt: "See you in space, cowboy", width: 346, height: 230, wide: [85.08, 30.18, 13.92, 1.5], narrow: [49.35, 463.24, 50.65, 1.5] },
  { name: "bangles", alt: "A pencil drawing of hands in bangles", width: 568, height: 510, cut: true, wide: [13.62, 16.82, 9.75, 0], narrow: [58.27, 66.99, 39.99, 0] },
  { name: "flow", alt: "Fish, a ray and a squid swimming in a circle around the words go with the flow", width: 900, height: 894, cut: true, wide: [39.32, 0.63, 14.51, 0], narrow: [54.25, 179.61, 43.85, 0] },
  { name: "mudra", alt: "A blue hand in gyan mudra, with the words written behind it in orange", width: 900, height: 382, cut: true, wide: [54.33, 14.1, 12.52, 0], narrow: [5.0, 263.6, 90.0, 0] },
  { name: "jibon", alt: "The Bengali words ek jibon, one life, in heavy red letters", width: 661, height: 497, cut: true, wide: [67.87, 11.15, 16.87, 0], narrow: [3.36, 391.79, 49.24, 0] },
  { name: "snoopy", alt: "Snoopy holding up a photo of a snarling mouth", width: 736, height: 900, cut: true, wide: [0.2, 23.51, 13.03, 3], narrow: [0, 101.89, 39.22, 3] },
  { name: "helmet", alt: "A blue and pink Red Bull helmet", width: 900, height: 814, cut: true, wide: [23.09, 0, 16.67, -4], narrow: [0, 174.88, 58.62, -4] },
  { name: "stamp", alt: "A 50 paise stamp with a mountain and the word parvat", width: 637, height: 900, cut: true, wide: [23.57, 13.63, 15.73, 4], narrow: [70.45, 105.53, 28.79, 4] },
  { name: "edward", alt: "Edward Elric grinning", width: 838, height: 900, cut: true, wide: [53.86, 0.0, 13.46, 2], narrow: [53.99, 301.28, 46.01, 2] },
  { name: "bat", alt: "The Batman emblem glowing gold as light and shadow sweep across it", width: 390, height: 292, cut: true, moves: true, wide: [54.13, 19.52, 12.92, -3], narrow: [0, 301.28, 65.99, -3] },
  { name: "weird", alt: "Too weird to live and too rare to die", width: 820, height: 670, cut: true, wide: [54.0, 28.55, 13.19, -2], narrow: [0, 345.57, 56.5, -2] },
  { name: "ducati", alt: "A red Ducati Panigale V4 R", width: 900, height: 511, cut: true, wide: [66.14, 0, 20.32, -3], narrow: [34.49, 429.34, 65.51, -3] },
  { name: "plate", alt: "A Red Bull Racing number plate", width: 900, height: 274, cut: true, wide: [23.41, 34.55, 16.04, -3], narrow: [3.5, 148.34, 93.0, -3] },
  { name: "jet", alt: "A Tejas fighter jet with Hanuman painted across its wings", width: 598, height: 900, cut: true, wide: [12.94, 0.17, 11.11, 5], narrow: [57.4, 1.31, 41.73, 5] },
  { name: "om", alt: "Om in thick yellow paint", width: 838, height: 896, cut: true, wide: [39.01, 23.25, 15.14, 0], narrow: [66.62, 225.79, 32.7, 0] },
];
