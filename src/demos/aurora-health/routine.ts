export type Feel = "wired" | "scattered" | "heavy" | "worn" | "settled";
type RGB = [number, number, number];

/** What the sky does for each mood. Colours are linear-ish 0..1 and feed the shader. */
export const FEELS: Record<Feel, { name: string; low: RGB; high: RGB; speed: number; glow: number; patch: number; sky: string }> = {
  wired: { name: "Wired", low: [0.2, 0.95, 0.66], high: [0.5, 0.38, 1], speed: 1.7, glow: 1, patch: 0.62, sky: "bright and quick, slowing as you go" },
  scattered: { name: "Scattered", low: [0.3, 0.86, 0.78], high: [0.86, 0.4, 0.95], speed: 1.05, glow: 0.9, patch: 0.95, sky: "in pieces, drifting back together" },
  heavy: { name: "Heavy", low: [0.12, 0.62, 0.72], high: [0.3, 0.36, 0.98], speed: 0.5, glow: 0.8, patch: 0.45, sky: "low, blue and in no hurry" },
  worn: { name: "Worn out", low: [0.44, 0.8, 0.66], high: [0.55, 0.46, 0.9], speed: 0.38, glow: 0.66, patch: 0.5, sky: "faint, and almost still" },
  settled: { name: "Settled", low: [0.3, 0.98, 0.58], high: [0.56, 0.42, 1], speed: 0.7, glow: 1, patch: 0.3, sky: "wide open and steady" },
};

export const MINUTES = [10, 20, 30, 45, 60] as const;
export type Plan = { feel: Feel; minutes: number; sleep: number };
export const START: Plan = { feel: "settled", minutes: 30, sleep: 22 * 60 + 45 };

type Step = { title: string; note: string; order: number; weight: number };
const STEPS = {
  dim: { title: "Turn the big light off", note: "One lamp is enough from here on.", order: 1, weight: 2 },
  phone: { title: "Put your phone in the kitchen", note: "It can charge there. It will be fine.", order: 2, weight: 1 },
  tidy: { title: "Put three things away", note: "Three. Then stop.", order: 2.5, weight: 2 },
  list: { title: "Write tomorrow down", note: "Paper, not a screen. Half a page at most.", order: 3, weight: 3 },
  tea: { title: "Make something warm", note: "Chamomile, or just hot water and lemon.", order: 3.5, weight: 3 },
  wash: { title: "Wash your face slowly", note: "Warm water. Take longer than you need.", order: 4, weight: 2 },
  stretch: { title: "Stretch on the floor", note: "Nothing impressive. Lying down counts.", order: 5, weight: 3 },
  window: { title: "Stand at the window", note: "Look for the farthest light you can see.", order: 6, weight: 1 },
  read: { title: "Read something you know", note: "A book you’ve finished before is ideal.", order: 7, weight: 5 },
  listen: { title: "Listen to rain", note: "Quiet enough that you could talk over it.", order: 7.5, weight: 4 },
  breathe: { title: "Breathe with the moon", note: "The guide is just below.", order: 8, weight: 2 },
} satisfies Record<string, Step>;
const PICKS: Record<Feel, (keyof typeof STEPS)[]> = {
  wired: ["breathe", "dim", "stretch", "phone", "read", "wash"],
  scattered: ["list", "breathe", "phone", "tidy", "tea", "read"],
  heavy: ["wash", "listen", "dim", "window", "tea", "breathe"],
  worn: ["dim", "read", "wash", "tea", "breathe", "phone"],
  settled: ["read", "window", "tea", "dim", "breathe", "stretch"],
};

export const clock = (min: number) => {
  const m = ((Math.round(min) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

export function routine({ feel, minutes, sleep }: Plan) {
  const count = { 10: 2, 20: 3, 30: 4, 45: 5, 60: 6 }[minutes] ?? 4;
  const steps: Step[] = PICKS[feel].slice(0, count).map((k) => STEPS[k]).sort((a, b) => a.order - b.order);
  const total = steps.reduce((a, x) => a + x.weight, 0);
  const lengths = steps.map((x) => Math.max(1, Math.floor((x.weight / total) * minutes)));
  lengths[steps.reduce((best, x, i) => (x.weight > steps[best].weight ? i : best), 0)] += minutes - lengths.reduce((a, b) => a + b, 0);
  return steps.map((x, i) => ({ ...x, minutes: lengths[i], at: sleep - minutes + lengths.slice(0, i).reduce((a, b) => a + b, 0) }));
}
