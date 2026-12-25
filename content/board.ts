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
export const tall = { wide: 88, narrow: 502 };

/** The moodboard. Later pictures lie over earlier ones. */
export const pieces: Piece[] = [
  { name: "tunnel", alt: "A green tunnel at night, with Snoopy waving from behind a man smoking", width: 735, height: 406, wide: [29, 1, 30, -1], narrow: [40, 1, 60, 1.5] },
  { name: "oakley", alt: "Someone in wraparound white sunglasses and a hooded jacket", width: 720, height: 900, wide: [81, 0, 19, 2], narrow: [60, 84, 40, 2] },
  { name: "tiger", alt: "A tiger laughing with its eyes shut", width: 464, height: 386, wide: [34, 18, 29, -1.5], narrow: [4, 64, 58, -2] },
  { name: "shoes", alt: "Feet up on a desk in striped suede trainers", width: 679, height: 900, wide: [0, 25, 18.5, -2], narrow: [0, 236, 45, -2] },
  { name: "f1", alt: "A red Formula 1 car spitting flame", width: 712, height: 680, wide: [62, 29, 20, 1.5], narrow: [44, 152, 56, 1.5] },
  { name: "scouter", alt: "A scouter lens full of yellow hearts", width: 564, height: 356, wide: [77, 46, 23, 2], narrow: [40, 298, 60, 2] },
  { name: "cowboy", alt: "See you in space, cowboy", width: 346, height: 230, wide: [21, 46.5, 17, 2], narrow: [0, 120, 54, -2] },
  { name: "alyx", alt: "Close up of silver goggles with a snowy peak in both lenses", width: 729, height: 900, cut: true, wide: [0, 0, 21, -2], narrow: [0, 0, 43, -2] },
  { name: "stamp", alt: "A 50 paise stamp with a mountain and the word parvat", width: 637, height: 900, cut: true, wide: [20.5, 14, 14, 4], narrow: [66, 40, 32, 4] },
  { name: "jet", alt: "A Tejas fighter jet with Hanuman painted across its wings", width: 598, height: 900, cut: true, wide: [60, -1, 20, 8], narrow: [30, 30, 38, -6] },
  { name: "edward", alt: "Edward Elric grinning", width: 838, height: 900, cut: true, wide: [81, 25, 19, 0], narrow: [52, 238, 47, 0] },
  { name: "ducati", alt: "A red Ducati Panigale V4 R", width: 900, height: 511, cut: true, wide: [50, 46, 28, -2], narrow: [6, 198, 76, -2] },
  { name: "helmet", alt: "A blue and pink Red Bull helmet", width: 900, height: 814, cut: true, wide: [0, 49.5, 20.5, -5], narrow: [0, 290, 48, -5] },
  { name: "snoopy", alt: "Snoopy holding up a photo of a snarling mouth", width: 736, height: 900, cut: true, wide: [37, 43, 13.5, 3], narrow: [58, 352, 40, 3] },
  { name: "plate", alt: "A Red Bull Racing number plate", width: 900, height: 274, cut: true, wide: [18, 39.5, 24, -3], narrow: [18, 331, 70, -3] },
  { name: "deus", alt: "A dirt bike pulling a wheelie beside a galloping horse", width: 736, height: 440, cut: true, wide: [20, 61, 37, 0], narrow: [2, 402, 96, 0] },
  { name: "weird", alt: "Too weird to live and too rare to die", width: 820, height: 670, cut: true, wide: [57, 62.5, 19, -1], narrow: [0, 456, 54, -1] },
  { name: "om", alt: "Om in thick yellow paint", width: 838, height: 896, cut: true, wide: [74.5, 61.5, 10, 6], narrow: [3, 158, 37, -4] },
  { name: "flow", alt: "Fish, a ray and a squid swimming in a circle around the words go with the flow", width: 900, height: 894, cut: true, wide: [0, 68, 20, 0], narrow: [0, 350, 54, 0] },
  { name: "bangles", alt: "A pencil drawing of hands in bangles", width: 568, height: 510, cut: true, wide: [84, 65, 16, 0], narrow: [55, 460, 45, 0] },
];
