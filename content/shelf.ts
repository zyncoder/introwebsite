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
  // Placeholders until Rajeev picks the rest
  { id: "zen", title: "Zen and the Art of Motorcycle Maintenance", author: "Robert M. Pirsig", year: 1974, cover: 580, spine: 104 },
  { id: "book-of-eels", title: "The Book of Eels", author: "Patrik Svensson", year: 2019, cover: 596, spine: 74 },
  { id: "fear-and-loathing", title: "Fear and Loathing in Las Vegas", author: "Hunter S. Thompson", year: 1971, cover: 590, spine: 72 },
  { id: "gawain", title: "Sir Gawain and the Green Knight", author: "Unknown, translated by J.R.R. Tolkien", year: 1975, cover: 592, spine: 62 },
  { id: "surfing", title: "Let My People Go Surfing", author: "Yvon Chouinard", year: 2005, cover: 624, spine: 88 },
];
