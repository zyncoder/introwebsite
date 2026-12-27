// The Mess: a week of cooking. One main dish a day makes two meals, lunch and dinner.
// kcal and protein are for one meal. The grocery list is worked out from the amounts here.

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

const g = (name: string, qty: number, note?: string): Ingredient => ({ name, qty, unit: "g", note });
const pc = (name: string, qty: number, note?: string): Ingredient => ({ name, qty, unit: "", note });
const tsp = (name: string, qty: number, note?: string): Ingredient => ({ name, qty, unit: "tsp", note });
const paste = (qty: number): Ingredient => ({ name: "Ginger garlic paste", qty, unit: "tbsp" });
const chicken = (qty: number) => g("Chicken, skinless curry cut", qty, "weighed raw, with bone");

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

const bhindi: Step[] = [
  { text: "Wash the bhindi and dry it completely before cutting, or it turns sticky. Toss it with the oil and spices. Keep the salt for the end." },
  { text: "Air fry at 190°C in a loose layer. Shake every 4 minutes. Salt it when it comes out.", minutes: 12, timer: "Bhindi" },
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
        chicken(500), g("Curd", 50, "thick"), g("Onion", 100, "finely chopped"), g("Tomato", 150, "grated or finely chopped"),
        pc("Green chilli", 1, "slit"), paste(1), tsp("Oil", 2), tsp("Jeera", 0.5), tsp("Haldi", 0.5), tsp("Kashmiri chilli powder", 2),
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
      ingredients: [g("Beans", 300, "whole or halved, dried well"), tsp("Oil", 1), tsp("Jeera powder", 0.5), tsp("Haldi", 0.25), tsp("Salt", 0.5)],
      steps: fried(190, 10, "Beans", "They are ready when wrinkled and browned in spots."),
    },
  },
  {
    day: "Tuesday",
    short: "Tue",
    veg: true,
    time: "45 min",
    gear: "Air fryer, pan",
    ahead: "Nothing",
    pot: {
      name: "Paneer and soya tikka masala",
      kcal: 342,
      protein: 26,
      ingredients: [
        g("Paneer", 120, "2 cm cubes"), g("Soya chunks", 50, "weighed dry"), g("Curd", 50, "thick"), g("Onion", 75, "finely chopped"), g("Tomato", 150, "grated or finely chopped"),
        pc("Green chilli", 1, "slit"), paste(1), tsp("Oil", 1.5), tsp("Jeera", 0.5), tsp("Haldi", 0.5), tsp("Kashmiri chilli powder", 2), tsp("Dhania powder", 2),
        tsp("Garam masala", 1), tsp("Kasuri methi", 1, "crushed"), tsp("Salt", 1),
      ],
      steps: [
        { text: "Pour boiling water over the soya chunks. Drain, rinse and squeeze them hard, twice. They must be dry to crisp up.", minutes: 10, timer: "Soak the soya" },
        { text: "Mix the curd with ½ tsp oil and half each of the ginger garlic paste, haldi, chilli powder, garam masala and salt. Coat the soya first, then fold in the paneer gently.", minutes: 10, timer: "Marinade" },
        { text: "Air fry the soya alone at 180°C in one layer.", minutes: 5, timer: "Soya" },
        { text: "Add the paneer and cook both until golden at the edges. Any longer and paneer turns rubbery.", minutes: 6, timer: "Paneer and soya" },
        { text: "Meanwhile, heat 1 tsp oil in the pan. Add the jeera, then the onion, and cook until brown. If it sticks, add a splash of water.", minutes: 7, timer: "Brown the onion" },
        { text: "Add the rest of the ginger garlic paste and the green chilli for 1 minute. Add the tomato, dhania powder and the rest of the haldi, chilli powder and salt. Cook until thick and jammy.", minutes: 6, timer: "Cook the tomato" },
        { text: "Stir in 120 ml hot water, the rest of the garam masala and the kasuri methi. Simmer to a thick masala you can scoop with paratha.", minutes: 3, timer: "Simmer the masala" },
        { text: "Fold in the paneer and soya.", minutes: 1, timer: "Coat" },
        split,
      ],
    },
    sabzi: {
      name: "Masala bhindi",
      kcal: 72,
      protein: 3,
      ingredients: [g("Bhindi", 300, "slit lengthwise"), tsp("Oil", 1), tsp("Haldi", 0.25), tsp("Jeera powder", 0.5), tsp("Garam masala", 0.25), tsp("Salt", 0.5)],
      steps: bhindi,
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
        chicken(500), g("Curd", 200, "thick, half for the dip"), pc("Lemon", 1), pc("Green chilli", 1, "finely chopped"), pc("Coriander, small bunch", 1, "finely chopped"), paste(1), tsp("Oil", 2),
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
      name: "Tandoori broccoli",
      kcal: 74,
      protein: 4,
      ingredients: [g("Broccoli", 300, "small florets"), tsp("Oil", 1), tsp("Kashmiri chilli powder", 0.5), tsp("Dhania powder", 1), tsp("Salt", 0.5)],
      steps: [
        { text: "Toss the broccoli with the oil, spices, salt and 1 tbsp water, which stops the tips burning." },
        { text: "Air fry at 180°C. Shake halfway. The stems should be tender and the tips brown.", minutes: 8, timer: "Broccoli" },
      ],
    },
  },
  {
    day: "Thursday",
    short: "Thu",
    time: "50 min",
    gear: "Air fryer, pan",
    ahead: "Marinate on Wednesday night",
    pot: {
      name: "Pepper chicken masala",
      kcal: 331,
      protein: 38,
      ingredients: [
        chicken(500), g("Curd", 100, "thick"), g("Onion", 100, "finely chopped"), g("Tomato", 100, "chopped"), pc("Lemon", 1), pc("Curry leaves, sprig", 2), paste(1), tsp("Oil", 2),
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
      name: "Crisp bhindi",
      kcal: 72,
      protein: 3,
      ingredients: [g("Bhindi", 300, "slit lengthwise"), tsp("Oil", 1), tsp("Haldi", 0.25), tsp("Dhania powder", 1), tsp("Red chilli powder", 0.25), tsp("Salt", 0.5)],
      steps: bhindi,
    },
  },
  {
    day: "Friday",
    short: "Fri",
    time: "50 min",
    gear: "Air fryer, pan",
    ahead: "Marinate on Thursday night",
    pot: {
      name: "Palak chicken",
      kcal: 341,
      protein: 41,
      ingredients: [
        chicken(500), g("Palak", 300, "washed well"), g("Curd", 50, "thick"), g("Onion", 75, "finely chopped"), g("Tomato", 75, "finely chopped"), pc("Green chilli", 1, "chopped"),
        paste(1), tsp("Oil", 2), tsp("Jeera", 0.5), tsp("Haldi", 0.25), tsp("Red chilli powder", 1), tsp("Dhania powder", 1), tsp("Garam masala", 1), tsp("Salt", 1),
      ],
      steps: [
        { text: "Pat the chicken dry and make two deep cuts in each big piece. Mix it with the curd, haldi, and half each of the ginger garlic paste, chilli powder, garam masala and salt. Leave it for 20 minutes, or overnight in the fridge.", minutes: 20, timer: "Marinade" },
        heat,
        { text: "Cook at 180°C. Start the palak while it cooks.", minutes: 12, timer: "Grill, first side" },
        { text: "Drop the palak into boiling water until it wilts, then move it straight to cold water. Squeeze it dry and chop it very fine, almost to a paste.", minutes: 2, timer: "Blanch the palak" },
        { text: "Heat 1 tsp oil in the pan. Add the jeera, onion and green chilli and cook until golden.", minutes: 6, timer: "Onion" },
        secondSide,
        { text: "Add the rest of the ginger garlic paste to the onion for 1 minute, then the tomato, dhania powder and the rest of the chilli powder and salt. Cook until soft.", minutes: 4, timer: "Cook the tomato" },
        { text: "Add the palak and 100 ml water and simmer until thick enough to scoop.", minutes: 5, timer: "Simmer" },
        { text: done },
        { text: "Add the chicken, its juices and the rest of the garam masala and turn the pieces until coated.", minutes: 2, timer: "Coat the chicken" },
        split,
      ],
    },
    sabzi: {
      name: "Charred capsicum",
      kcal: 61,
      protein: 2,
      ingredients: [g("Capsicum", 300, "big squares"), tsp("Oil", 1), tsp("Jeera powder", 0.5), tsp("Salt", 0.5)],
      steps: fried(200, 9, "Capsicum", "The skin should blister and blacken in spots."),
    },
  },
  {
    day: "Saturday",
    short: "Sat",
    veg: true,
    time: "75 min",
    gear: "Air fryer, cooker, pan",
    ahead: "Soak the chole on Friday night",
    pot: {
      name: "Chole with crisp soya",
      kcal: 333,
      protein: 24,
      ingredients: [
        g("Kabuli chana", 80, "weighed dry"), g("Soya chunks", 60, "weighed dry"), g("Onion", 100, "finely chopped"), g("Tomato", 150, "grated or finely chopped"), pc("Green chilli", 1, "slit"),
        paste(1), tsp("Oil", 2), tsp("Jeera", 0.5), tsp("Haldi", 0.5), tsp("Red chilli powder", 1), tsp("Dhania powder", 2), tsp("Black pepper", 0.25, "crushed"), tsp("Garam masala", 1), tsp("Kasuri methi", 1, "crushed"), tsp("Salt", 1),
      ],
      steps: [
        { text: "The night before, cover the chana with plenty of water and soak it for at least 8 hours." },
        { text: "Drain and rinse the chana. Put it in the cooker with 500 ml fresh water and half the salt. Bring to 1 whistle on high, then turn to low.", minutes: 25, timer: "Chole on low" },
        { text: "Switch off and let the pressure drop by itself. The chana should crush easily between two fingers. If not, cook for 3 more whistles.", minutes: 15, timer: "Let the pressure drop" },
        { text: "Meanwhile, pour boiling water over the soya chunks. Drain, rinse and squeeze them hard, twice.", minutes: 10, timer: "Soak the soya" },
        { text: "Toss the soya with 1 tsp oil, the pepper, and half each of the ginger garlic paste and garam masala. Air fry at 180°C in one layer, shaking halfway, until crisp at the edges.", minutes: 10, timer: "Crisp the soya" },
        { text: "Heat 1 tsp oil in the pan. Add the jeera, then the onion, and cook until deep brown.", minutes: 8, timer: "Brown the onion" },
        { text: "Add the rest of the ginger garlic paste and the green chilli for 1 minute. Add the tomato, haldi, chilli powder, dhania powder and the rest of the salt. Cook until thick.", minutes: 6, timer: "Cook the tomato" },
        { text: "Add the chana with its water. Crush a spoonful against the pan to thicken it, and simmer until you can scoop it.", minutes: 10, timer: "Simmer" },
        { text: "Stir in the soya, kasuri methi and the rest of the garam masala.", minutes: 2, timer: "Coat the soya" },
        split,
      ],
    },
    sabzi: {
      name: "Garlic broccoli",
      kcal: 74,
      protein: 4,
      ingredients: [g("Broccoli", 300, "small florets"), pc("Garlic clove", 3, "finely chopped"), tsp("Oil", 1), tsp("Black pepper", 0.25), tsp("Salt", 0.5)],
      steps: [
        { text: "Toss the broccoli with the oil, pepper, salt and 1 tbsp water, which stops the tips burning." },
        { text: "Air fry at 180°C. Shake halfway, and add the garlic for the last 2 minutes so it doesn't burn.", minutes: 8, timer: "Broccoli" },
      ],
    },
  },
  {
    day: "Sunday",
    short: "Sun",
    time: "45 min",
    gear: "Air fryer, pan",
    ahead: "Nothing. Buy the fish in the morning",
    pot: {
      name: "Grilled fish masala",
      kcal: 273,
      protein: 35,
      ingredients: [
        g("Fish, rohu or katla steaks", 500, "2 cm thick, weighed raw with bone"), g("Onion", 75, "finely chopped"), g("Tomato", 150, "grated or finely chopped"), pc("Lemon", 1), pc("Green chilli", 1, "slit"), pc("Curry leaves, sprig", 2),
        paste(1), tsp("Oil", 2), tsp("Mustard seeds", 0.5), tsp("Haldi", 0.75), tsp("Kashmiri chilli powder", 2), tsp("Dhania powder", 1), tsp("Black pepper", 0.5, "crushed"), tsp("Salt", 1),
      ],
      steps: [
        { text: "Pat the fish dry. Rub in the pepper, half the lemon juice, and half each of the ginger garlic paste, haldi, chilli powder and salt. Don't leave it longer than 30 minutes, or the lemon turns it soft.", minutes: 15, timer: "Marinade" },
        { text: "Heat 1 tsp oil in the pan. Pop the mustard seeds, add the curry leaves for 10 seconds, then the onion. Cook until brown.", minutes: 7, timer: "Brown the onion" },
        { text: "Add the rest of the ginger garlic paste and the green chilli for 1 minute. Add the tomato, dhania powder and the rest of the haldi, chilli powder and salt. Cook until thick.", minutes: 6, timer: "Cook the tomato" },
        { text: "Heat the air fryer to 200°C for 3 minutes. Oil the basket lightly from the last 1 tsp and brush the rest on the fish. Lay the steaks in one layer.", minutes: 3, timer: "Heat the air fryer" },
        { text: "Cook at 190°C. Turn gently with a flat spoon.", minutes: 6, timer: "Fish, first side" },
        { text: "Cook the other side. It is done when the thickest part is opaque and flakes off the bone (63°C on a thermometer).", minutes: 5, timer: "Fish, second side" },
        { text: "Stir 120 ml hot water into the masala and simmer. Slide in the fish, spoon the masala over and finish with the rest of the lemon. Don't stir, or it breaks.", minutes: 2, timer: "Coat the fish" },
        split,
      ],
    },
    sabzi: {
      name: "Pepper bhindi",
      kcal: 72,
      protein: 3,
      ingredients: [g("Bhindi", 300, "slit lengthwise"), tsp("Oil", 1), tsp("Haldi", 0.25), tsp("Black pepper", 0.5), tsp("Salt", 0.5)],
      steps: bhindi,
    },
  },
];

