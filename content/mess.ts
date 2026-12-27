// The Mess: a week of cooking. One pot a day makes two meals, lunch and dinner.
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
const checkChicken = "Cut into the thickest piece. The juices should run clear with no pink at the bone (74°C on a thermometer).";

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
        { text: "Pat the chicken dry and make two deep cuts in each big piece. Mix it with the curd, haldi, half the ginger garlic paste, half the chilli powder, half the garam masala and half the salt. Leave it for 20 minutes, or overnight in the fridge.", minutes: 20, timer: "Marinade" },
        { text: "Heat the air fryer to 200°C for 3 minutes. Lay the pieces in one layer with gaps, in two batches if they touch.", minutes: 3, timer: "Heat the air fryer" },
        { text: "Cook at 180°C. Start the masala while it cooks.", minutes: 12, timer: "Grill, first side" },
        { text: "For the masala, heat 1 tsp of the oil in the pan. Add the jeera, then the onion, and cook until deep brown. If it sticks, add a splash of water, not more oil.", minutes: 8, timer: "Brown the onion" },
        { text: "When the first side is done, turn the chicken, brush on the other 1 tsp of oil and cook at 200°C until the edges char.", minutes: 8, timer: "Grill, second side" },
        { text: "Add the rest of the ginger garlic paste and the green chilli to the onion and stir for 1 minute. Add the tomato, dhania powder and the rest of the chilli powder and salt. Cook until thick and jammy.", minutes: 6, timer: "Cook the tomato" },
        { text: "Stir in 100 ml hot water, the rest of the garam masala and the kasuri methi. Simmer to a thick masala you can scoop with paratha.", minutes: 3, timer: "Simmer the masala" },
        { text: `${checkChicken} Give big pieces 3 more minutes if they need it.` },
        { text: "Add the chicken and its juices to the masala and turn the pieces until coated.", minutes: 2, timer: "Coat the chicken" },
        split,
      ],
    },
    sabzi: {
      name: "Mustard beans",
      kcal: 69,
      protein: 3,
      ingredients: [g("Beans", 300, veg, "cut small"), tsp("Oil", 1), tsp("Mustard seeds", 0.5), tsp("Haldi", 0.25), tsp("Salt", 0.5)],
      steps: [
        { text: "Heat the oil in the pan and let the mustard seeds pop. Add the beans, haldi and salt and stir for 1 minute." },
        { text: "Add 3 tbsp water, cover and cook on low until tender but still green. Uncover for the last minute to dry it.", minutes: 9, timer: "Beans" },
      ],
    },
  },
  {
    day: "Tuesday",
    short: "Tue",
    time: "45 min",
    gear: "Cooker, pan",
    ahead: "Nothing",
    pot: {
      name: "Dal chicken",
      kcal: 313,
      protein: 32,
      ingredients: [
        chicken(350), g("Masoor dal", 50, dry), g("Onion", 75, veg, "sliced"), g("Tomato", 100, veg, "chopped"), pc("Green chilli", 1, veg, "slit"),
        paste(1), tsp("Oil", 2), tsp("Jeera", 1), tsp("Haldi", 0.5), tsp("Red chilli powder", 1), tsp("Dhania powder", 1), tsp("Garam masala", 0.5), tsp("Salt", 1),
      ],
      steps: [
        { text: "Rinse the dal until the water runs clear, then soak it.", minutes: 15, timer: "Soak the dal" },
        { text: "Heat the oil in the cooker on medium. Add the jeera, then the onion, and cook until golden.", minutes: 6, timer: "Onion" },
        { text: "Stir in the ginger garlic paste and green chilli for 1 minute. Add the tomato, haldi, chilli powder, dhania powder and salt. Cook until soft.", minutes: 4, timer: "Cook the tomato" },
        { text: "Add the chicken on high heat and turn it in the masala.", minutes: 4, timer: "Sear the chicken" },
        { text: "Drain the dal and add it with 350 ml water. Close the lid and cook on medium for 3 whistles. Switch off and let the pressure drop by itself.", minutes: 10, timer: "Let the pressure drop" },
        { text: `Open and stir hard so the dal breaks into the gravy. Add the garam masala. Add hot water if it is too thick. ${checkChicken}` },
        split,
      ],
    },
    sabzi: {
      name: "Jeera cabbage",
      kcal: 60,
      protein: 2,
      ingredients: [g("Cabbage", 300, veg, "shredded"), tsp("Oil", 1), tsp("Jeera", 0.5), tsp("Haldi", 0.25), tsp("Salt", 0.5)],
      steps: [
        { text: "Heat the oil in the pan on high and crackle the jeera. Add the cabbage, haldi and salt." },
        { text: "Toss often. Stop while it still has some bite. It needs no water.", minutes: 6, timer: "Cabbage" },
      ],
    },
  },
  {
    day: "Wednesday",
    short: "Wed",
    time: "40 min",
    gear: "Air fryer, pan",
    ahead: "Marinate on Tuesday night",
    pot: {
      name: "Tandoori chicken",
      kcal: 302,
      protein: 37,
      ingredients: [
        chicken(500), g("Curd", 100, dairy, "thick"), pc("Lemon", 1, veg), paste(1), tsp("Oil", 2), tsp("Kashmiri chilli powder", 2),
        tsp("Dhania powder", 1), tsp("Jeera powder", 1), tsp("Garam masala", 1), tsp("Kasuri methi", 1, "crushed"), tsp("Salt", 1),
      ],
      steps: [
        { text: "Pat the chicken dry and make two deep cuts in each big piece. Rub in the salt, half the lemon juice and half the chilli powder.", minutes: 10, timer: "First marinade" },
        { text: "Mix the curd with everything else except the oil and the rest of the lemon. Coat the chicken. Leave it in the fridge for at least 30 minutes. Overnight is much better.", minutes: 30, timer: "Second marinade" },
        { text: "Heat the air fryer to 200°C for 3 minutes. Shake off extra marinade and lay the pieces in one layer with gaps. Do two batches if they touch. Throw the leftover marinade away.", minutes: 3, timer: "Heat the air fryer" },
        { text: "Cook at 180°C.", minutes: 12, timer: "First side" },
        { text: "Turn the pieces, brush on the oil and cook at 200°C until the edges char.", minutes: 8, timer: "Second side" },
        { text: `${checkChicken} Take small pieces out early and give big ones 3 more minutes.` },
        { text: "Rest for 5 minutes, then squeeze over the rest of the lemon.", minutes: 5, timer: "Rest" },
        split,
      ],
    },
    sabzi: {
      name: "Dry gobi",
      kcal: 60,
      protein: 3,
      ingredients: [g("Cauliflower", 300, veg, "small florets"), tsp("Oil", 1), tsp("Jeera", 0.5), tsp("Haldi", 0.25), tsp("Dhania powder", 1), tsp("Salt", 0.5)],
      steps: [
        { text: "Heat the oil in the pan and crackle the jeera. Add the cauliflower, haldi, dhania powder and salt and toss." },
        { text: "Add 3 tbsp water, cover and cook on low until a knife goes in easily.", minutes: 8, timer: "Steam the gobi" },
        { text: "Uncover, turn the heat up and brown it.", minutes: 3, timer: "Brown the gobi" },
      ],
    },
  },
  {
    day: "Thursday",
    short: "Thu",
    time: "75 min",
    gear: "Cooker, pan",
    ahead: "Soak the rajma on Wednesday night",
    pot: {
      name: "Soya rajma",
      kcal: 322,
      protein: 29,
      ingredients: [
        g("Soya chunks", 80, dry, "weighed dry"), g("Rajma", 60, dry, "weighed dry"), g("Onion", 100, veg, "finely chopped"), g("Tomato", 150, veg, "grated or finely chopped"),
        paste(1), tsp("Oil", 2), tsp("Jeera", 0.5), tsp("Haldi", 0.5), tsp("Red chilli powder", 1), tsp("Dhania powder", 2), tsp("Garam masala", 0.5), tsp("Kasuri methi", 1, "crushed"), tsp("Salt", 1),
      ],
      steps: [
        { text: "The night before, cover the rajma with plenty of water and soak it for at least 8 hours." },
        { text: "Drain and rinse the rajma. Put it in the cooker with 500 ml fresh water and half the salt. Bring to 1 whistle on high, then turn to low.", minutes: 20, timer: "Rajma on low" },
        { text: "Switch off and let the pressure drop by itself.", minutes: 15, timer: "Let the pressure drop" },
        { text: "Press a bean between two fingers. It must crush with no hard centre. If it doesn't, cook for 3 more whistles. Undercooked rajma can make you ill." },
        { text: "Meanwhile, pour boiling water over the soya chunks. Drain, rinse and squeeze them hard, twice.", minutes: 10, timer: "Soak the soya" },
        { text: "Heat the oil in the pan. Add the jeera, then the onion, and cook until brown.", minutes: 8, timer: "Brown the onion" },
        { text: "Add the ginger garlic paste for 1 minute, then the tomato, the powders except garam masala, and the rest of the salt. Cook until thick.", minutes: 5, timer: "Cook the tomato" },
        { text: "Toss the soya in the masala for 3 minutes. Add the rajma with its water and simmer, crushing a few beans to thicken it.", minutes: 12, timer: "Simmer" },
        { text: "Finish with garam masala and kasuri methi." },
        split,
      ],
    },
    sabzi: {
      name: "Bhindi fry",
      kcal: 72,
      protein: 3,
      ingredients: [g("Bhindi", 300, veg), tsp("Oil", 1), tsp("Jeera", 0.5), tsp("Haldi", 0.25), tsp("Dhania powder", 1), tsp("Salt", 0.5)],
      steps: [
        { text: "Wash the bhindi and dry it completely before cutting, or it turns sticky. Slice it 1 cm thick." },
        { text: "Heat the oil in the pan and crackle the jeera. Add the bhindi in a flat layer and cook on medium, uncovered. Stir only now and then.", minutes: 12, timer: "Bhindi" },
        { text: "Add the haldi, dhania powder and salt at the end and toss for 1 minute." },
      ],
    },
  },
  {
    day: "Friday",
    short: "Fri",
    time: "40 min",
    gear: "Pan, pot",
    ahead: "Nothing",
    pot: {
      name: "Palak paneer with soya",
      kcal: 333,
      protein: 29,
      ingredients: [
        g("Palak", 300, veg, "washed well"), g("Paneer", 100, dairy, "small cubes"), g("Soya chunks", 60, dry, "weighed dry"), g("Onion", 75, veg, "finely chopped"),
        g("Tomato", 75, veg, "finely chopped"), pc("Green chilli", 1, veg, "chopped"), paste(1), tsp("Oil", 1), tsp("Jeera", 0.5), tsp("Dhania powder", 1), tsp("Garam masala", 0.5), tsp("Salt", 0.75),
      ],
      steps: [
        { text: "Pour boiling water over the soya chunks. Drain, rinse, squeeze hard twice, then cut them in half.", minutes: 10, timer: "Soak the soya" },
        { text: "Drop the palak into boiling water until it wilts, then move it straight to cold water.", minutes: 2, timer: "Blanch the palak" },
        { text: "Squeeze the palak dry and chop it very fine. You don't need a blender: chop until it is almost a paste." },
        { text: "Heat the oil in the pan. Add the jeera, onion and green chilli and cook until golden.", minutes: 6, timer: "Onion" },
        { text: "Add the ginger garlic paste for 1 minute, then the tomato, dhania powder and salt. Cook until soft.", minutes: 4, timer: "Cook the tomato" },
        { text: "Add the soya and toss for 2 minutes. Add the palak and 100 ml water and simmer.", minutes: 6, timer: "Simmer" },
        { text: "Fold in the paneer and garam masala and warm through. Don't fry the paneer first. That only adds oil.", minutes: 2, timer: "Warm the paneer" },
        split,
      ],
    },
    sabzi: {
      name: "Charred capsicum",
      kcal: 61,
      protein: 2,
      ingredients: [g("Capsicum", 300, veg, "thick strips"), tsp("Oil", 1), tsp("Jeera", 0.5), tsp("Salt", 0.5)],
      steps: [
        { text: "Heat the oil in the pan on high and crackle the jeera. Add the capsicum in a flat layer." },
        { text: "Leave it alone for a minute at a time so the edges char. Salt it at the end.", minutes: 6, timer: "Capsicum" },
      ],
    },
  },
  {
    day: "Saturday",
    short: "Sat",
    time: "45 min",
    gear: "Cooker, pan",
    ahead: "Nothing",
    pot: {
      name: "Andhra chicken curry",
      kcal: 311,
      protein: 36,
      ingredients: [
        chicken(500), g("Onion", 150, veg, "finely chopped"), g("Tomato", 100, veg, "chopped"), pc("Curry leaves, sprig", 2, veg), paste(1.5), tsp("Oil", 2),
        { name: "Dry red chilli", qty: 3, unit: "" }, tsp("Mustard seeds", 0.5), tsp("Haldi", 0.5), tsp("Red chilli powder", 1.5), tsp("Dhania powder", 2), tsp("Black pepper", 1, "crushed"), tsp("Garam masala", 0.5), tsp("Salt", 1),
      ],
      steps: [
        { text: "Heat the oil in the cooker. Pop the mustard seeds, then add the dry chillies and curry leaves for 10 seconds." },
        { text: "Add the onion and cook on medium until deep brown. Add a splash of water if it sticks.", minutes: 10, timer: "Brown the onion" },
        { text: "Stir in the ginger garlic paste for 2 minutes. Add the haldi, chilli powder and dhania powder with 2 tbsp water so they don't burn.", minutes: 2, timer: "Ginger garlic" },
        { text: "Add the chicken and salt on high heat and turn it until none looks raw outside.", minutes: 5, timer: "Sear the chicken" },
        { text: "Add the tomato and 75 ml water. Close the lid and cook on medium for 2 whistles. Switch off and let the pressure drop by itself.", minutes: 10, timer: "Let the pressure drop" },
        { text: `Open, add the pepper and garam masala, and boil it down until thick. ${checkChicken}`, minutes: 5, timer: "Reduce" },
        split,
      ],
    },
    sabzi: {
      name: "Garlic broccoli",
      kcal: 74,
      protein: 4,
      ingredients: [g("Broccoli", 300, veg, "small florets"), pc("Garlic clove", 3, veg, "sliced"), tsp("Oil", 1), tsp("Black pepper", 0.25), tsp("Salt", 0.5)],
      steps: [
        { text: "Put the broccoli in the pan with 4 tbsp water, cover and steam on medium.", minutes: 4, timer: "Steam the broccoli" },
        { text: "Uncover and let the water dry off. Add the oil and garlic and toss on high until the garlic is golden. Season.", minutes: 2, timer: "Garlic" },
      ],
    },
  },
  {
    day: "Sunday",
    short: "Sun",
    time: "40 min",
    gear: "Air fryer, pan",
    ahead: "Marinate on Saturday night",
    pot: {
      name: "Pepper chicken",
      kcal: 302,
      protein: 37,
      ingredients: [
        chicken(500), g("Curd", 100, dairy, "thick"), pc("Lemon", 1, veg), pc("Curry leaves, sprig", 2, veg, "chopped"), paste(1), tsp("Oil", 2),
        tsp("Black pepper", 2, "freshly crushed"), tsp("Jeera powder", 1), tsp("Dhania powder", 1), tsp("Haldi", 0.25), tsp("Salt", 1),
      ],
      steps: [
        { text: "Pat the chicken dry and make two deep cuts in each big piece. Mix it with everything except the oil and half the lemon. Leave it in the fridge for at least 30 minutes, or overnight.", minutes: 30, timer: "Marinade" },
        { text: "Heat the air fryer to 200°C for 3 minutes. Lay the pieces in one layer with gaps, in two batches if they touch. Throw the leftover marinade away.", minutes: 3, timer: "Heat the air fryer" },
        { text: "Cook at 180°C.", minutes: 12, timer: "First side" },
        { text: "Turn the pieces, brush on the oil and cook at 200°C until browned.", minutes: 8, timer: "Second side" },
        { text: `${checkChicken} Take small pieces out early and give big ones 3 more minutes.` },
        { text: "Rest for 5 minutes. Finish with the rest of the lemon and more pepper.", minutes: 5, timer: "Rest" },
        split,
      ],
    },
    sabzi: {
      name: "Beans and gobi",
      kcal: 65,
      protein: 3,
      ingredients: [g("Beans", 150, veg, "cut small"), g("Cauliflower", 150, veg, "small florets"), tsp("Oil", 1), tsp("Mustard seeds", 0.5), tsp("Haldi", 0.25), tsp("Salt", 0.5)],
      steps: [
        { text: "Heat the oil in the pan and pop the mustard seeds. Add the vegetables, haldi and salt and toss." },
        { text: "Add 4 tbsp water, cover and cook on low until tender. Uncover at the end to dry it.", minutes: 10, timer: "Beans and gobi" },
      ],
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
  ["Eggs", "Boil 3 in the egg boiler while the pot cooks: 10 minutes for firm yolks. Cool them in cold water so they peel cleanly."],
  ["Paratha", "Cook it straight from frozen on a dry pan, medium heat, 2 minutes a side. No oil or ghee. It already has enough. Crush it lightly between your palms to open the layers."],
  ["Lunch box", "Chill the box and keep it in the office fridge, or carry it with an ice pack. Cooked food should not sit warm for more than 2 hours."],
  ["Dinner", "Reheat until it steams all the way through: anything with masala in the pan with a splash of water, dry air fryer chicken at 180°C for 6 minutes. Reheat it only once."],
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
