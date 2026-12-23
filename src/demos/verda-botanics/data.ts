import type { Season } from "./plants";

export type Vessel = "dropper" | "jar" | "pump" | "cork";
export type Product = {
  name: string;
  kind: string;
  vessel: Vessel;
  size: string;
  price: number;
  about: string;
  inside: string;
  use: string;
};

export const order: Season[] = ["spring", "summer", "autumn", "winter"];

export const seasons: Record<
  Season,
  {
    name: string;
    months: string;
    plant: string;
    latin: string;
    line: string;
    drop: string;
    letter: { subject: string; body: string };
    products: [Product, Product, Product];
    /** Indexes into products: the order they go on, and which two matter most. */
    routine: { all: number[]; two: number[]; one: number; light: number };
  }
> = {
  spring: {
    name: "Spring",
    months: "March to May",
    plant: "Elderflower",
    latin: "Sambucus nigra",
    line: "Light layers for skin coming out of central heating. Elderflower, cut in the last week of May, steeped in glycerin.",
    drop: "Shedding the winter coat",
    letter: {
      subject: "The elder is out",
      body: "It flowers for about three weeks. We cut in the first, before the scent turns.",
    },
    routine: { all: [2, 0, 1], two: [0, 1], one: 1, light: 0 },
    products: [
      {
        name: "First Bloom",
        kind: "Hydrating serum",
        vessel: "dropper",
        size: "30 ml",
        price: 38,
        about: "Water-weight serum. Two drops, damp skin, done.",
        inside: "Elderflower extract, glycerin, birch water, sodium hyaluronate.",
        use: "Two drops while skin is damp",
      },
      {
        name: "Dew Gel",
        kind: "Day moisturiser",
        vessel: "jar",
        size: "50 ml",
        price: 34,
        about: "A gel cream for days that start cold and end warm.",
        inside: "Aloe leaf juice, elderflower water, squalane, xanthan gum.",
        use: "A thin layer, morning or night",
      },
      {
        name: "Rinse",
        kind: "Gentle cleanser",
        vessel: "pump",
        size: "200 ml",
        price: 26,
        about: "Low foam. Leaves skin feeling like skin.",
        inside: "Coco-glucoside, oat water, elderflower water, citric acid.",
        use: "Massage in, then rinse",
      },
    ],
  },
  summer: {
    name: "Summer",
    months: "June to August",
    plant: "Calendula",
    latin: "Calendula officinalis",
    line: "Oils thin enough for hot evenings. Calendula petals, dried in the dark, then twenty-eight days in sunflower oil.",
    drop: "After the sun goes down",
    letter: {
      subject: "Petals, by the crate",
      body: "Calendula opens with the sun, so the picking starts at eight and stops before ten.",
    },
    routine: { all: [1, 0, 2], two: [1, 0], one: 0, light: 1 },
    products: [
      {
        name: "Long Light",
        kind: "Evening oil",
        vessel: "cork",
        size: "30 ml",
        price: 42,
        about: "A dry oil that sinks in before you reach the pillow.",
        inside: "Sunflower oil, calendula petals, rice bran oil, vitamin E.",
        use: "Three drops, warmed in the palms",
      },
      {
        name: "Shade",
        kind: "Cooling gel",
        vessel: "pump",
        size: "100 ml",
        price: 28,
        about: "Keep it in the fridge door. Use it after the beach.",
        inside: "Aloe leaf juice, cucumber water, calendula extract, menthyl lactate.",
        use: "Straight from the fridge",
      },
      {
        name: "Petal Balm",
        kind: "Rescue balm",
        vessel: "jar",
        size: "15 g",
        price: 18,
        about: "A small tin for the bottom of a beach bag.",
        inside: "Calendula oil, beeswax, shea butter.",
        use: "Lips and elbows, last thing",
      },
    ],
  },
  autumn: {
    name: "Autumn",
    months: "September to November",
    plant: "Rosehip",
    latin: "Rosa canina",
    line: "Richer textures as the wind gets up. Hips picked after the first cold night, when they give a little under the thumb.",
    drop: "Before the first frost",
    letter: {
      subject: "The hedge has turned red",
      body: "We wait for one cold night. The hips soften, and the seeds press for twice the oil.",
    },
    routine: { all: [2, 0, 1], two: [0, 1], one: 1, light: 0 },
    products: [
      {
        name: "Hedgerow",
        kind: "Rosehip face oil",
        vessel: "dropper",
        size: "30 ml",
        price: 44,
        about: "Amber, slightly nutty, pressed from the seed.",
        inside: "Rosehip seed oil, jojoba, sea buckthorn, vitamin E.",
        use: "Four drops, pressed in",
      },
      {
        name: "Windfall",
        kind: "Barrier cream",
        vessel: "jar",
        size: "50 ml",
        price: 40,
        about: "A proper cream. Goes on thick, disappears by the bus stop.",
        inside: "Oat oil, shea butter, rosehip extract, ceramide NP.",
        use: "A thick layer, over the oil",
      },
      {
        name: "Leaf Fall",
        kind: "Oil cleanser",
        vessel: "cork",
        size: "120 ml",
        price: 30,
        about: "Melts the day off and rinses clean.",
        inside: "Sunflower oil, apricot kernel oil, polyglyceryl-4 oleate.",
        use: "On dry skin, then rinse",
      },
    ],
  },
  winter: {
    name: "Winter",
    months: "December to February",
    plant: "Witch hazel",
    latin: "Hamamelis mollis",
    line: "Slow, dense care for dark mornings. Witch hazel flowers on bare wood in January, when nothing else will.",
    drop: "The long night",
    letter: {
      subject: "Something is flowering",
      body: "In January, on bare wood, with snow about. We cut the twigs, never the blossom.",
    },
    routine: { all: [0, 1, 2], two: [0, 1], one: 1, light: 0 },
    products: [
      {
        name: "Bare Wood",
        kind: "Toning water",
        vessel: "cork",
        size: "120 ml",
        price: 28,
        about: "Distilled from twigs. Smells faintly of a cold walk.",
        inside: "Witch hazel distillate, glycerin, allantoin.",
        use: "On clean hands, patted in",
      },
      {
        name: "Long Night",
        kind: "Sleeping cream",
        vessel: "jar",
        size: "50 ml",
        price: 46,
        about: "The richest thing we make. A pea-sized amount.",
        inside: "Shea butter, oat oil, evening primrose oil, squalane.",
        use: "A pea-sized amount",
      },
      {
        name: "Ember",
        kind: "Hand serum",
        vessel: "pump",
        size: "75 ml",
        price: 24,
        about: "For hands that have been in gloves since December.",
        inside: "Glycerin, urea, witch hazel, cedar.",
        use: "Hands, once the rest is done",
      },
    ],
  },
};
