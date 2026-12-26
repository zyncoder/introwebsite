// Draw the spines for The Shelf: node scripts/books.cjs <fonts folder> <output folder>
// The fonts folder holds unpacked @fontsource packages. Save each cover beside them as <id>-cover.png,
// then age everything with scripts/books.py.
const { chromium } = require("playwright");
const { readdirSync, readFileSync } = require("fs");
const [fonts, out] = process.argv.slice(2);

const faces = {
  Pixel: ["departure-mono", "latin", 400],
  Caps: ["cormorant-sc", "latin", 600],
  Black: ["archivo-black", "latin", 400],
  Deva: ["rozha-one", "devanagari", 400],
  Rozha: ["rozha-one", "latin", 400],
  Atma: ["atma", "latin", 600],
  Rock: ["rock-salt", "latin", 400],
  Shoulders: ["big-shoulders-display", "latin", 800],
  Caslon: ["libre-caslon-display", "latin", 400],
};
const face = ([dir, set, weight]) => {
  const file = readdirSync(`${fonts}/${dir}/files`).find((f) => f.includes(`-${set}-${weight}-normal.woff2`));
  return `data:font/woff2;base64,${readFileSync(`${fonts}/${dir}/files/${file}`).toString("base64")}`;
};
const css = Object.entries(faces).map(([name, f]) => `@font-face{font-family:${name};src:url(${face(f)})}`).join("");

const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const text = (x, y, size, font, fill, words, more = "") => `<text x="${x}" y="${y}" font-size="${size}" font-family="${font}" fill="${fill}" ${more}>${words}</text>`;
const mid = 'text-anchor="middle"';
// Words running down a spine: distance from the top, size
const down = (t, y, size, font, fill, words, more = "") => `<g transform="translate(${t / 2} ${y}) rotate(90)">${text(0, 0, size, font, fill, words, `dominant-baseline="central" ${more}`)}</g>`;
const pixels = (rows, s, colours) => rows.map((row, y) => [...row].map((c, x) => (colours[c] ? `<rect x="${x * s}" y="${y * s}" width="${s + 0.5}" height="${s + 0.5}" fill="${colours[c]}"/>` : "")).join("")).join("");

const invader = ["  #     #  ", "   #   #   ", "  #######  ", " ## ### ## ", "###########", "# ####### #", "# #     # #", "   ## ##   "];

