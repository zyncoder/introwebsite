/** Outlines for the things stuck to The Wall, as CSS polygons. Seeded, so they are the same on every build. */

export type Kind = "photo" | "poster" | "page" | "strip" | "stamp" | "sticker" | "film";

function dice(seed: number) {
  let n = seed * 7919 + 13;
  return () => {
    n = (n * 16807) % 2147483647;
    return n / 2147483647;
  };
}

const polygon = (points: number[][]) => `polygon(${points.map(([x, y]) => `${+x.toFixed(2)}% ${+y.toFixed(2)}%`).join(",")})`;

/** Points along the edges of a rectangle, clockwise. `at` turns distance along an edge into depth, both in % of the width. */
function around(ratio: number, step: number, edges: string, at: (along: number) => number, corner = 0) {
  const [w, h] = [100, 100 / ratio];
  const points: number[][] = [];
  const side = (name: string, length: number, place: (along: number, depth: number) => number[]) => {
    const n = edges.includes(name) ? Math.max(2, Math.round(length / step)) : 1;
    for (let i = 0; i < n; i++) {
      const along = (length * i) / n;
      // Leave the corners to the neighbouring tears, or they stick out as specks
      if (n > 1 && (along < corner || along > length - corner)) continue;
      points.push(place(n === 1 && name === "t" && edges.includes("l") ? corner / 2 : along, edges.includes(name) ? at(along) : 0));
    }
  };
  side("t", w, (a, d) => [a, d]);
  side("r", h, (a, d) => [w - d, a]);
  side("b", w, (a, d) => [w - a, h - d]);
  side("l", h, (a, d) => [d, h - a]);
  return points.map(([x, y]) => [x, (y / h) * 100]);
}

/** Paper torn by hand along the edges named (t, r, b, l). */
export function torn(ratio: number, seed: number, edges = "trbl", depth = 2.2) {
  const roll = dice(seed);
  let level = 0.5;
  return polygon(
    around(ratio, 1.7, edges, () => {
      level = Math.min(1, Math.max(0, level + (roll() - 0.5) * 0.7));
      return depth * (0.25 + 0.75 * level) + (roll() - 0.5) * depth * 0.35;
    }, depth),
  );
}

/** A stamp's perforations: half circles bitten out of every edge. */
export function perforated(ratio: number, teeth = 15) {
  const [w, h] = [100, 100 / ratio];
  const points: number[][] = [];
  const side = (length: number, place: (along: number, depth: number) => number[]) => {
    const n = Math.round((teeth * length) / 100);
    const pitch = length / n;
    const r = pitch * 0.31;
    for (let i = 0; i < n; i++) {
      points.push(place(pitch * i, 0));
      for (let k = 0; k <= 6; k++) points.push(place(pitch * (i + 0.5) - r * Math.cos((Math.PI * k) / 6), r * Math.sin((Math.PI * k) / 6)));
    }
  };
  side(w, (a, d) => [a, d]);
  side(h, (a, d) => [w - d, a]);
  side(w, (a, d) => [w - a, h - d]);
  side(h, (a, d) => [d, h - a]);
  return polygon(points.map(([x, y]) => [x, (y / h) * 100]));
}
