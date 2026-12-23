export type Tool = {
  /** What you type at the prompt to open it. */
  command: string;
  name: string;
  href: string;
  line: string;
};

/** In order, as listed on the home page. Each has a picture at public/tools/<command>.png. */
export const tools: Tool[] = [
  {
    command: "drinkif",
    name: "Drink If",
    href: "https://drinkif.rajeevroyuni.workers.dev/",
    line: "A party card game on one phone. Draw a card, drink if it’s true.",
  },
  {
    command: "freecatmock",
    name: "Free CAT Mock",
    href: "https://freecatmock.rajeevroyuni.workers.dev/",
    line: "Past CAT papers as timed mock tests, with official answer keys. No login.",
  },
];