/** Paneer takes the place of the eggs on veg days. */
export const breakfast = ({ veg }: Day) => ({
  time: "7:45 am",
  ...(veg ? { name: "75 g grilled paneer, 1 scoop whey in water", kcal: 340, protein: 38 } : { name: "3 whole eggs, 1 scoop whey in water", kcal: 340, protein: 43 }),
});
export const snack = { time: "5:00 pm", name: "200 g curd, 30 g roasted chana, 1 orange", kcal: 290, protein: 14 };
export const paratha = { kcal: 250, protein: 7 };

const daily: Ingredient[] = [pc("Whey, scoop", 1), g("Curd", 200), g("Roasted chana", 30), pc("Orange", 1), pc("Frozen Malabar paratha", 2)];

/** Everything eaten or cooked on a day. */
const all = (d: Day) => [...d.pot.ingredients, ...d.sabzi.ingredients, ...daily, d.veg ? g("Paneer", 75) : pc("Eggs", 3)];

export const basics = [
  ["Air fryer order", "Sabzi first, while the chicken marinates. Then the chicken. Parathas last. Keep the sabzi covered. It warms up again with the parathas."],
  ["Paratha", "Air fry straight from frozen at 180°C for 6 to 7 minutes, turning once. No oil or ghee. It already has enough. For a softer one, use a dry pan, 2 minutes a side."],
  ["Breakfast on veg days", "Cut 75 g paneer into slabs, dust with pepper and salt, and air fry at 180°C for 5 minutes."],
  ["Eggs", "Boil 3 in the egg boiler while the air fryer runs: 10 minutes for firm yolks. Cool them in cold water so they peel cleanly."],
  ["Lunch box", "Chill the box and keep it in the office fridge, or carry it with an ice pack. Cooked food should not sit warm for more than 2 hours."],
  ["Dinner", "Reheat until it steams all the way through: anything with masala in the pan with a splash of water, dry chicken in the air fryer at 180°C for 6 minutes. Warm fish gently in its masala with the lid on. Reheat only once."],
  ["Cleaning", "Wash the basket after chicken or fish and before the parathas. Old fat smokes, and raw marinade should not touch cooked food. Wash it well again the night before a veg day."],
];

