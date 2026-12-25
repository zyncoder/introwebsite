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
export const tall = { wide: 36.11, narrow: 455.36 };

/** The moodboard, in one run of colour: black and white, blue, green, yellow, orange, red.
 * Nothing covers the Om or the jet with Hanuman. */
export const pieces: Piece[] = [
  { name: "oakley", alt: "Someone in wraparound white sunglasses and a hooded jacket", width: 720, height: 900, wide: [0, 0, 11.58, -1], narrow: [25.15, 0, 32.27, -1] },
  { name: "deus", alt: "A dirt bike pulling a wheelie beside a galloping horse", width: 736, height: 440, cut: true, wide: [10.48, 16.39, 11.7, 0], narrow: [30.15, 37.98, 69.85, 0] },
  { name: "alyx", alt: "Close up of silver goggles with a snowy peak in both lenses", width: 729, height: 900, cut: true, wide: [10.48, 21.67, 11.7, -1.5], narrow: [0, 77.62, 55.5, -1.5] },
  { name: "tunnel", alt: "A green tunnel at night, with Snoopy waving from behind a man smoking", width: 735, height: 406, wide: [35.05, 13.68, 14.93, -1], narrow: [0.66, 222.97, 64.62, -1] },
  { name: "tiger", alt: "A tiger laughing with its eyes shut", width: 464, height: 386, wide: [64.67, 21.01, 18.15, -1], narrow: [0, 347.09, 49.37, -1] },
  { name: "f1", alt: "A red Formula 1 car spitting flame", width: 712, height: 680, wide: [81.71, 0, 17.35, 1], narrow: [0, 386.66, 38.78, 1] },
  { name: "scouter", alt: "A scouter lens full of yellow hearts", width: 564, height: 356, wide: [81.71, 15.33, 17.35, -1], narrow: [0, 421.69, 53.35, -1] },
  { name: "cowboy", alt: "See you in space, cowboy", width: 346, height: 230, wide: [81.71, 24.58, 17.35, 1.5], narrow: [49.35, 421.69, 50.65, 1.5] },
  { name: "bangles", alt: "A pencil drawing of hands in bangles", width: 568, height: 510, cut: true, wide: [0.45, 13.86, 10.35, 0], narrow: [58.53, 1.55, 39.74, 0] },
  { name: "flow", alt: "Fish, a ray and a squid swimming in a circle around the words go with the flow", width: 900, height: 894, cut: true, wide: [35.85, 0.58, 13.34, 0], narrow: [54.25, 177.16, 43.85, 0] },
  { name: "mudra", alt: "A blue hand in gyan mudra, with the words written behind it in orange", width: 900, height: 382, cut: true, wide: [49.74, 17.43, 15.23, 0], narrow: [5.0, 261.15, 90.0, 0] },
  { name: "jibon", alt: "The Bengali words ek jibon, one life, in heavy red letters", width: 661, height: 497, cut: true, wide: [65.99, 10.2, 15.51, 0], narrow: [50.63, 350.25, 46.22, 0] },
  { name: "snoopy", alt: "Snoopy holding up a photo of a snarling mouth", width: 736, height: 900, cut: true, wide: [0, 20.57, 12.71, 3], narrow: [0, 36.38, 36.78, 3] },
  { name: "helmet", alt: "A blue and pink Red Bull helmet", width: 900, height: 814, cut: true, wide: [20.97, 0, 15.33, -4], narrow: [0, 172.43, 58.62, -4] },
  { name: "stamp", alt: "A 50 paise stamp with a mountain and the word parvat", width: 637, height: 900, cut: true, wide: [21.41, 12.48, 14.46, 4], narrow: [54.53, 80.59, 44.3, 4] },
  { name: "edward", alt: "Edward Elric grinning", width: 838, height: 900, cut: true, wide: [49.16, 0.0, 16.37, 2], narrow: [0, 298.69, 48.39, 2] },
  { name: "weird", alt: "Too weird to live and too rare to die", width: 820, height: 670, cut: true, wide: [49.33, 23.0, 16.05, -2], narrow: [36.39, 298.69, 63.61, -2] },
  { name: "ducati", alt: "A red Ducati Panigale V4 R", width: 900, height: 511, cut: true, wide: [64.41, 0, 18.68, -3], narrow: [29.76, 385.24, 70.24, -3] },
  { name: "plate", alt: "A Red Bull Racing number plate", width: 900, height: 274, cut: true, wide: [21.26, 31.62, 14.75, -3], narrow: [3.5, 145.89, 93.0, -3] },
  { name: "jet", alt: "A Tejas fighter jet with Hanuman painted across its wings", width: 598, height: 900, cut: true, wide: [10.76, 0.17, 11.13, 5], narrow: [0.52, 0.78, 24.74, 5] },
  { name: "om", alt: "Om in thick yellow paint", width: 838, height: 896, cut: true, wide: [35.56, 21.23, 13.92, 0], narrow: [66.62, 223.34, 32.7, 0] },
];
