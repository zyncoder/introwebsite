import { natGeo, patagonia, type Cover } from "@/content/covers";

/** A cover on the board. The spot is left, top and width in hundredths of the pile's width, then the tilt in degrees. */
export type Pick = {
  id: number;
  alt: string;
  spot: [left: number, top: number, width: number, tilt: number];
};

export type Collection = {
  title: string;
  /** Its folder in public/wall. */
  folder: string;
  note: string;
  /** A little pen drawing beside the title, as an SVG path in a 100 by 60 box. */
  doodle: string;
  /** What each cover is, shown before its issue. */
  name: string;
  /** Where a cover came from. */
  source: (id: number) => string;
  /** Everything in the collection, shown when a cover is opened. */
  covers: Cover[];
  /** How tall the pile on the board is, in hundredths of its width. */
  tall: number;
  /** The few on the board. Later ones lie over earlier ones. */
  picks: Pick[];
};

/** The Wall. Add a collection here and it takes the next free place on the board. */
export const collections: Collection[] = [
  {
    title: "Patagonia",
    folder: "patagonia",
    note: `${patagonia.length} catalogue covers, 1982 to 2019`,
    doodle: "M3 52C12 46 17 38 24 33L30 38 41 14 46 22 52 6 60 25 64 20 74 38 80 34C86 43 91 49 98 53M41 14L43 30 38 40M52 6L51 21 56 32M74 38L72 47",
    name: "Patagonia catalogue",
    source: (id) => `https://exhibits.lib.usu.edu/items/show/${id}`,
    covers: patagonia,
    tall: 80,
    picks: [
      { id: 24313, alt: "A climber hanging in shadow from glowing orange rock", spot: [0, 1, 40, -1.5] },
      { id: 24310, alt: "A skier throwing up golden powder in low sun", spot: [37, 4, 31, 1.6] },
      { id: 20992, alt: "A red kayak standing on end in white water", spot: [66, 0, 33, -1] },
      { id: 24381, alt: "A person leaping, arms and legs wide, on top of a rock spire", spot: [13, 38, 28, 1.8] },
      { id: 24309, alt: "A blue Volkswagen van in the desert with surfboards and a bike on its roof", spot: [47, 39, 28, -2] },
    ],
  },
  {
    title: "Nat Geo",
    folder: "nat-geo",
    note: `${natGeo.length} magazine covers, 1888 to 2024`,
    doodle: "M50 6C35 5 25 16 25 30 25 45 36 55 50 55 65 54 75 44 75 30 75 15 64 6 50 6M50 6C39 18 38 42 50 55M51 6C62 19 62 43 50 55M27 21C41 25 59 25 73 20M26 40C40 36 60 36 74 41M8 48C2 58 30 48 58 33 82 20 98 6 92 4 89 3 83 6 77 10",
    name: "National Geographic",
    source: () => "https://www.nationalgeographic.com/impact/article/magazine-cover-photos",
    covers: natGeo,
    tall: 91,
    picks: [
      { id: 7, alt: "Buzz Aldrin on the moon in a white spacesuit", spot: [0, 5, 35, -2] },
      { id: 20, alt: "A climber standing on a thin ledge high above Yosemite", spot: [33, 0, 30, 1.4] },
      { id: 4, alt: "A climber in orange on a snow slope, for the first American ascent of Everest", spot: [66, 3, 33, -1] },
      { id: 21, alt: "A man leading camels across a desert", spot: [22, 42, 31, 2.2] },
      { id: 28, alt: "Cavers hanging on ropes in a deep, smooth-walled pit", spot: [56, 46, 32, -2.4] },
    ],
  },
];

/** Colours taken from the covers on the board. */
export const colours = ["#ffd203", "#e79541", "#a22324", "#496dab", "#388ec1"];
