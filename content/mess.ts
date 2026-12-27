// The Mess: a week of cooking. One main dish a day makes two meals, lunch and dinner.
// kcal and protein are for one meal. The shopping list is added up from the amounts here.

export type Shop = "Meat and eggs" | "Vegetables and fruit" | "Dairy and frozen" | "Dry goods";

export type Ingredient = {
  name: string;
  qty: number;
  unit: string;
  shop?: Shop; // Left out for spices, oil and salt, which are not bought weekly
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
  time: string;
  gear: string;
  ahead: string;
  pot: Dish;
  sabzi: Dish;
};

const meat: Shop = "Meat and eggs";
const veg: Shop = "Vegetables and fruit";
const dairy: Shop = "Dairy and frozen";
const dry: Shop = "Dry goods";

const g = (name: string, qty: number, shop: Shop, note?: string): Ingredient => ({ name, qty, unit: "g", shop, note });
const pc = (name: string, qty: number, shop: Shop, note?: string): Ingredient => ({ name, qty, unit: "", shop, note });
const tsp = (name: string, qty: number, note?: string): Ingredient => ({ name, qty, unit: "tsp", note });
const paste = (qty: number): Ingredient => ({ name: "Ginger garlic paste", qty, unit: "tbsp" });
const chicken = (qty: number) => g("Chicken, skinless curry cut", qty, meat, "weighed raw, with bone");

const split: Step = { text: "Weigh the finished dish and divide it in two. Pack one half for lunch. The other goes in the fridge for dinner within 2 hours." };
const done = "Cut into the thickest piece. The juices should run clear with no pink at the bone (74°C on a thermometer). Give big pieces 3 more minutes if they need it.";
const heat: Step = { text: "Heat the air fryer to 200°C for 3 minutes. Shake off extra marinade and lay the pieces in one layer with gaps, in two batches if they touch. Throw leftover marinade away.", minutes: 3, timer: "Heat the air fryer" };
const firstSide: Step = { text: "Cook at 180°C. Start the masala while it cooks.", minutes: 12, timer: "Grill, first side" };
const secondSide: Step = { text: "Turn the pieces, brush on 1 tsp of the oil and cook at 200°C until the edges char.", minutes: 8, timer: "Grill, second side" };

/** Vegetables in the air fryer: toss, cook, shake once. Powders only, as whole seeds blow around. */
const fried = (temp: number, minutes: number, timer: string, look: string): Step[] => [
  { text: "Toss with the oil, spices and salt in a bowl until everything is lightly coated." },
  { text: `Air fry at ${temp}°C. Shake or turn halfway. ${look}`, minutes, timer },
];

