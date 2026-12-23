export type Tool = {
  name: string;
  href: string;
  line: string;
  /** 1440 × 900 screenshot in public/tools/. */
  image: string;
};

/** In order, as shown on the home page. */
export const tools: Tool[] = [
  {
    name: "Drink If",
    href: "https://drinkif.rajeevroyuni.workers.dev/",
    line: "A party card game on one phone. Draw a card, drink if it’s true.",
    image: "/tools/drinkif.webp",
  },
  {
    name: "Free CAT Mock",
    href: "https://freecatmock.rajeevroyuni.workers.dev/",
    line: "Past CAT papers as timed mock tests, with official answer keys. No login.",
    image: "/tools/freecatmock.webp",
  },
];
