export type Picture = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Shown under the picture when it is opened, linking to the source. */
  credit: string;
  href: string;
  /** Where it lies in its collection: left, top and width in hundredths of the collection's width, then its tilt in degrees. */
  spot: [left: number, top: number, width: number, tilt: number];
};

export type Collection = {
  title: string;
  note: string;
  /** A little pen drawing beside the title, as an SVG path in a 100 by 60 box. */
  doodle: string;
  /** How tall the pile of pictures is, in hundredths of its width. */
  tall: number;
  /** Later pictures lie over earlier ones. */
  pictures: Picture[];
};

/** The Wall. Add a collection here and it takes the next free place on the board. */
export const collections: Collection[] = [
  {
    title: "Patagonia",
    note: "catalogue covers, 1984 to 2018",
    doodle: "M3 52C12 46 17 38 24 33L30 38 41 14 46 22 52 6 60 25 64 20 74 38 80 34C86 43 91 49 98 53M41 14L43 30 38 40M52 6L51 21 56 32M74 38L72 47",
    tall: 78,
    pictures: [
      {
        src: "/wall/patagonia-1984.webp", width: 597, height: 767,
        alt: "Four guanacos in dry grass below a dark jagged mountain",
        credit: "Patagonia catalogue, Spring 1984", href: "https://exhibits.lib.usu.edu/items/show/20971",
        spot: [0, 1, 34, -1.5],
      },
      {
        src: "/wall/patagonia-2003.webp", width: 530, height: 737,
        alt: "A blue Volkswagen van in the desert with surfboards and a bike on its roof",
        credit: "Patagonia catalogue, Late Summer 2003", href: "https://exhibits.lib.usu.edu/items/show/24309",
        spot: [30, 8, 28, 2],
      },
      {
        src: "/wall/patagonia-2007.webp", width: 760, height: 579,
        alt: "A flying fish and a fork laid on a red cloth",
        credit: "Patagonia catalogue, Surf 2007", href: "https://exhibits.lib.usu.edu/items/show/21008",
        spot: [54, 0, 46, 1],
      },
      {
        src: "/wall/patagonia-2018.webp", width: 571, height: 738,
        alt: "A steep dark blue wave peaking against a pale sky",
        credit: "Patagonia catalogue, April 2018", href: "https://exhibits.lib.usu.edu/items/show/26006",
        spot: [9, 39, 27, 1.8],
      },
      {
        src: "/wall/patagonia-2015.webp", width: 570, height: 736,
        alt: "A giant model T. rex holding a person in its claw",
        credit: "Patagonia catalogue, 2015", href: "https://exhibits.lib.usu.edu/items/show/21024",
        spot: [37, 42, 26, -2],
      },
      {
        src: "/wall/patagonia-2006.webp", width: 598, height: 763,
        alt: "A diver in deep blue water ringed by a school of silver fish",
        credit: "Patagonia catalogue, Summer 2006", href: "https://exhibits.lib.usu.edu/items/show/24331",
        spot: [65, 31, 33, -1.2],
      },
    ],
  },
  {
    title: "Nat Geo",
    note: "magazine covers, 1962 to 1997",
    doodle: "M50 6C35 5 25 16 25 30 25 45 36 55 50 55 65 54 75 44 75 30 75 15 64 6 50 6M50 6C39 18 38 42 50 55M51 6C62 19 62 43 50 55M27 21C41 25 59 25 73 20M26 40C40 36 60 36 74 41M8 48C2 58 30 48 58 33 82 20 98 6 92 4 89 3 83 6 77 10",
    tall: 91,
    pictures: [
      {
        src: "/wall/natgeo-1969.webp", width: 753, height: 1100,
        alt: "Buzz Aldrin on the moon in a white spacesuit",
        credit: "National Geographic, December 1969", href: "https://www.nationalgeographic.com/impact/article/magazine-cover-photos",
        spot: [0, 5, 35, -2],
      },
      {
        src: "/wall/natgeo-1962.webp", width: 755, height: 1100,
        alt: "A pink roseate spoonbill standing on one leg",
        credit: "National Geographic, February 1962", href: "https://www.nationalgeographic.com/impact/article/magazine-cover-photos",
        spot: [33, 0, 30, 1.4],
      },
      {
        src: "/wall/natgeo-1977.webp", width: 760, height: 1097,
        alt: "The gold funerary mask of Tutankhamun",
        credit: "National Geographic, March 1977", href: "https://www.nationalgeographic.com/impact/article/magazine-cover-photos",
        spot: [66, 3, 33, -1],
      },
      {
        src: "/wall/natgeo-1971.webp", width: 760, height: 1085,
        alt: "A gentoo penguin wearing an orange radio backpack",
        credit: "National Geographic, November 1971", href: "https://www.nationalgeographic.com/impact/article/magazine-cover-photos",
        spot: [22, 42, 31, 2.2],
      },
      {
        src: "/wall/natgeo-1997.webp", width: 760, height: 1013,
        alt: "Red rings of gas around a dying star, seen by the Hubble telescope",
        credit: "National Geographic, April 1997", href: "https://www.nationalgeographic.com/impact/article/magazine-cover-photos",
        spot: [56, 46, 32, -2.4],
      },
    ],
  },
];

/** Colours taken from the covers above. */
export const colours = ["#fddc01", "#b12519", "#2e4ba8", "#538fd3", "#8d6b38"];
