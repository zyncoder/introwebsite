export type Book = {
  /** Its pictures are <id>-cover.webp and <id>-spine.webp in public/shelf. */
  id: string;
  title: string;
  author: string;
  year: number;
  /** Width of the cover and of the spine when the book stands 900 tall. */
  cover: number;
  spine: number;
};

/** The books on The Shelf, left to right. The first one starts pulled out. */
export const books: Book[] = [
  { id: "ready-player-one", title: "Ready Player One", author: "Ernest Cline", year: 2011, cover: 590, spine: 118 },
  { id: "the-prophet", title: "The Prophet", author: "Kahlil Gibran", year: 1923, cover: 603, spine: 66 },
  { id: "zero-to-one", title: "Zero to One", author: "Peter Thiel with Blake Masters", year: 2014, cover: 600, spine: 82 },
  { id: "kalidasa", title: "Kalidasa", author: "Sri Aurobindo", year: 1929, cover: 540, spine: 58 },
  { id: "aranyak", title: "Aranyak", author: "Bibhutibhushan Bandyopadhyay", year: 1939, cover: 542, spine: 100 },
  { id: "doomsday-clock", title: "Doomsday Clock", author: "Geoff Johns and Gary Frank", year: 2019, cover: 580, spine: 108 },
  { id: "chiriyakhana", title: "Chiriyakhana", author: "Sharadindu Bandyopadhyay", year: 1953, cover: 560, spine: 74 },
  { id: "fear-and-loathing", title: "Fear and Loathing in Las Vegas", author: "Hunter S. Thompson", year: 1971, cover: 590, spine: 72 },
  { id: "siddhartha", title: "Siddhartha", author: "Hermann Hesse, translated by Hilda Rosner", year: 1922, cover: 625, spine: 62 },
  { id: "himalayan-yogi", title: "The Incredible Life of a Himalayan Yogi", author: "Shuddhaanandaa Brahmachari", year: 2014, cover: 583, spine: 92 },
  { id: "chander-pahar", title: "Chander Pahar", author: "Bibhutibhushan Bandyopadhyay", year: 1937, cover: 600, spine: 78 },
];
