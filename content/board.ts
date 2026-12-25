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
export const tall = { wide: 36.05, narrow: 457.81 };

/** The moodboard, in one run of colour: black and white, blue, green, yellow, orange, red.
 * The man in sunglasses sits right above the horse and dirt bike, same width,
 * so his jacket becomes their sky. Nothing covers the Om or the jet with Hanuman. */
export const pieces: Piece[] = [
  { name: "oakley", alt: "Someone in wraparound white sunglasses and a hooded jacket", width: 720, height: 900, wide: [0.0, 0.0, 12.33, 0], narrow: [0.0, 0.0, 56.53, 0] },
  { name: "deus", alt: "A dirt bike pulling a wheelie beside a galloping horse", width: 736, height: 440, cut: true, wide: [0.0, 14.21, 12.33, 0], narrow: [0.0, 66.06, 56.53, 0] },
  { name: "alyx", alt: "Close up of silver goggles with a snowy peak in both lenses", width: 729, height: 900, cut: true, wide: [11.57, 22.82, 10.72, -1.5], narrow: [34.32, 103.6, 36.07, -1.5] },
  { name: "tunnel", alt: "A green tunnel at night, with Snoopy waving from behind a man smoking", width: 735, height: 406, wide: [35.15, 13.66, 14.91, -1], narrow: [0.66, 225.42, 64.62, -1] },
  { name: "tiger", alt: "A tiger laughing with its eyes shut", width: 464, height: 386, wide: [64.73, 20.98, 18.12, -1], narrow: [0, 349.54, 49.37, -1] },
  { name: "f1", alt: "A red Formula 1 car spitting flame", width: 712, height: 680, wide: [81.73, 0, 17.32, 1], narrow: [0, 389.11, 38.78, 1] },
  { name: "scouter", alt: "A scouter lens full of yellow hearts", width: 564, height: 356, wide: [81.73, 15.3, 17.32, -1], narrow: [0, 424.13, 53.35, -1] },
  { name: "cowboy", alt: "See you in space, cowboy", width: 346, height: 230, wide: [81.73, 24.54, 17.32, 1.5], narrow: [49.35, 424.13, 50.65, 1.5] },
  { name: "bangles", alt: "A pencil drawing of hands in bangles", width: 568, height: 510, cut: true, wide: [12.46, 15.37, 8.95, 0], narrow: [58.27, 66.99, 39.99, 0] },
  { name: "flow", alt: "Fish, a ray and a squid swimming in a circle around the words go with the flow", width: 900, height: 894, cut: true, wide: [35.95, 0.58, 13.32, 0], narrow: [54.25, 179.61, 43.85, 0] },
  { name: "mudra", alt: "A blue hand in gyan mudra, with the words written behind it in orange", width: 900, height: 382, cut: true, wide: [49.82, 17.4, 15.2, 0], narrow: [5.0, 263.6, 90.0, 0] },
  { name: "jibon", alt: "The Bengali words ek jibon, one life, in heavy red letters", width: 661, height: 497, cut: true, wide: [66.05, 10.18, 15.48, 0], narrow: [50.63, 352.7, 46.22, 0] },
  { name: "snoopy", alt: "Snoopy holding up a photo of a snarling mouth", width: 736, height: 900, cut: true, wide: [0.18, 21.43, 11.96, 3], narrow: [0, 101.89, 39.22, 3] },
  { name: "helmet", alt: "A blue and pink Red Bull helmet", width: 900, height: 814, cut: true, wide: [21.1, 0, 15.3, -4], narrow: [0, 174.88, 58.62, -4] },
  { name: "stamp", alt: "A 50 paise stamp with a mountain and the word parvat", width: 637, height: 900, cut: true, wide: [21.53, 12.46, 14.44, 4], narrow: [70.45, 105.53, 28.79, 4] },
  { name: "edward", alt: "Edward Elric grinning", width: 838, height: 900, cut: true, wide: [49.25, 0.0, 16.35, 2], narrow: [0, 301.14, 48.39, 2] },
  { name: "weird", alt: "Too weird to live and too rare to die", width: 820, height: 670, cut: true, wide: [49.41, 22.96, 16.02, -2], narrow: [36.39, 301.14, 63.61, -2] },
  { name: "ducati", alt: "A red Ducati Panigale V4 R", width: 900, height: 511, cut: true, wide: [64.46, 0, 18.65, -3], narrow: [29.76, 387.68, 70.24, -3] },
  { name: "plate", alt: "A Red Bull Racing number plate", width: 900, height: 274, cut: true, wide: [21.39, 31.57, 14.73, -3], narrow: [3.5, 148.34, 93.0, -3] },
  { name: "jet", alt: "A Tejas fighter jet with Hanuman painted across its wings", width: 598, height: 900, cut: true, wide: [11.83, 0.16, 10.2, 5], narrow: [57.4, 1.31, 41.73, 5] },
  { name: "om", alt: "Om in thick yellow paint", width: 838, height: 896, cut: true, wide: [35.66, 21.19, 13.9, 0], narrow: [66.62, 225.79, 32.7, 0] },
];