/** How each thing is bought. Recipe weights are after trimming, so `trim` adds back the stalks and peel.
    fresh: bought on both trips. week: keeps, so once on trip 1. stock: a pack that lasts, only bought when it runs out.
    sameDay: bought the day it is cooked. */
type Buying = { when: "fresh" | "week" | "stock" | "sameDay"; trim?: number; pack?: number; packs?: string; as?: string };
const buying: Record<string, Buying> = {
  "Chicken, skinless curry cut": { when: "fresh" },
  "Fish, rohu or katla steaks": { when: "sameDay" },
  "Bhindi": { when: "fresh", trim: 1.1 },
  "Broccoli": { when: "fresh", trim: 1.4 },
  "Beans": { when: "fresh", trim: 1.1 },
  "Capsicum": { when: "fresh", trim: 1.2 },
  "Palak": { when: "fresh", trim: 1.5 },
  "Tomato": { when: "fresh", trim: 1.05 },
  "Coriander, small bunch": { when: "fresh", as: "1 small bunch" },
  "Curry leaves, sprig": { when: "fresh", as: "1 small bunch" },
  "Curd": { when: "fresh", pack: 400, packs: "400 g" },
  "Paneer": { when: "fresh", pack: 200, packs: "200 g" },
  "Eggs": { when: "week", pack: 6, packs: "box of 6" },
  "Frozen Malabar paratha": { when: "week", pack: 5, packs: "pack of 5" },
  "Onion": { when: "week", trim: 1.1 },
  "Orange": { when: "week" },
  "Lemon": { when: "week" },
  "Green chilli": { when: "week", as: "50 g" },
  "Garlic clove": { when: "week", as: "1 bulb" },
  "Whey, scoop": { when: "stock", pack: 33, packs: "1 kg tub" },
  "Roasted chana": { when: "stock", pack: 500, packs: "500 g" },
  "Soya chunks": { when: "stock", pack: 1000, packs: "1 kg" },
  "Kabuli chana": { when: "stock", pack: 500, packs: "500 g" },
};
const shopNames: Record<string, string> = { "Garlic clove": "Garlic", "Curry leaves, sprig": "Curry leaves", "Coriander, small bunch": "Coriander", "Whey, scoop": "Whey" };

