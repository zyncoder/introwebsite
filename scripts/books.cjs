// Draw the spines for The Shelf: node scripts/books.cjs <fonts folder> <output folder>
// The fonts folder holds unpacked @fontsource packages. Save each cover beside them as <id>-cover.png,
// then age everything with scripts/books.py.
const { chromium } = require("playwright");
const { readdirSync, readFileSync } = require("fs");
const [fonts, out] = process.argv.slice(2);

const faces = {
  Pixel: ["departure-mono", "latin", 400],
  Caps: ["cormorant-sc", "latin", 600],
  Caslon: ["libre-caslon-display", "latin", 400],
  Black: ["archivo-black", "latin", 400],
  Shoulders: ["big-shoulders-display", "latin", 800],
  Rock: ["rock-salt", "latin", 400],
  Deva: ["rozha-one", "devanagari", 400],
  Rozha: ["rozha-one", "latin", 400],
  Bangla: ["atma", "bengali", 700],
  Galada: ["galada", "bengali", 400],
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

// A rose, drawn from petals that turn inwards
const rose = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${[[84, 7, "#8e1f3c"], [62, 6, "#b52c4d"], [42, 5, "#d8486a"], [24, 4, "#ee7f97"]].map(([r, n, c], k) => range(n, (i) => { const a = (i * 2 * Math.PI) / n + k * 0.5; return `<circle cx="${r * 0.55 * Math.cos(a)}" cy="${r * 0.55 * Math.sin(a)}" r="${r * 0.62}" fill="${c}" stroke="#5c0f26" stroke-width="2.500"/>`; })).join("")}<path d="M-10 4C-8 -10 12 -10 10 4 6 14 -4 10 -2 2" fill="none" stroke="#5c0f26" stroke-width="3"/></g>`;

// Spines, drawn to match the covers: thickness when the book stands 900 tall, colour, drawing
const spines = {
  "ready-player-one": [118, "#161417", `<g transform="translate(26 36)">${pixels(invader, 6, { "#": "#fff" })}</g><rect y="112" width="118" height="540" fill="#d9202a"/>${down(118, 142, 58, "Pixel", "#161417", "READY PLAYER ONE", 'textLength="480" lengthAdjust="spacingAndGlyphs"')}${down(118, 868, 52, "Pixel", "#fff", "CLINE", 'text-anchor="end"')}`],
  "the-prophet": [66, "#0f0c08", `<rect x="7" y="22" width="52" height="856" fill="#b98524"/><circle cx="33" cy="72" r="10" fill="#0f0c08"/>${range(12, (i) => `<path transform="translate(33 72) rotate(${i * 30})" d="M0 -14V-21" stroke="#0f0c08" stroke-width="2.500"/>`)}${down(66, 124, 56, "Caps", "#fff4d8", "The Prophet")}${down(66, 856, 31, "Caps", "#0f0c08", "Gibran", 'text-anchor="end"')}`],
  "zero-to-one": [82, "#6c9fcf", `${down(82, 44, 62, "Caslon", "#10151c", "ZERO")}${down(82, 236, 40, "Caslon", "#10151c", "to", 'font-style="italic"')}${down(82, 288, 62, "Caslon", "#fff", "ONE")}${down(82, 860, 38, "Caslon", "#10151c", "Peter Thiel", 'text-anchor="end"')}`],
  "aranyak": [100, "#f4f3ee", `<rect y="560" width="100" height="340" fill="#35343a"/>${range(7, (i) => `<path d="M${i * 16 - 4} 560V900H${i * 16 + 3 + ((i * 5) % 7)}V560Z" fill="#f4f3ee"/>`)}
    ${[[30, 610, 38], [82, 690, 36], [22, 770, 40], [78, 850, 42]].map(([x, y, r]) => `<g transform="translate(${x} ${y})" fill="#53a832">${range(9, (i) => `<circle cx="${r * 0.7 * Math.cos(i * 0.7)}" cy="${r * 0.7 * Math.sin(i * 0.7)}" r="${r * 0.34}"/>`)}<circle r="${r * 0.75}"/>${range(14, (i) => `<circle cx="${Math.sqrt(i / 14) * r * 0.72 * Math.cos(i * 2.4)}" cy="${Math.sqrt(i / 14) * r * 0.72 * Math.sin(i * 2.4)}" r="${r * 0.11}" fill="${i % 3 ? "#1d1c20" : "#f0d332"}"/>`)}</g>`).join("")}
    ${down(100, 40, 84, "Bangla", "#1d1c20", "আরণ্যক")}${down(100, 330, 29, "Bangla", "#3f9a26", "বিভূতিভূষণ", 'textLength="190" lengthAdjust="spacingAndGlyphs"')}`],
  "doomsday-clock": [108, "#0d0d0f", `<circle cx="54" cy="66" r="34" fill="#fff"/><text x="54" y="80" font-size="40" font-family="Black" fill="#0d0d0f" text-anchor="middle">DC</text>${down(108, 122, 104, "Shoulders", "#ffe11a", "DOOMSDAY CLOCK", 'textLength="600" lengthAdjust="spacingAndGlyphs"')}
    <circle cx="54" cy="826" r="38" fill="#ffe11a"/><path d="M54 826V796M54 826L36 808" stroke="#0d0d0f" stroke-width="7" stroke-linecap="round"/><path d="M70 792L78 806 70 818Z" fill="#c4161c"/>`],
  "fear-and-loathing": [72, "#f8ee4e", `${down(72, 40, 34, "Rock", "#17150f", "Fear and Loathing in Las Vegas", 'textLength="630" lengthAdjust="spacingAndGlyphs"')}<rect y="700" width="72" height="200" fill="#c8242b"/>${down(72, 724, 40, "Shoulders", "#f8ee4e", "THOMPSON", 'textLength="152"')}`],
  "siddhartha": [62, "#8f1f17", `<path d="M0 0H62V250C44 220 20 280 0 240Z" fill="#9db3a6"/><circle cx="42" cy="46" r="13" fill="#ee7d2d"/><g transform="translate(31 158)">${[-64, -32, 0, 32, 64].map((a, i) => `<path transform="rotate(${a})" d="M0 14C-16 -8 -12 -34 0 -50 12 -34 16 -8 0 14Z" fill="${i % 2 ? "#e9a3b4" : "#c9587c"}"/>`).join("")}</g>${down(62, 268, 50, "Black", "#fff", "Siddhartha")}${down(62, 868, 28, "Black", "#f2b48c", "Hesse", 'text-anchor="end"')}`],
  "himalayan-yogi": [92, "#f1e4d6", `<path d="M0 730L22 690 40 716 64 672 92 712V900H0Z" fill="#c79a7c"/><path d="M0 800L30 756 56 790 92 748V900H0Z" fill="#7d4630"/>${text(46, 78, 60, "Deva", "#b5481f", "ॐ", mid)}<g transform="translate(56 118) rotate(90)">${text(0, 0, 32, "Caslon", "#6d3522", "The Incredible Life of")}${text(0, 38, 44, "Caslon", "#6d3522", "a Himalayan Yogi")}</g>`],
  "chander-pahar": [78, "#93dd8a", `${range(16, (i) => `<path transform="translate(${(i * 37) % 78} ${20 + i * 11}) rotate(${(i * 67) % 360})" d="M0 0C8 -14 30 -14 42 0 30 12 10 12 0 0Z" fill="#14211a"/>`)}${down(78, 236, 72, "Bangla", "#14211a", "চাঁদের পাহাড়")}<circle cx="48" cy="712" r="22" fill="#14211a"/><path d="M0 800L24 742 40 776 58 730 78 780V900H0Z" fill="#14211a"/>${down(78, 884, 24, "Bangla", "#93dd8a", "বিভূতি", 'text-anchor="end"')}`],
  "chiriyakhana": [74, "#0f4a4c", `<rect y="28" width="74" height="4" fill="#e8b23a"/><rect y="868" width="74" height="4" fill="#e8b23a"/>${rose(37, 92, 0.32)}${down(74, 150, 74, "Galada", "#f3d58a", "চিড়িয়াখানা")}${down(74, 846, 40, "Galada", "#e98aa0", "শরদিন্দু", 'text-anchor="end"')}`],
  "kalidasa": [58, "#d9761b",
    `<rect y="700" width="58" height="200" fill="#6c1c10"/>${down(58, 60, 45, "Deva", "#f6e3b8", "कालिदास")}${down(58, 300, 46, "Rozha", "#6c1c10", "Kalidasa")}${down(58, 872, 25, "Rozha", "#f6e3b8", "Aurobindo", 'text-anchor="end"')}`],
};

// Books with no cover picture to be found get a drawn one: width, colour, drawing
const covers = {
  "chiriyakhana": [560, "#0f4a4c", `<rect x="24" y="24" width="512" height="852" fill="none" stroke="#e8b23a" stroke-width="5"/>
    ${text(280, 160, 112, "Galada", "#f3d58a", "চিড়িয়াখানা", mid)}
    <path d="M120 690V470C120 330 190 262 280 262S440 330 440 470V690Z" fill="#0a3335"/>
    <path d="M280 612C276 650 288 670 282 692M282 650C310 626 338 634 346 650 322 664 300 664 282 650ZM281 664C256 644 230 650 222 664 242 678 262 678 281 664Z" fill="#4f9a4c" stroke="#4f9a4c" stroke-width="7"/>${rose(280, 540, 1)}
    <g fill="none" stroke="#e8b23a" stroke-width="7"><path d="M120 690V470C120 330 190 262 280 262S440 330 440 470V690"/><path d="M280 262V690M280 262C216 280 184 360 184 470V690M280 262C344 280 376 360 376 470V690M280 262C246 290 232 370 232 470V690M280 262C314 290 328 370 328 470V690" stroke-width="5"/><path d="M120 470H440"/><circle cx="280" cy="236" r="22"/></g>
    <rect x="100" y="686" width="360" height="30" rx="6" fill="#e8b23a"/>
    ${text(280, 812, 52, "Galada", "#e98aa0", "শরদিন্দু বন্দ্যোপাধ্যায়", mid)}`],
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