export const week: Day[] = [
  {
    day: "Monday",
    short: "Mon",
    time: "50 min",
    gear: "Air fryer, pan",
    ahead: "Marinate on Sunday night if you can",
    pot: {
      name: "Grilled chicken masala",
      kcal: 320,
      protein: 37,
      ingredients: [
        chicken(500), g("Curd", 50, dairy, "thick"), g("Onion", 100, veg, "finely chopped"), g("Tomato", 150, veg, "grated or finely chopped"),
        pc("Green chilli", 1, veg, "slit"), paste(1), tsp("Oil", 2), tsp("Jeera", 0.5), tsp("Haldi", 0.5), tsp("Kashmiri chilli powder", 2),
        tsp("Dhania powder", 2), tsp("Garam masala", 1), tsp("Kasuri methi", 1, "crushed"), tsp("Salt", 1),
      ],
      steps: [
        { text: "Pat the chicken dry and make two deep cuts in each big piece. Mix it with the curd, haldi, and half each of the ginger garlic paste, chilli powder, garam masala and salt. Leave it for 20 minutes, or overnight in the fridge.", minutes: 20, timer: "Marinade" },
        heat,
        firstSide,
        { text: "For the masala, heat 1 tsp oil in the pan. Add the jeera, then the onion, and cook until deep brown. If it sticks, add a splash of water, not more oil.", minutes: 8, timer: "Brown the onion" },
        secondSide,
        { text: "Add the rest of the ginger garlic paste and the green chilli to the onion for 1 minute. Add the tomato, dhania powder and the rest of the chilli powder and salt. Cook until thick and jammy.", minutes: 6, timer: "Cook the tomato" },
        { text: "Stir in 100 ml hot water, the rest of the garam masala and the kasuri methi. Simmer to a thick masala you can scoop with paratha.", minutes: 3, timer: "Simmer the masala" },
        { text: done },
        { text: "Add the chicken and its juices to the masala and turn the pieces until coated.", minutes: 2, timer: "Coat the chicken" },
        split,
      ],
    },
    sabzi: {
      name: "Masala beans",
      kcal: 69,
      protein: 3,
      ingredients: [g("Beans", 300, veg, "whole or halved, dried well"), tsp("Oil", 1), tsp("Jeera powder", 0.5), tsp("Haldi", 0.25), tsp("Salt", 0.5)],
      steps: fried(190, 10, "Beans", "They are ready when wrinkled and browned in spots."),
    },
  },
  {
    day: "Tuesday",
    short: "Tue",
    time: "50 min",
    gear: "Air fryer, cooker",
    ahead: "Nothing",
    pot: {
      name: "Grilled chicken with dal",
      kcal: 313,
      protein: 32,
      ingredients: [
        chicken(350), g("Masoor dal", 50, dry), g("Onion", 75, veg, "finely chopped"), g("Tomato", 100, veg, "chopped"), pc("Green chilli", 1, veg, "slit"),
        paste(1), tsp("Oil", 2), tsp("Jeera", 1), tsp("Haldi", 0.5), tsp("Red chilli powder", 1), tsp("Dhania powder", 1), tsp("Garam masala", 0.5), tsp("Salt", 1),
      ],
      steps: [
        { text: "Pat the chicken dry and make two deep cuts in each big piece. Rub in half each of the ginger garlic paste, haldi, chilli powder and salt.", minutes: 15, timer: "Marinade" },
        heat,
        { text: "Cook at 180°C. Start the dal while it cooks.", minutes: 12, timer: "Grill, first side" },
        { text: "Heat 1 tsp oil in the cooker. Add the jeera, then the onion, and cook until golden.", minutes: 5, timer: "Onion" },
        { text: "Add the rest of the ginger garlic paste, the green chilli, tomato, dhania powder and the rest of the haldi, chilli powder and salt. Cook until soft.", minutes: 4, timer: "Cook the tomato" },
        { text: "Rinse the dal and add it with 250 ml water. Close the lid, cook on medium for 2 whistles, switch off and let the pressure drop by itself.", minutes: 8, timer: "Let the pressure drop" },
        secondSide,
        { text: done },
        { text: "Open the cooker, beat the dal smooth and add the garam masala. Boil it down until thick enough to scoop, then add the chicken and its juices.", minutes: 3, timer: "Thicken the dal" },
        split,
      ],
    },
    sabzi: {
      name: "Charred cabbage",
      kcal: 60,
      protein: 2,
      ingredients: [g("Cabbage", 300, veg, "2 cm thick wedges, core on"), tsp("Oil", 1), tsp("Jeera powder", 0.5), tsp("Red chilli powder", 0.25), tsp("Salt", 0.5)],
      steps: [
        { text: "Mix the oil, spices and salt and brush it on both sides of the wedges. The core holds the leaves together so they don't fly about." },
        { text: "Air fry at 180°C. Turn halfway. The edges should be dark and the core tender.", minutes: 13, timer: "Cabbage" },
      ],
    },
  },
  {
    day: "Wednesday",
    short: "Wed",
    time: "45 min",
    gear: "Air fryer",
    ahead: "Marinate on Tuesday night",
    pot: {
      name: "Tandoori chicken",
      kcal: 332,
      protein: 39,
      ingredients: [
        chicken(500), g("Curd", 200, dairy, "thick, half for the dip"), pc("Lemon", 1, veg), pc("Green chilli", 1, veg, "finely chopped"), pc("Coriander, small bunch", 1, veg, "finely chopped"), paste(1), tsp("Oil", 2),
        tsp("Kashmiri chilli powder", 2), tsp("Dhania powder", 1), tsp("Jeera powder", 1), tsp("Garam masala", 1), tsp("Kasuri methi", 1, "crushed"), tsp("Salt", 1.25),
      ],
      steps: [
        { text: "Pat the chicken dry and make two deep cuts in each big piece. Rub in 1 tsp salt, half the lemon juice and half the chilli powder.", minutes: 10, timer: "First marinade" },
        { text: "Mix half the curd with 1 tsp oil, the ginger garlic paste and the rest of the spices. Coat the chicken. Leave it in the fridge for at least 30 minutes. Overnight is much better.", minutes: 30, timer: "Second marinade" },
        heat,
        { text: "Cook at 180°C.", minutes: 12, timer: "Grill, first side" },
        secondSide,
        { text: done },
        { text: "For the dip, stir the coriander, green chilli and ¼ tsp salt into the other half of the curd, kept separate from the raw chicken. This is what you scoop with the paratha." },
        { text: "Rest the chicken for 5 minutes, then squeeze over the rest of the lemon.", minutes: 5, timer: "Rest" },
        { text: "Weigh the chicken and dip and divide each in two. Pack the dip in its own small box. Keep the dinner half in the fridge, within 2 hours." },
      ],
    },
    sabzi: {
      name: "Tandoori gobi",
      kcal: 60,
      protein: 3,
      ingredients: [g("Cauliflower", 300, veg, "small florets, dried well"), tsp("Oil", 1), tsp("Kashmiri chilli powder", 0.5), tsp("Dhania powder", 1), tsp("Haldi", 0.25), tsp("Salt", 0.5)],
      steps: fried(190, 13, "Gobi", "A knife should go in easily and the tips should be brown."),
    },
  },
  {
    day: "Thursday",
    short: "Thu",
    time: "75 min",
    gear: "Air fryer, cooker, pan",
    ahead: "Soak the rajma on Wednesday night",
    pot: {
      name: "Soya tikka rajma",
      kcal: 330,
      protein: 30,
      ingredients: [
        g("Soya chunks", 80, dry, "weighed dry"), g("Rajma", 60, dry, "weighed dry"), g("Curd", 50, dairy, "thick"), g("Onion", 100, veg, "finely chopped"), g("Tomato", 150, veg, "grated or finely chopped"),
        paste(1), tsp("Oil", 2), tsp("Jeera", 0.5), tsp("Haldi", 0.5), tsp("Kashmiri chilli powder", 2), tsp("Dhania powder", 2), tsp("Garam masala", 1), tsp("Kasuri methi", 1, "crushed"), tsp("Salt", 1),
      ],
      steps: [
        { text: "The night before, cover the rajma with plenty of water and soak it for at least 8 hours." },
        { text: "Drain and rinse the rajma. Put it in the cooker with 500 ml fresh water and half the salt. Bring to 1 whistle on high, then turn to low. Rajma has to be boiled, so the air fryer can't do this part.", minutes: 20, timer: "Rajma on low" },
        { text: "Switch off and let the pressure drop by itself.", minutes: 15, timer: "Let the pressure drop" },
        { text: "Press a bean between two fingers. It must crush with no hard centre. If it doesn't, cook for 3 more whistles. Undercooked rajma can make you ill." },
        { text: "Meanwhile, pour boiling water over the soya chunks. Drain, rinse and squeeze them hard, twice. They must be dry to crisp up.", minutes: 10, timer: "Soak the soya" },
        { text: "Mix the soya with the curd, 1 tsp oil, and half each of the ginger garlic paste, chilli powder, garam masala and haldi. Air fry at 180°C in one layer, shaking halfway, until the edges are crisp.", minutes: 10, timer: "Soya tikka" },
        { text: "Heat 1 tsp oil in the pan. Add the jeera, then the onion, and cook until brown.", minutes: 8, timer: "Brown the onion" },
        { text: "Add the rest of the ginger garlic paste for 1 minute, then the tomato, dhania powder and the rest of the haldi, chilli powder and salt. Cook until thick.", minutes: 5, timer: "Cook the tomato" },
        { text: "Add the rajma with its water and simmer, crushing a few beans to thicken it.", minutes: 10, timer: "Simmer" },
        { text: "Stir in the soya tikka, kasuri methi and the rest of the garam masala.", minutes: 2, timer: "Coat the soya" },
        split,
      ],
    },
    sabzi: {
      name: "Crisp bhindi",
      kcal: 72,
      protein: 3,
      ingredients: [g("Bhindi", 300, veg, "slit lengthwise"), tsp("Oil", 1), tsp("Haldi", 0.25), tsp("Dhania powder", 1), tsp("Red chilli powder", 0.25), tsp("Salt", 0.5)],
      steps: [
        { text: "Wash the bhindi and dry it completely before cutting, or it turns sticky. Toss it with the oil and spices. Keep the salt for the end." },
        { text: "Air fry at 190°C in a loose layer. Shake every 4 minutes. Salt it when it comes out.", minutes: 12, timer: "Bhindi" },
      ],
    },
  },
  {
    day: "Friday",
    short: "Fri",
    time: "45 min",
    gear: "Air fryer, pan",
    ahead: "Nothing",
    pot: {
      name: "Grilled paneer and soya palak",
      kcal: 333,
      protein: 29,
      ingredients: [
        g("Palak", 300, veg, "washed well"), g("Paneer", 100, dairy, "2 cm cubes"), g("Soya chunks", 60, dry, "weighed dry"), g("Onion", 75, veg, "finely chopped"),
        g("Tomato", 75, veg, "finely chopped"), pc("Green chilli", 1, veg, "chopped"), paste(1), tsp("Oil", 1), tsp("Jeera", 0.5), tsp("Kashmiri chilli powder", 1), tsp("Dhania powder", 1), tsp("Garam masala", 0.5), tsp("Salt", 0.75),
      ],
      steps: [
        { text: "Pour boiling water over the soya chunks. Drain, rinse and squeeze hard twice.", minutes: 10, timer: "Soak the soya" },
        { text: "Toss the soya and paneer with half the oil, the chilli powder and a pinch of the salt. Air fry the soya alone at 180°C.", minutes: 5, timer: "Soya" },
        { text: "Add the paneer to the basket and cook both until golden at the edges. Any longer and paneer turns rubbery.", minutes: 6, timer: "Paneer and soya" },
        { text: "Meanwhile, drop the palak into boiling water until it wilts, then move it straight to cold water.", minutes: 2, timer: "Blanch the palak" },
        { text: "Squeeze the palak dry and chop it very fine, almost to a paste. You don't need a blender." },
        { text: "Heat the rest of the oil in the pan. Add the jeera, onion and green chilli and cook until golden.", minutes: 6, timer: "Onion" },
        { text: "Add the ginger garlic paste for 1 minute, then the tomato, dhania powder and the rest of the salt. Cook until soft.", minutes: 4, timer: "Cook the tomato" },
        { text: "Add the palak and 100 ml water and simmer until thick.", minutes: 5, timer: "Simmer" },
        { text: "Fold in the grilled paneer, soya and garam masala.", minutes: 1, timer: "Warm through" },
        split,
      ],
    },
    sabzi: {
      name: "Charred capsicum",
      kcal: 61,
      protein: 2,
      ingredients: [g("Capsicum", 300, veg, "big squares"), tsp("Oil", 1), tsp("Jeera powder", 0.5), tsp("Salt", 0.5)],
      steps: fried(200, 9, "Capsicum", "The skin should blister and blacken in spots."),
    },
  },
  {
    day: "Saturday",
    short: "Sat",
    time: "50 min",
    gear: "Air fryer, pan",
    ahead: "Marinate on Friday night if you can",
    pot: {
      name: "Andhra grilled chicken",
      kcal: 311,
      protein: 36,
      ingredients: [
        chicken(500), g("Onion", 150, veg, "finely chopped"), g("Tomato", 100, veg, "chopped"), pc("Curry leaves, sprig", 2, veg), paste(1.5), tsp("Oil", 2),
        { name: "Dry red chilli", qty: 3, unit: "" }, tsp("Mustard seeds", 0.5), tsp("Haldi", 0.5), tsp("Red chilli powder", 1.5), tsp("Dhania powder", 2), tsp("Black pepper", 1, "crushed"), tsp("Garam masala", 0.5), tsp("Salt", 1),
      ],
      steps: [
        { text: "Pat the chicken dry and make two deep cuts in each big piece. Rub in the haldi, pepper, and half each of the ginger garlic paste, chilli powder and salt. Leave it for 20 minutes, or overnight in the fridge.", minutes: 20, timer: "Marinade" },
        heat,
        firstSide,
        { text: "Heat 1 tsp oil in the pan. Pop the mustard seeds, then add the dry chillies and curry leaves for 10 seconds. Add the onion and cook until deep brown, with a splash of water if it sticks.", minutes: 10, timer: "Brown the onion" },
        secondSide,
        { text: "Add the rest of the ginger garlic paste to the onion for 1 minute. Add the tomato, dhania powder and the rest of the chilli powder and salt. Cook until thick.", minutes: 5, timer: "Cook the tomato" },
        { text: "Stir in 100 ml hot water and the garam masala and simmer to a thick masala.", minutes: 3, timer: "Simmer the masala" },
        { text: done },
        { text: "Add the chicken and its juices and turn the pieces until coated.", minutes: 2, timer: "Coat the chicken" },
        split,
      ],
    },
    sabzi: {
      name: "Garlic broccoli",
      kcal: 74,
      protein: 4,
      ingredients: [g("Broccoli", 300, veg, "small florets"), pc("Garlic clove", 3, veg, "finely chopped"), tsp("Oil", 1), tsp("Black pepper", 0.25), tsp("Salt", 0.5)],
      steps: [
        { text: "Toss the broccoli with the oil, pepper, salt and 1 tbsp water, which stops the tips burning." },
        { text: "Air fry at 180°C. Shake halfway, and add the garlic for the last 2 minutes so it doesn't burn.", minutes: 8, timer: "Broccoli" },
      ],
    },
  },
  {
    day: "Sunday",
    short: "Sun",
    time: "50 min",
    gear: "Air fryer, pan",
    ahead: "Marinate on Saturday night",
    pot: {
      name: "Pepper chicken masala",
      kcal: 331,
      protein: 38,
      ingredients: [
        chicken(500), g("Curd", 100, dairy, "thick"), g("Onion", 100, veg, "finely chopped"), g("Tomato", 100, veg, "chopped"), pc("Lemon", 1, veg), pc("Curry leaves, sprig", 2, veg), paste(1), tsp("Oil", 2),
        tsp("Black pepper", 2, "freshly crushed"), tsp("Jeera powder", 1), tsp("Dhania powder", 1), tsp("Haldi", 0.25), tsp("Salt", 1),
      ],
      steps: [
        { text: "Pat the chicken dry and make two deep cuts in each big piece. Mix it with the curd, haldi, jeera powder, half the lemon juice, and half each of the ginger garlic paste, pepper and salt. Leave it in the fridge for at least 30 minutes, or overnight.", minutes: 30, timer: "Marinade" },
        heat,
        firstSide,
        { text: "Heat 1 tsp oil in the pan. Add the curry leaves for 10 seconds, then the onion, and cook until deep brown.", minutes: 8, timer: "Brown the onion" },
        secondSide,
        { text: "Add the rest of the ginger garlic paste to the onion for 1 minute. Add the tomato, dhania powder and the rest of the salt. Cook until thick.", minutes: 5, timer: "Cook the tomato" },
        { text: "Stir in 100 ml hot water and the rest of the pepper and simmer to a thick masala.", minutes: 3, timer: "Simmer the masala" },
        { text: done },
        { text: "Add the chicken and its juices, turn the pieces until coated, and finish with the rest of the lemon.", minutes: 2, timer: "Coat the chicken" },
        split,
      ],
    },
    sabzi: {
      name: "Crisp beans and gobi",
      kcal: 65,
      protein: 3,
      ingredients: [g("Beans", 150, veg, "halved"), g("Cauliflower", 150, veg, "small florets"), tsp("Oil", 1), tsp("Jeera powder", 0.5), tsp("Haldi", 0.25), tsp("Salt", 0.5)],
      steps: fried(190, 12, "Beans and gobi", "The gobi should be tender and brown at the tips."),
    },
  },
];

