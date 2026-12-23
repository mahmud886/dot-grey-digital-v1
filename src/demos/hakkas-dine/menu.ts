export type Station = "Noodles" | "Steam" | "Wok" | "Bar";
export type Art =
  | { kind: "noodles"; broth: string; strand: string; top: "beef" | "egg" | "veg" | "prawn" }
  | { kind: "bao"; bun: string; count: number }
  | { kind: "dumpling"; skin: string; dip: string }
  | { kind: "wok"; glaze: string; dark: string; bits: string[] }
  | { kind: "rice"; grain: string; bits: string[] }
  | { kind: "drink"; liquid: string; garnish: "lime" | "mint" | "pearl" };

export type Dish = {
  id: string;
  name: string;
  about: string;
  price: number;
  heat: 0 | 1 | 2 | 3;
  station: Station;
  art: Art;
};

export const categories: { id: string; name: string; dishes: Dish[] }[] = [
  {
    id: "noodles",
    name: "Noodles",
    dishes: [
      {
        id: "dandan",
        name: "Lacquer beef noodles",
        about: "Belt noodles, twelve-hour beef shin, chilli oil, black vinegar and spring onion.",
        price: 520,
        heat: 2,
        station: "Noodles",
        art: { kind: "noodles", broth: "#a3260f", strand: "#ffd98a", top: "beef" },
      },
      {
        id: "chowmein",
        name: "Hakka chow mein",
        about: "Wok-tossed thin noodles, cabbage, carrot, a fried egg.",
        price: 380,
        heat: 1,
        station: "Wok",
        art: { kind: "noodles", broth: "#7a3d12", strand: "#f3b34c", top: "egg" },
      },
      {
        id: "prawnsoup",
        name: "Prawn soup noodles",
        about: "Clear ginger broth, river prawns, soft greens.",
        price: 560,
        heat: 0,
        station: "Noodles",
        art: { kind: "noodles", broth: "#e9b45c", strand: "#fff0c9", top: "prawn" },
      },
      {
        id: "greennoodle",
        name: "Coriander green noodles",
        about: "Coriander oil, lime, crushed peanut. No meat.",
        price: 340,
        heat: 2,
        station: "Noodles",
        art: { kind: "noodles", broth: "#1c5a3a", strand: "#d6e08b", top: "veg" },
      },
    ],
  },
  {
    id: "steam",
    name: "Bao and dumplings",
    dishes: [
      {
        id: "duckbao",
        name: "Smoked duck bao",
        about: "Four steamed buns, tea-smoked duck, pickled cucumber, plum sauce.",
        price: 460,
        heat: 0,
        station: "Steam",
        art: { kind: "bao", bun: "#fff6e2", count: 4 },
      },
      {
        id: "nagabao",
        name: "Naga chicken bao",
        about: "Three red buns with a warning on the menu for a reason.",
        price: 390,
        heat: 3,
        station: "Steam",
        art: { kind: "bao", bun: "#f28a5b", count: 3 },
      },
      {
        id: "potsticker",
        name: "Beef potstickers",
        about: "Six, crisp underneath, with ginger vinegar.",
        price: 360,
        heat: 1,
        station: "Steam",
        art: { kind: "dumpling", skin: "#f6d79a", dip: "#3b160c" },
      },
      {
        id: "jade",
        name: "Jade dumplings",
        about: "Spinach skins, mushroom and glass noodle.",
        price: 320,
        heat: 0,
        station: "Steam",
        art: { kind: "dumpling", skin: "#9ccf9a", dip: "#b8230f" },
      },
    ],
  },
  {
    id: "wok",
    name: "From the wok",
    dishes: [
      {
        id: "chillichicken",
        name: "Chilli chicken",
        about: "The dish everyone came for. Double-fried, dark soy, green chilli, red onion.",
        price: 480,
        heat: 2,
        station: "Wok",
        art: { kind: "wok", glaze: "#c03a12", dark: "#7a1b08", bits: ["#2e9b62", "#d9185b"] },
      },
      {
        id: "szbeef",
        name: "Pepper beef",
        about: "Sliced sirloin, cracked black pepper, capsicum.",
        price: 620,
        heat: 1,
        station: "Wok",
        art: { kind: "wok", glaze: "#6b2a14", dark: "#381208", bits: ["#f7a61c", "#2e9b62"] },
      },
      {
        id: "goldprawn",
        name: "Golden garlic prawns",
        about: "Shell on, fried garlic, curry leaf.",
        price: 680,
        heat: 1,
        station: "Wok",
        art: { kind: "wok", glaze: "#ee8a2e", dark: "#b5500f", bits: ["#1d6e45", "#ffe2a0"] },
      },
      {
        id: "tofu",
        name: "Salt and chilli tofu",
        about: "Crisp outside, custard inside.",
        price: 340,
        heat: 2,
        station: "Wok",
        art: { kind: "wok", glaze: "#f2c868", dark: "#c98f2c", bits: ["#c2141b", "#2e9b62"] },
      },
    ],
  },
  {
    id: "rice",
    name: "Rice and drinks",
    dishes: [
      {
        id: "eggrice",
        name: "Burnt garlic rice",
        about: "Day-old rice, smoky wok, egg, more garlic than is polite.",
        price: 280,
        heat: 0,
        station: "Wok",
        art: { kind: "rice", grain: "#ffe9b5", bits: ["#f7a61c", "#2e9b62", "#8a4310"] },
      },
      {
        id: "chillirice",
        name: "Chilli oil rice",
        about: "Red rice, fried shallot, coriander.",
        price: 260,
        heat: 2,
        station: "Wok",
        art: { kind: "rice", grain: "#f3a066", bits: ["#c2141b", "#2e9b62", "#fff0c9"] },
      },
      {
        id: "limesoda",
        name: "Gondhoraj lime soda",
        about: "Salted or sweet. Ask for both.",
        price: 140,
        heat: 0,
        station: "Bar",
        art: { kind: "drink", liquid: "#cfe27a", garnish: "lime" },
      },
      {
        id: "milktea",
        name: "Iced milk tea",
        about: "Strong Sylhet leaf, condensed milk.",
        price: 160,
        heat: 0,
        station: "Bar",
        art: { kind: "drink", liquid: "#cf8a4b", garnish: "pearl" },
      },
    ],
  },
];

export const allDishes = categories.flatMap((c) => c.dishes);
export const dishById = new Map(allDishes.map((d) => [d.id, d]));
export const taka = (n: number) => `৳${n.toLocaleString("en-US")}`;