// Spines, drawn to match the covers: thickness when the book stands 900 tall, colour, drawing
const spines = {
  "ready-player-one": [118, "#161417", `<g transform="translate(26 36)">${pixels(invader, 6, { "#": "#fff" })}</g><rect y="112" width="118" height="540" fill="#d9202a"/>${down(118, 142, 58, "Pixel", "#161417", "READY PLAYER ONE", 'textLength="480" lengthAdjust="spacingAndGlyphs"')}${down(118, 868, 52, "Pixel", "#fff", "CLINE", 'text-anchor="end"')}`],
  "the-prophet": [66, "#0f0c08", `<rect x="7" y="22" width="52" height="856" fill="#b98524"/><circle cx="33" cy="72" r="10" fill="#0f0c08"/>${range(12, (i) => `<path transform="translate(33 72) rotate(${i * 30})" d="M0 -14V-21" stroke="#0f0c08" stroke-width="2.500"/>`)}${down(66, 124, 56, "Caps", "#fff4d8", "The Prophet")}${down(66, 856, 31, "Caps", "#0f0c08", "Gibran", 'text-anchor="end"')}`],
  "zero-to-one": [82, "#6c9fcf", `${down(82, 44, 62, "Caslon", "#10151c", "ZERO")}${down(82, 236, 40, "Caslon", "#10151c", "to", 'font-style="italic"')}${down(82, 288, 62, "Caslon", "#fff", "ONE")}${down(82, 860, 38, "Caslon", "#10151c", "Peter Thiel", 'text-anchor="end"')}`],
  "aranyak": [100, "#f4f3ee", `<rect y="560" width="100" height="340" fill="#35343a"/>${range(7, (i) => `<path d="M${i * 16 - 4} 560V900H${i * 16 + 3 + ((i * 5) % 7)}V560Z" fill="#f4f3ee"/>`)}
    ${[[30, 610, 38], [82, 690, 36], [22, 770, 40], [78, 850, 42]].map(([x, y, r]) => `<g transform="translate(${x} ${y})" fill="#53a832">${range(9, (i) => `<circle cx="${r * 0.7 * Math.cos(i * 0.7)}" cy="${r * 0.7 * Math.sin(i * 0.7)}" r="${r * 0.34}"/>`)}<circle r="${r * 0.75}"/>${range(14, (i) => `<circle cx="${Math.sqrt(i / 14) * r * 0.72 * Math.cos(i * 2.4)}" cy="${Math.sqrt(i / 14) * r * 0.72 * Math.sin(i * 2.4)}" r="${r * 0.11}" fill="${i % 3 ? "#1d1c20" : "#f0d332"}"/>`)}</g>`).join("")}
    ${down(100, 40, 84, "Bangla", "#1d1c20", "আরণ্যক")}${down(100, 330, 29, "Bangla", "#3f9a26", "বিভূতিভূষণ", 'textLength="190" lengthAdjust="spacingAndGlyphs"')}`],
  "zen": [104, "#27409f", `<path d="M10 0V900M94 0V900" stroke="#e8481c" stroke-width="4"/>${down(104, 40, 92, "Atma", "#f26a21", "ZEN")}<g transform="translate(62 214) rotate(90)">${text(0, 0, 36, "Atma", "#f26a21", "and the Art of")}${text(0, 34, 36, "Atma", "#f26a21", "Motorcycle Maintenance")}</g>${down(104, 868, 42, "Atma", "#f5c02c", "Pirsig", 'text-anchor="end"')}`],
  "book-of-eels": [74, "#d6e8e4", `<path d="M-20 40C40 60 90 90 40 140S-20 210 90 250" fill="none" stroke="#15282c" stroke-width="22"/><path d="M-20 34C44 54 96 88 46 138S-10 200 90 240" fill="none" stroke="#5fb0ae" stroke-width="3"/>${down(74, 288, 62, "Shoulders", "#15282c", "THE BOOK OF EELS")}${down(74, 868, 32, "Shoulders", "#2b8784", "SVENSSON", 'text-anchor="end"')}`],
  "fear-and-loathing": [72, "#f8ee4e", `${down(72, 40, 34, "Rock", "#17150f", "Fear and Loathing in Las Vegas", 'textLength="630" lengthAdjust="spacingAndGlyphs"')}<rect y="700" width="72" height="200" fill="#c8242b"/>${down(72, 724, 40, "Shoulders", "#f8ee4e", "THOMPSON", 'textLength="152"')}`],
  "gawain": [62, "#8a8c3a", `<rect width="62" height="900" fill="#c9c6a8"/><path d="M0 150C20 130 44 170 62 140V900H0Z" fill="#7f8433"/><path d="M0 620C24 590 40 640 62 610V900H0Z" fill="#4d5320"/><rect y="180" width="62" height="520" fill="#0d0d0c"/><path d="M0 188H62M0 692H62" stroke="#b9b48e" stroke-width="2"/>${down(62, 206, 36, "Caps", "#f0ead0", "Sir Gawain and the Green Knight", 'textLength="470" lengthAdjust="spacingAndGlyphs"')}${down(62, 876, 34, "Caps", "#f0ead0", "Tolkien", 'text-anchor="end"')}`],
  "surfing": [88, "#1b5b78", `${range(5, (i) => `<path d="M-6 ${40 + i * 44}q24 -14 50 0t50 0" fill="none" stroke="#9cc6d2" stroke-width="3" opacity=".7"/>`)}<path d="M0 690C30 670 60 700 88 676V900H0Z" fill="#173a1c"/><path d="M0 770C30 750 60 780 88 756V900H0Z" fill="#6f9f2f"/>${down(88, 52, 42, "Black", "#fff", "let my people go surfing", 'textLength="600" lengthAdjust="spacingAndGlyphs"')}${down(88, 876, 26, "Black", "#fff", "Chouinard", 'text-anchor="end" textLength="150"')}`],
  "kalidasa": [58, "#d9761b",
    `<rect y="700" width="58" height="200" fill="#6c1c10"/>${down(58, 60, 45, "Deva", "#f6e3b8", "कालिदास")}${down(58, 300, 46, "Rozha", "#6c1c10", "Kalidasa")}${down(58, 872, 25, "Rozha", "#f6e3b8", "Aurobindo", 'text-anchor="end"')}`],
};

// Books with no cover picture to be found get a drawn one: width, colour, drawing
const covers = {
  "kalidasa": [540, "#d9761b",
    `<path d="M0 560C90 500 150 580 240 540S420 500 540 560V900H0Z" fill="#9c2f14"/><path d="M0 660C120 610 210 690 320 650S470 620 540 650V900H0Z" fill="#6c1c10"/>
     <g fill="#f6e3b8">${[[130, 300, 1.15], [330, 392, 0.8]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 60C-46 60-46 8-4 10 0-34 62-40 78-4 104-28 148-10 142 24 178 22 184 60 150 60ZM20 72H136M44 84H112" stroke="#f6e3b8" stroke-width="5"/>`).join("")}</g>
     <g stroke="#f6e3b8" stroke-width="3" stroke-linecap="round">${range(24, (i) => `<path d="M${150 + ((i * 47) % 260)} ${470 + ((i * 61) % 150)}l-10 34"/>`)}</g>
     ${text(270, 186, 122, "Deva", "#f6e3b8", "कालिदास", mid)}${text(270, 760, 74, "Rozha", "#f6e3b8", "Kalidasa", mid)}${text(270, 826, 36, "Rozha", "#eba04a", "Sri Aurobindo", mid)}`],
};

(async () => {
  const browser = await chromium.launch();
  await Promise.all([...Object.entries(spines).map((s) => ["spine", ...s]), ...Object.entries(covers).map((c) => ["cover", ...c])].map(async ([part, name, [w, ground, art]]) => {
    const page = await browser.newPage({ viewport: { width: 700, height: 900 } });
    await page.setContent(`<style>${css}body{margin:0}svg{display:block}</style><svg width="${w}" height="900" viewBox="0 0 ${w} 900"><rect width="${w}" height="900" fill="${ground}"/>${art}</svg>`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    await page.screenshot({ path: `${out}/${name}-${part}.png`, clip: { x: 0, y: 0, width: w, height: 900 } });
  }));
  await browser.close();
})();