/** The same every day. */
export const breakfast = { time: "7:45 am", name: "3 whole eggs, 1 scoop whey in water", kcal: 340, protein: 43 };
export const snack = { time: "5:00 pm", name: "200 g curd, 30 g roasted chana, 1 orange", kcal: 290, protein: 14 };
export const paratha = { kcal: 250, protein: 7 };

export const daily: Ingredient[] = [
  pc("Eggs", 3, meat), { name: "Whey, scoop", qty: 1, unit: "", shop: dry }, g("Curd", 200, dairy), g("Roasted chana", 30, dry), pc("Orange", 1, veg), pc("Frozen Malabar paratha", 2, dairy),
];

export const basics = [
  ["Air fryer order", "Sabzi first, while the chicken marinates. Then the chicken. Parathas last. Keep the sabzi covered. It warms up again with the parathas."],
  ["Paratha", "Air fry straight from frozen at 180°C for 6 to 7 minutes, turning once. No oil or ghee. It already has enough. For a softer one, use a dry pan, 2 minutes a side."],
  ["Eggs", "Boil 3 in the egg boiler while the air fryer runs: 10 minutes for firm yolks. Cool them in cold water so they peel cleanly."],
  ["Lunch box", "Chill the box and keep it in the office fridge, or carry it with an ice pack. Cooked food should not sit warm for more than 2 hours."],
  ["Dinner", "Reheat until it steams all the way through: anything with masala in the pan with a splash of water, dry chicken in the air fryer at 180°C for 6 minutes. Reheat it only once."],
  ["Cleaning", "Wash the basket after the chicken and before the parathas. Old fat smokes, and raw marinade should not touch cooked food."],
];

