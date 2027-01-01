// Work out The Mess from its source: node scripts/mess.mjs content/mess.private.ts > content/mess.private.json
// The source is the `source` column of mess_plan. Put the result in `data`. Neither belongs in this public repo.
import { pathToFileURL } from "node:url";

const m = await import(pathToFileURL(process.argv[2]).href);
console.log(JSON.stringify({
  week: m.week.map((day) => ({ ...day, breakfast: m.breakfast(day) })),
  snack: m.snack, paratha: m.paratha, basics: m.basics, trips: m.trips, pantry: m.pantry,
}));
