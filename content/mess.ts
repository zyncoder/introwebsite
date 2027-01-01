// The shape of The Mess. The recipes themselves are private, so they live in Supabase (see the README) and not here.
// kcal and protein are for one meal.

export type Ingredient = {
  name: string;
  qty: number;
  unit: string;
  note?: string;
};

export type Step = { text: string; minutes?: number; timer?: string };

export type Dish = {
  name: string;
  kcal: number;
  protein: number;
  ingredients: Ingredient[];
  steps: Step[];
};

export type Day = {
  day: string;
  short: string;
  veg?: true; // No meat and no eggs all day, breakfast included
  time: string;
  gear: string;
  ahead: string;
  pot: Dish;
  sabzi: Dish;
};

const fractions: Record<string, string> = { "0.25": "¼", "0.5": "½", "0.75": "¾" };

export function amount({ qty, unit }: Pick<Ingredient, "qty" | "unit">) {
  if (unit === "g" && qty >= 1000) return `${qty / 1000} kg`;
  const whole = Math.floor(qty);
  const part = fractions[String(qty - whole)] ?? "";
  return `${whole || !part ? whole : ""}${part}${unit ? ` ${unit}` : ""}`;
}

export type Buy = { id: string; name: string; buy: string; use: string };
export type Trip = { id: string; title: string; about: string; items: Buy[] };

type Meal = { time: string; name: string; kcal: number; protein: number };

/** Everything the page shows, as stored in mess_plan. */
export type Plan = {
  week: (Day & { breakfast: Meal })[];
  snack: Meal;
  paratha: { kcal: number; protein: number };
  basics: [string, string][];
  trips: Trip[];
  pantry: string[];
};
