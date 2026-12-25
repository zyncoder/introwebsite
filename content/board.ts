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
export const tall = { wide: 73.37, narrow: 420.78 };

/** The moodboard, in one run of colour: black and white, blue, green, yellow, orange, red. */
export const pieces: Piece[] = [
  { name: "oakley", alt: "Someone in wraparound white sunglasses and a hooded jacket", width: 720, height: 900, wide: [0, 0, 19.51, -1], narrow: [0, 50.96, 33.65, -1] },
  { name: "deus", alt: "A dirt bike pulling a wheelie beside a galloping horse", width: 736, height: 440, cut: true, wide: [0, 22.91, 19.51, 0], narrow: [29.65, 50.96, 70.35, 0] },
  { name: "alyx", alt: "Close up of silver goggles with a snowy peak in both lenses", width: 729, height: 900, cut: true, wide: [18.09, 0, 17.37, -1.5], narrow: [0, 91.3, 38.6, -1.5] },
  { name: "tunnel", alt: "A green tunnel at night, with Snoopy waving from behind a man smoking", width: 735, height: 406, wide: [34.29, 39.16, 22.0, -1], narrow: [0, 215.1, 68.57, -1] },
  { name: "tiger", alt: "A tiger laughing with its eyes shut", width: 464, height: 386, wide: [55.09, 34.28, 19.12, -1], narrow: [48.47, 310.75, 51.53, -1] },
  { name: "shoes", alt: "Feet up on a desk in striped suede trainers", width: 679, height: 900, wide: [55.09, 48.02, 19.12, 1], narrow: [53.45, 251.06, 46.55, 1] },
  { name: "f1", alt: "A red Formula 1 car spitting flame", width: 712, height: 680, wide: [72.53, 14.16, 27.47, 1], narrow: [0, 352.08, 38.78, 1] },
  { name: "scouter", alt: "A scouter lens full of yellow hearts", width: 564, height: 356, wide: [72.53, 39.16, 27.47, -1], narrow: [0, 387.11, 53.35, -1] },
  { name: "cowboy", alt: "See you in space, cowboy", width: 346, height: 230, wide: [72.53, 55.11, 27.47, 1.5], narrow: [49.35, 387.11, 50.65, 1.5] },
  { name: "bangles", alt: "A pencil drawing of hands in bangles", width: 568, height: 510, cut: true, wide: [0.76, 34.48, 17.43, 0], narrow: [44.65, 2.07, 53.05, 0] },
  { name: "flow", alt: "Fish, a ray and a squid swimming in a circle around the words go with the flow", width: 900, height: 894, cut: true, wide: [35.46, 19.57, 19.65, 0], narrow: [54.25, 170.38, 43.85, 0] },
  { name: "snoopy", alt: "Snoopy holding up a photo of a snarling mouth", width: 736, height: 900, cut: true, wide: [0, 47.2, 21.4, 3], narrow: [0, 0, 47.42, 3] },
  { name: "stamp", alt: "A 50 paise stamp with a mountain and the word parvat", width: 637, height: 900, cut: true, wide: [17.24, 18.67, 19.06, 4], narrow: [37.93, 93.36, 30.81, 4] },
  { name: "jet", alt: "A Tejas fighter jet with Hanuman painted across its wings", width: 598, height: 900, cut: true, wide: [17.24, 41.8, 19.06, 5], narrow: [68.03, 91.07, 31.97, 5] },
  { name: "helmet", alt: "A blue and pink Red Bull helmet", width: 900, height: 814, cut: true, wide: [33.22, 0, 24.14, -4], narrow: [0, 165.64, 58.62, -4] },
  { name: "om", alt: "Om in thick yellow paint", width: 838, height: 896, cut: true, wide: [33.22, 47.56, 24.14, 5], narrow: [61.85, 213.64, 38.15, 5] },
  { name: "edward", alt: "Edward Elric grinning", width: 838, height: 900, cut: true, wide: [54.16, 0, 20.98, 2], narrow: [0, 248.69, 61.87, 2] },
  { name: "weird", alt: "Too weird to live and too rare to die", width: 820, height: 670, cut: true, wide: [55.92, 18.2, 17.45, -2], narrow: [0, 309.1, 56.5, -2] },
  { name: "ducati", alt: "A red Ducati Panigale V4 R", width: 900, height: 511, cut: true, wide: [69.87, 0, 30.13, -3], narrow: [29.76, 350.66, 70.24, -3] },
  { name: "plate", alt: "A Red Bull Racing number plate", width: 900, height: 274, cut: true, wide: [17.33, 67.43, 18.89, -3], narrow: [3.5, 139.1, 93.0, -3] },
];
