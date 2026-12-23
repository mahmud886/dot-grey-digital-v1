/** Sample ledger for the Fintech Pro concept. Every merchant and figure is fictional. */

export type CategoryId = "home" | "groceries" | "eating" | "transport" | "subs" | "fun" | "savings";
export type SourceId = "salary" | "freelance" | "interest";

export const categories: { id: CategoryId; name: string; plan: number }[] = [
  { id: "home", name: "Home and bills", plan: 1580 },
  { id: "savings", name: "Savings", plan: 400 },
  { id: "groceries", name: "Groceries", plan: 420 },
  { id: "eating", name: "Eating out", plan: 260 },
  { id: "fun", name: "Fun and trips", plan: 240 },
  { id: "transport", name: "Getting around", plan: 150 },
  { id: "subs", name: "Subscriptions", plan: 60 },
];

export const sources: { id: SourceId; name: string }[] = [
  { id: "salary", name: "Salary" },
  { id: "freelance", name: "Freelance" },
  { id: "interest", name: "Interest" },
];

export const categoryName = (id: string) =>
  categories.find((c) => c.id === id)?.name ?? sources.find((s) => s.id === id)?.name ?? id;

export const months = [
  { short: "Jan", name: "January", days: 31 },
  { short: "Feb", name: "February", days: 28 },
  { short: "Mar", name: "March", days: 31 },
  { short: "Apr", name: "April", days: 30 },
  { short: "May", name: "May", days: 31 },
  { short: "Jun", name: "June", days: 30 },
  { short: "Jul", name: "July", days: 31 },
];

/** The sample is "live" on 18 June; earlier months are complete. */
export const CURRENT = 5;
export const TODAY = 18;
export const cutoff = (m: number) => (m === CURRENT ? TODAY : months[m].days);

type Rule = {
  who: string;
  cat: CategoryId | SourceId;
  days: number[];
  amount: number;
  /** Multiplier per month, January to July. Omitted means the same every month. */
  by?: number[];
  bill?: boolean;
};

const rules: Rule[] = [
  { who: "Orrin & Vale, payroll", cat: "salary", days: [2], amount: 2890, bill: true },
  { who: "Pinecone Studio", cat: "freelance", days: [12], amount: 420, by: [1, 0, 1.4, 0.6, 0, 1.5, 0] },
  { who: "Savings pot interest", cat: "interest", days: [5], amount: 21.4, by: [1, 1.02, 1.05, 1.08, 1.1, 1.14, 1.16] },

  { who: "Harbour Row Lettings", cat: "home", days: [1], amount: 1340, bill: true },
  { who: "Gridwell Energy", cat: "home", days: [9], amount: 96, by: [1.5, 1.42, 1.2, 1, 0.8, 0.7, 0.66], bill: true },
  { who: "Fernlight Broadband", cat: "home", days: [14], amount: 38, bill: true },
  { who: "Brook Street Water", cat: "home", days: [22], amount: 31.5, bill: true },

  { who: "Transfer to savings pot", cat: "savings", days: [28], amount: 350, bill: true },
  { who: "Round-ups", cat: "savings", days: [7, 15, 24], amount: 18.2 },

  { who: "Tansy Market", cat: "groceries", days: [3, 10, 17, 24], amount: 61, by: [1, 1.05, 0.96, 1.02, 1.08, 1.1, 1] },
  { who: "Loaf & Ladle", cat: "groceries", days: [6, 13, 20, 27], amount: 17.4 },
  { who: "Greenbarrow Veg Box", cat: "groceries", days: [8, 21], amount: 24.5 },

  { who: "Ninepin Coffee", cat: "eating", days: [2, 4, 9, 11, 16, 18, 23, 25], amount: 5.6, by: [0.9, 1, 1, 1, 1.1, 1.3, 1] },
  { who: "Saffron Table", cat: "eating", days: [7, 15], amount: 46, by: [0.8, 1, 0.7, 1, 0.9, 1.7, 1] },
  { who: "Little Dumpling Bar", cat: "eating", days: [5, 14, 26], amount: 23, by: [1, 0.8, 1, 1.1, 1, 1.5, 1] },
  { who: "Corner Slice", cat: "eating", days: [12, 19], amount: 16.8, by: [1, 1, 1.2, 0.9, 1, 1.6, 1] },

  { who: "Lanternhouse Cinema", cat: "fun", days: [8, 22], amount: 27, by: [1, 1, 0.6, 1, 1, 1, 1] },
  { who: "Coastline Rail Trip", cat: "fun", days: [16], amount: 118, by: [0, 0.4, 1.9, 0.5, 0.8, 0.7, 0.5] },
  { who: "Paper Moth Books", cat: "fun", days: [11], amount: 32, by: [1.3, 0.7, 1, 0.5, 1.2, 1, 1] },

  { who: "Loop Transit pass", cat: "transport", days: [2], amount: 84, bill: true },
  { who: "Kerb Cabs", cat: "transport", days: [8, 17, 25], amount: 14.6, by: [1.2, 0.9, 1, 0.7, 1.1, 1, 1] },
  { who: "Spoke Bike Repair", cat: "transport", days: [19], amount: 48, by: [0, 0, 1, 0, 0.6, 0, 0] },

  { who: "Quillstream Music", cat: "subs", days: [4], amount: 10.99, bill: true },
  { who: "Nightjar Films", cat: "subs", days: [13], amount: 13.99, bill: true },
  { who: "Cloudshelf Storage", cat: "subs", days: [20], amount: 2.99, bill: true },
  { who: "Stretch Yoga App", cat: "subs", days: [23], amount: 14.5, bill: true },
];