export type Buy = { id: string; name: string; buy: string; use: string };
export type Trip = { id: string; title: string; about: string; items: Buy[] };

const list = (words: string[]) => (words.length < 2 ? words.join("") : `${words.slice(0, -1).join(", ")} and ${words.at(-1)}`);

/** What the given days need, in the order of the table above. */
function needs(days: number[], when: Buying["when"], trip: string): Buy[] {
  return Object.entries(buying).filter(([, b]) => b.when === when).flatMap(([name, { trim = 1, pack, packs, as }]) => {
    const perDay = days.map((i) => all(week[i]).filter((x) => x.name === name).reduce((n, x) => n + x.qty, 0));
    const qty = perDay.reduce((n, x) => n + x, 0);
    if (!qty) return [];
    const { unit } = week.flatMap(all).find((x) => x.name === name)!;
    const used = days.filter((_, i) => perDay[i]).map((i) => week[i].short);
    const everyDay = daily.some((x) => x.name === name);
    let buy = as ?? amount({ qty: unit === "g" && trim > 1 ? Math.ceil((qty * trim) / 50) * 50 : qty, unit });
    let use = everyDay ? "Every day" : `For ${list(used)}`;
    if (when === "stock") {
      const weeks = Math.floor(pack! / qty);
      buy = packs!;
      use = `Lasts about ${weeks} weeks`;
    } else if (pack) {
      buy = `${Math.ceil(qty / pack)} × ${packs}`;
      use = `${use}. You use ${amount({ qty, unit })}`;
    }
    if (name.startsWith("Chicken") && used.length > 1) use = `Ask for separate bags: ${list(days.flatMap((day, i) => (perDay[i] ? [`${perDay[i]} g for ${week[day].short}`] : [])))}`;
    return [{ id: `${trip}-${name}`, name: shopNames[name] ?? name, buy, use }];
  });
}