export const shops: Shop[] = [meat, veg, dairy, dry];

export const shopNotes: Record<Shop, string> = {
  "Meat and eggs": "Raw chicken keeps 1 to 2 days in the fridge. Buy it in two trips, or freeze it in day-sized bags and thaw them overnight in the fridge.",
  "Vegetables and fruit": "Buy the palak on Thursday so it is fresh for Friday.",
  "Dairy and frozen": "",
  "Dry goods": "",
};

/** Everything to buy for the week, added up. */
export const shopping = (() => {
  const total = new Map<string, Ingredient>();
  const all = [...week.flatMap(({ pot, sabzi }) => [...pot.ingredients, ...sabzi.ingredients]), ...Array.from({ length: 7 }, () => daily).flat()];
  for (const { name, qty, unit, shop } of all) {
    if (!shop) continue;
    const seen = total.get(name);
    if (seen) seen.qty += qty;
    else total.set(name, { name, qty, unit, shop });
  }
  return [...total.values()];
})();

/** Spices, oil and salt used in the week: check the shelf, no amounts needed. */
export const pantry = [...new Set(week.flatMap(({ pot, sabzi }) => [...pot.ingredients, ...sabzi.ingredients]).filter(({ shop }) => !shop).map(({ name }) => name))].sort();

const fractions: Record<string, string> = { "0.25": "¼", "0.5": "½", "0.75": "¾" };

export function amount({ qty, unit }: Pick<Ingredient, "qty" | "unit">) {
  if (unit === "g" && qty >= 1000) return `${qty / 1000} kg`;
  const whole = Math.floor(qty);
  const part = fractions[String(qty - whole)] ?? "";
  return `${whole || !part ? whole : ""}${part}${unit ? ` ${unit}` : ""}`;
}
