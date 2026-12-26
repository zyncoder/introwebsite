// Draw the cursors as PNGs, at normal and double size: node scripts/cursors.cjs (needs Playwright)
// Keep "@" and "$" out of file names: Cloudflare redirects those forever.
const { chromium } = require("playwright");

const ink = "#17150f";
const line = `stroke="${ink}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
// A grid of squares: "#" is the colour, "." the dark edge
const pixels = (rows, colour) => rows.flatMap((row, y) => [...row].map((c, x) => (c === " " ? "" : `<rect x="${x * 2}" y="${y * 2}" width="2" height="2" fill="${c === "#" ? colour : "#050a06"}"/>`))).join("");
const arrow = [".", "..", ".#.", ".##.", ".###.", ".####.", ".#####.", ".######.", ".#######.", ".########.", ".#####.....", ".##.##.", ".#. .##.", "..  .##.", "     .##.", "     ...."];
const hand = ["    ..", "   .##.", "   .##.", "   .##.", "   .##...", "   .##.##...", "   .##.##.##.", " ...##.##.##..", ".##.########.#.", ".###.#########.", " .############.", "  .###########.", "  .##########.", "   .#########.", "    .#######.", "    ........."];

const cursors = {
  // Hero: an arrow snipped out of paper, like the letters
  "hero": `<path d="M2 2L25 13 18 16 27 26 21 30 13 20 8 27Z" fill="#fff" ${line}/>`,
  // The Lab: terminal pixels
  "lab": pixels(arrow, "#5dfc8a"),
  "lab-link": pixels(hand, "#5dfc8a"),
  // Marginalia: a pen-drawn arrow, and the stall cat's paw on anything that opens
  "stall": `<path d="M3 2C9 8 17 13 24 18 21 19 18 19 15 20 18 23 20 26 21 29L16 31C15 27 13 25 11 23 9 25 7 27 5 29 5 20 4 11 3 2Z" fill="#f4f1ea" ${line}/>`,
  "stall-link": `<path d="M10 31V21C6 19 4 15 5 11 6 9 8 9 9 10 8 6 10 3 12 3 14 3 15 6 15 8 16 4 18 3 20 4 22 5 21 8 21 10 23 8 26 9 26 12 26 16 24 19 21 21V31" fill="${ink}" stroke="#f4f1ea" stroke-width="1.5" stroke-linejoin="round"/><path d="M11 17C11 14 13 13 15.5 13 18 13 20 14 20 17 20 19 18 19 15.5 19 13 19 11 19 11 17Z" fill="#e79a8e"/><g fill="#e79a8e"><circle cx="8" cy="13" r="1.5"/><circle cx="12.3" cy="8" r="1.6"/><circle cx="18.4" cy="8" r="1.6"/><circle cx="23" cy="13" r="1.5"/></g>`,
  // The Shelf: a ribbon bookmark, and an open book on anything that can be pulled out
  "shelf": `<path d="M3 2L14 5 29 24 23 24 21 30 5 12Z" fill="#c9381f" ${line}/><circle cx="8.500" cy="7.500" r="1.800" fill="#f3d9a4"/>`,
  "shelf-pull": `<path d="M16 9C12 5 6 5 2 6V25C6 24 12 24 16 28 20 24 26 24 30 25V6C26 5 20 5 16 9Z" fill="#fff6e0" ${line}/><path d="M16 9V28M6 11C9 10.500 11 11 13 12M6 16C9 15.500 11 16 13 17M26 11C23 10.500 21 11 19 12M26 16C23 15.500 21 16 19 17" fill="none" ${line} style="stroke-width:1.500"/>`,
  // The Screening Room: a torn corner of a ticket, and a whole ticket on the ones that turn over
  "cine": `<path d="M2 2L25 12 21 15 24 19 19 19 19 24 15 21 12 26Z" fill="#b3161b" ${line}/>`,
  "cine-turn": `<path d="M3 9H29V13.500C26 13.500 26 18.500 29 18.500V23H3V18.500C6 18.500 6 13.500 3 13.500Z" fill="#fff6e0" ${line}/><path d="M20 12V20" fill="none" ${line} stroke-dasharray="1 3.500"/><path d="M9 16H15" fill="none" ${line}/>`,
  // The Wall: a pushpin, and a hand that takes hold of the pictures
  "wall": `<path d="M2 30L11 19" fill="none" ${line}/><path d="M8 13L19 24C20 22 20 20 19 18L25 12C27 13 29 12 30 11L21 2C20 3 19 5 20 7L14 13C12 12 10 12 8 13Z" fill="#c9381f" ${line}/><path d="M22 7L17 12" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`,
  "wall-open": `<path d="M10 30C8 25 3 21 3 17 4 15 7 16 9 19L7 8C7 5 10 5 11 8L13 15 13 5C13 2 17 2 17 5L17 15 20 6C21 3 24 4 24 7L22 16 25 11C27 9 29 11 28 13 26 19 26 25 23 30Z" fill="#fff" ${line}/>`,
  "wall-held": `<path d="M10 30C8 26 4 23 5 19 5 17 7 17 8 18L8 14C8 11 12 11 12.500 14 12.500 10 17 10 17.500 13.500 18 10 22 11 22 14.500 23 12 27 13 26.500 16 26 21 26 26 23 30Z" fill="#fff" ${line}/><path d="M12.500 14V18M17.500 13.500V18M22 14.500V18" fill="none" ${line}/>`,
  // Write to me: a pencil, and a paper plane on the links
  "write": `<path d="M2 30L5 20 22 3C24 1 27 2 28 4 30 5 31 8 29 10L12 27Z" fill="#fddc01" ${line}/><path d="M2 30L5 20 8 21 9 24 12 27Z" fill="#fff" ${line}/><path d="M2 30L3.400 25.500 6.500 28.600Z" fill="${ink}"/><path d="M19 6L26 13" fill="none" ${line}/>`,
  "write-link": `<path d="M2 3L30 13 18 17 13 29Z" fill="#fff" ${line}/><path d="M2 3L18 17" fill="none" ${line}/>`,
};

(async () => {
  const browser = await chromium.launch();
  for (const scale of [1, 2]) {
    const page = await browser.newPage({ viewport: { width: 32, height: 32 }, deviceScaleFactor: scale });
    for (const [name, art] of Object.entries(cursors)) {
      await page.setContent(`<style>body{margin:0}svg{display:block}</style><svg width="32" height="32" viewBox="0 0 32 32">${art}</svg>`);
      await page.screenshot({ path: `public/assets/cursors/${name}${scale === 2 ? "-2x" : ""}.png`, omitBackground: true });
    }
  }
  await browser.close();
})();