const early = [0, 1, 2, 3];
const late = [4, 5, 6];
export const trips: Trip[] = [
  {
    id: "trip-1",
    title: "Trip 1: Sunday evening",
    about: "Cooks Monday to Thursday, plus what keeps all week. Freeze the chicken for Wednesday and Thursday. Move Wednesday's to the fridge on Monday night and Thursday's on Tuesday night.",
    items: [...needs(early, "fresh", "trip-1"), ...needs([...early, ...late], "week", "trip-1")],
  },
  {
    id: "trip-2",
    title: "Trip 2: Thursday evening",
    about: "Cooks Friday to Sunday, except the fish. Freeze the spare paneer for next week.",
    items: needs(late, "fresh", "trip-2"),
  },
  {
    id: "fish",
    title: "Sunday morning",
    about: "Buy the fish the day you cook it. Ask for it cleaned and cut into 2 cm steaks. It should smell of the sea or river, not strong.",
    items: needs(late, "sameDay", "fish"),
  },
  {
    id: "stock",
    title: "Only when you run out",
    about: "One pack lasts for weeks. Tick what you already have.",
    items: needs([...early, ...late], "stock", "stock"),
  },
];

/** Spices, oil and salt used in the week: check the shelf, no amounts needed. */
export const pantry = [...new Set(week.flatMap(({ pot, sabzi }) => [...pot.ingredients, ...sabzi.ingredients]).filter(({ name }) => !(name in buying)).map(({ name }) => name))].sort();
