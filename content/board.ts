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
export const tall = { wide: 73.57, narrow: 443.97 };

/** The moodboard, in one run of colour: black and white, blue, green, yellow, orange, red. */
export const pieces: Piece[] = [
  { name: "oakley", alt: "Someone in wraparound white sunglasses and a hooded jacket", width: 720, height: 900, wide: [0, 0, 16.57, 0], narrow: [0, 54.18, 30.74, 0] },
  { name: "deus", alt: "A dirt bike pulling a wheelie beside a galloping horse", width: 736, height: 440, cut: true, wide: [0, 23.32, 16.57, 0], narrow: [35.74, 54.18, 64.26, 0] },
  { name: "bangles", alt: "A pencil drawing of hands in bangles", width: 568, height: 510, cut: true, wide: [0, 35.82, 16.57, 0], narrow: [45.22, 0, 54.78, 0] },
  { name: "snoopy", alt: "Snoopy holding up a photo of a snarling mouth", width: 736, height: 900, cut: true, wide: [0, 53.31, 16.57, 0], narrow: [0, 0, 40.22, 0] },
  { name: "alyx", alt: "Close up of silver goggles with a snowy peak in both lenses", width: 729, height: 900, cut: true, wide: [19.17, 0, 14.76, 0], narrow: [0, 97.6, 33.41, 0] },
  { name: "stamp", alt: "A 50 paise stamp with a mountain and the word parvat", width: 637, height: 900, cut: true, wide: [19.17, 20.82, 14.76, 0], narrow: [38.41, 97.6, 29.19, 0] },
  { name: "jet", alt: "A Tejas fighter jet with Hanuman painted across its wings", width: 598, height: 900, cut: true, wide: [19.17, 44.27, 14.76, 0], narrow: [72.6, 97.6, 27.4, 0] },
  { name: "plate", alt: "A Red Bull Racing number plate", width: 900, height: 274, cut: true, wide: [19.17, 69.08, 14.76, 0], narrow: [0, 143.85, 100.0, 0] },
  { name: "helmet", alt: "A blue and pink Red Bull helmet", width: 900, height: 814, cut: true, wide: [36.53, 0, 18.69, 0], narrow: [0, 179.29, 49.72, 0] },
  { name: "flow", alt: "Fish, a ray and a squid swimming in a circle around the words go with the flow", width: 900, height: 894, cut: true, wide: [36.53, 19.5, 18.69, 0], narrow: [54.72, 179.29, 45.28, 0] },
  { name: "tunnel", alt: "A green tunnel at night, with Snoopy waving from behind a man smoking", width: 735, height: 406, wide: [36.53, 40.67, 18.69, 0], narrow: [0, 229.26, 62.64, 0] },
  { name: "om", alt: "Om in thick yellow paint", width: 838, height: 896, cut: true, wide: [36.53, 53.59, 18.69, 0], narrow: [67.64, 229.26, 32.36, 0] },
  { name: "edward", alt: "Edward Elric grinning", width: 838, height: 900, cut: true, wide: [57.82, 0, 16.25, 0], narrow: [0, 268.86, 52.48, 0] },
  { name: "weird", alt: "Too weird to live and too rare to die", width: 820, height: 670, cut: true, wide: [57.82, 20.05, 16.25, 0], narrow: [0, 330.23, 47.93, 0] },
  { name: "tiger", alt: "A tiger laughing with its eyes shut", width: 464, height: 386, wide: [57.82, 35.92, 16.25, 0], narrow: [52.93, 330.23, 47.07, 0] },
  { name: "shoes", alt: "Feet up on a desk in striped suede trainers", width: 679, height: 900, wide: [57.82, 52.04, 16.25, 0], narrow: [57.48, 268.86, 42.52, 0] },
  { name: "ducati", alt: "A red Ducati Panigale V4 R", width: 900, height: 511, cut: true, wide: [76.67, 0, 23.33, 0], narrow: [40.42, 374.39, 59.58, 0] },
  { name: "f1", alt: "A red Formula 1 car spitting flame", width: 712, height: 680, wide: [76.67, 15.85, 23.33, 0], narrow: [0, 374.39, 35.42, 0] },
  { name: "scouter", alt: "A scouter lens full of yellow hearts", width: 564, height: 356, wide: [76.67, 40.73, 23.33, 0], narrow: [0, 413.21, 48.73, 0] },
  { name: "cowboy", alt: "See you in space, cowboy", width: 346, height: 230, wide: [76.67, 58.06, 23.33, 0], narrow: [53.73, 413.21, 46.27, 0] },
];
