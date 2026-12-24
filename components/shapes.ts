/** The outline of a piece of paper torn by hand, as a CSS polygon. Seeded, so it is the same on every build. */
export function torn(ratio: number, seed: number, depth = 5) {
  let n = seed * 7919 + 13;
  const roll = () => {
    n = (n * 16807) % 2147483647;
    return n / 2147483647;
  };
  const [w, h] = [100, 100 / ratio];
  const points: string[] = [];
  let level = 0.5;
  const side = (length: number, place: (along: number, depth: number) => number[]) => {
    // Stops short of the corners, or they stick out as specks
    for (let along = depth; along < length - depth; along += 3) {
      level = Math.min(1, Math.max(0, level + (roll() - 0.5) * 0.6));
      const [x, y] = place(along, depth * level);
      points.push(`${x.toFixed(1)}% ${((y / h) * 100).toFixed(1)}%`);
    }
  };
  side(w, (a, d) => [a, d]);
  side(h, (a, d) => [w - d, a]);
  side(w, (a, d) => [w - a, h - d]);
  side(h, (a, d) => [d, h - a]);
  return `polygon(${points.join(",")})`;
}