export type Tx = {
  id: string;
  month: number;
  day: number;
  who: string;
  cat: CategoryId | SourceId;
  /** Positive is money in, negative is money out. */
  amount: number;
  bill: boolean;
};

const isSource = (c: string): c is SourceId => sources.some((s) => s.id === c);

/** Small fixed wobble so repeat visits are not all the same price. */
const wobble = (a: number, b: number, c: number) => 1 + (((a * 37 + b * 17 + c * 53) % 23) - 11) / 90;

const all: Tx[] = rules
  .flatMap((r, ri) =>
    months.flatMap((mo, m) =>
      r.days
        .filter((d) => d <= mo.days)
        .map((day) => {
          const steady = r.bill || isSource(r.cat) || r.cat === "savings";
          const raw = r.amount * (r.by?.[m] ?? 1) * (steady ? 1 : wobble(ri, m, day));
          return {
            id: `${ri}-${m}-${day}`,
            month: m,
            day,
            who: r.who,
            cat: r.cat,
            amount: ((isSource(r.cat) ? 1 : -1) * Math.round(raw * 100)) / 100,
            bill: !!r.bill,
          };
        }),
    ),
  )
  .filter((t) => t.amount !== 0)
  .sort((a, b) => a.month - b.month || a.day - b.day);

export const ledger = all.filter((t) => t.month < CURRENT || (t.month === CURRENT && t.day <= TODAY));

const sum = (list: Tx[]) => list.reduce((n, t) => n + Math.abs(t.amount), 0);

export type Slice = { id: string; name: string; value: number };

export function monthFlow(m: number) {
  const txs = ledger.filter((t) => t.month === m);
  const income: Slice[] = sources
    .map((s) => ({ ...s, value: sum(txs.filter((t) => t.cat === s.id)) }))
    .filter((s) => s.value > 0);
  const out: Slice[] = categories
    .map((c) => ({ id: c.id, name: c.name, value: sum(txs.filter((t) => t.cat === c.id)) }))
    .filter((s) => s.value > 0);
  const moneyIn = income.reduce((n, s) => n + s.value, 0);
  const moneyOut = out.reduce((n, s) => n + s.value, 0);
  const left: Slice[] = [...income];
  const right: Slice[] = [...out];
  if (moneyIn > moneyOut) right.push({ id: "left", name: m === CURRENT ? "Not spent yet" : "Left over", value: moneyIn - moneyOut });
  else left.push({ id: "carried", name: "From last month", value: moneyOut - moneyIn });
  return { left, right, moneyIn, moneyOut };
}

const weekOf = (d: number) =>
  d <= 7 ? "1st to 7th" : d <= 14 ? "8th to 14th" : d <= 21 ? "15th to 21st" : "22nd onward";

export function categoryFlow(m: number, cat: string) {
  const txs = ledger.filter((t) => t.month === m && t.cat === cat);
  const group = (key: (t: Tx) => string): Slice[] => {
    const map = new Map<string, number>();
    txs.forEach((t) => map.set(key(t), (map.get(key(t)) ?? 0) + Math.abs(t.amount)));
    return [...map].map(([name, value]) => ({ id: name, name, value }));
  };
  return {
    left: group((t) => weekOf(t.day)),
    right: group((t) => t.who).sort((a, b) => b.value - a.value),
    total: sum(txs),
    txs,
  };
}

/** Spending (savings excluded) up to a given day, for like-for-like comparisons. */
export const spentBy = (m: number, day: number, cat?: string) =>
  sum(
    ledger.filter(
      (t) => t.month === m && t.day <= day && t.amount < 0 && (cat ? t.cat === cat : t.cat !== "savings"),
    ),
  );

const OPENING = 1290;
export const balanceAt = (m: number) =>
  OPENING + ledger.filter((t) => t.month <= m).reduce((n, t) => n + t.amount, 0);

export type Upcoming = Tx & { offset: number };

/** Known bills and pay in the 30 days after the selected month's last day of data. */
export function upcoming(m: number): Upcoming[] {
  const from = cutoff(m);
  return all
    .filter((t) => t.bill)
    .map((t) => ({
      ...t,
      offset: t.month === m ? t.day - from : t.month === m + 1 ? months[m].days - from + t.day : -1,
    }))
    .filter((t) => t.offset > 0 && t.offset <= 30)
    .sort((a, b) => a.offset - b.offset || a.amount - b.amount);
}

export function dateAfter(m: number, offset: number) {
  const d = cutoff(m) + offset;
  return d <= months[m].days ? `${d} ${months[m].short}` : `${d - months[m].days} ${months[m + 1].short}`;
}

export const money = (n: number, cents = false) => {
  const [whole, dec] = Math.abs(n).toFixed(cents ? 2 : 0).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${n < 0 ? "−" : ""}$${grouped}${dec ? `.${dec}` : ""}`;
};
