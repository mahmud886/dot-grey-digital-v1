// Sample network. Distances and times are illustrative, not a real timetable.
export type Mode = "road" | "rail" | "sea";
export const MODES: Mode[] = ["road", "rail", "sea"];
export const MODE_NAME: Record<Mode, string> = { road: "Road", rail: "Rail", sea: "Sea" };

type Hub = { name: string; code: string; x: number; y: number; label: "l" | "r" | "b" | "bl" | "br"; cut: Partial<Record<Mode, string>> };
export const HUBS: Record<string, Hub> = {
  LEE: { name: "Leeds", code: "LEE", x: 250, y: 245, label: "l", cut: { road: "17:30", rail: "15:00" } },
  FEL: { name: "Felixstowe", code: "FEL", x: 335, y: 345, label: "l", cut: { road: "18:00", rail: "16:15", sea: "12:00" } },
  ROT: { name: "Rotterdam", code: "ROT", x: 450, y: 350, label: "bl", cut: { road: "19:00", rail: "17:45", sea: "14:00" } },
  HAM: { name: "Hamburg", code: "HAM", x: 590, y: 265, label: "br", cut: { road: "18:30", rail: "17:00", sea: "13:00" } },
  GOT: { name: "Gothenburg", code: "GOT", x: 630, y: 105, label: "r", cut: { road: "16:30", rail: "14:30", sea: "11:00" } },
  GDA: { name: "Gdańsk", code: "GDA", x: 830, y: 252, label: "b", cut: { road: "17:00", rail: "15:30", sea: "10:30" } },
  LYO: { name: "Lyon", code: "LYO", x: 480, y: 555, label: "b", cut: { road: "18:00", rail: "16:00" } },
  MIL: { name: "Milan", code: "MIL", x: 640, y: 570, label: "r", cut: { road: "18:30", rail: "16:45" } },
  BIL: { name: "Bilbao", code: "BIL", x: 205, y: 620, label: "b", cut: { road: "16:00", sea: "11:30" } },
};
// Bends in the drawing: open water and Jutland.
const BENDS: Record<string, [number, number]> = {
  north: [440, 200],
  skag: [540, 100],
  sound: [645, 216],
  channel: [320, 452],
  biscay: [140, 520],
  jutland: [578, 185],
};
type Edge = [string, string, number];
const EDGES: Record<Mode, Edge[]> = {
  road: [
    ["LEE", "FEL", 340],
    ["FEL", "ROT", 230],
    ["ROT", "HAM", 500],
    ["ROT", "LYO", 880],
    ["ROT", "MIL", 1080],
    ["HAM", "jutland", 300],
    ["jutland", "GOT", 480],
    ["HAM", "GDA", 850],
    ["HAM", "MIL", 1150],
    ["LYO", "MIL", 450],
    ["LYO", "BIL", 900],
  ],
  rail: [
    ["LEE", "FEL", 360],
    ["ROT", "HAM", 520],
    ["ROT", "LYO", 920],
    ["ROT", "MIL", 1120],
    ["HAM", "GDA", 900],
    ["HAM", "jutland", 320],
    ["jutland", "GOT", 520],
    ["LYO", "MIL", 480],
  ],
  sea: [
    ["FEL", "ROT", 230],
    ["FEL", "north", 220],
    ["ROT", "north", 180],
    ["HAM", "north", 330],
    ["HAM", "sound", 260],
    ["north", "skag", 480],
    ["skag", "GOT", 190],
    ["GOT", "sound", 260],
    ["sound", "GDA", 440],
    ["FEL", "channel", 170],
    ["ROT", "channel", 260],
    ["channel", "biscay", 700],
    ["biscay", "BIL", 420],
  ],
};

const at = (id: string): [number, number] => BENDS[id] ?? [HUBS[id].x, HUBS[id].y];

/** Straight, 45 degrees, straight: the only angles the map is allowed. */
function leg(a: [number, number], b: [number, number]) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const d = Math.min(Math.abs(dx), Math.abs(dy));
  const hx = (dx - Math.sign(dx) * d) / 2;
  const hy = (dy - Math.sign(dy) * d) / 2;
  const m1 = [a[0] + hx, a[1] + hy];
  const m2 = [b[0] - hx, b[1] - hy];
  return `L${m1.join(" ")}L${m2.join(" ")}L${b.join(" ")}`;
}

export const drawn = (mode: Mode) => EDGES[mode].map(([a, b]) => `M${at(a).join(" ")}${leg(at(a), at(b))}`).join("");

export type Route = { mode: Mode; km: number; days: number; stops: string[]; d: string; cut: string; crossing: boolean };

export function findRoute(from: string, to: string, mode: Mode): Route | null {
  const dist = new Map([[from, 0]]);
  const prev = new Map<string, string>();
  const open = new Set([from]);
  while (open.size) {
    const u = [...open].reduce((a, b) => (dist.get(a)! <= dist.get(b)! ? a : b));
    open.delete(u);
    if (u === to) break;
    for (const [a, b, km] of EDGES[mode]) {
      const v = a === u ? b : b === u ? a : null;
      if (!v) continue;
      const next = dist.get(u)! + km;
      if (next < (dist.get(v) ?? Infinity)) {
        dist.set(v, next);
        prev.set(v, u);
        open.add(v);
      }
    }
  }
  const km = dist.get(to);
  const cut = HUBS[from].cut[mode];
  if (!km || !cut) return null;
  const path = [to];
  while (path[0] !== from) path.unshift(prev.get(path[0])!);
  const crossing = mode === "road" && path.join().match(/FEL,ROT|ROT,FEL/) !== null;
  const days = mode === "road" ? Math.ceil(km / 650) + (crossing ? 1 : 0) : mode === "rail" ? Math.ceil(km / 600) + 1 : Math.ceil(km / 420) + 2;
  return {
    mode,
    km,
    days,
    stops: path.filter((n) => n in HUBS),
    d: `M${at(from).join(" ")}` + path.slice(1).map((n, i) => leg(at(path[i]), at(n))).join(""),
    cut,
    crossing,
  };
}

/** Why a lane has no service, in words a shipper can use. */
export function whyNot(from: string, to: string, mode: Mode) {
  const dry = [from, to].filter((h) => !HUBS[h].cut[mode]).map((h) => HUBS[h].name);
  if (mode === "sea" && dry.length) return `${dry.join(" and ")} ${dry.length > 1 ? "have" : "has"} no quay.`;
  if (mode === "rail" && dry.length) return `Our trains don’t reach ${dry.join(" or ")}.`;
  return "Our trains don’t cross the North Sea.";
}

export type Load = { ref: string; from: string; to: string; mode: Mode; state: string; note: string; at: number; goods: string; events: [string, string, string][] };
export const LOADS: Load[] = [
  {
    ref: "NL-48210",
    from: "ROT",
    to: "HAM",
    mode: "road",
    state: "On the road",
    note: "Due in Hamburg tomorrow at 07:30.",
    at: 0.62,
    goods: "26 pallets, flat-pack shelving",
    events: [
      ["Tue 21:48", "Passed Osnabrück", "Trailer NL 0417"],
      ["Tue 19:06", "Left Rotterdam", "Bay 14"],
      ["Tue 18:20", "Loaded and sealed", "Seal 77120"],
      ["Mon 11:02", "Booked", "By your desk"],
    ],
  },
  {
    ref: "NL-47933",
    from: "GOT",
    to: "MIL",
    mode: "rail",
    state: "Waiting at Hamburg",
    note: "Missed one train. Now due Friday, a day later than planned.",
    at: 0.38,
    goods: "2 containers, sawn spruce",
    events: [
      ["Wed 06:15", "Moved to the 22:40 train", "New arrival: Friday"],
      ["Wed 02:30", "Arrived late at Hamburg", "Signal fault north of Flensburg"],
      ["Tue 14:31", "Left Gothenburg", "Track 3"],
      ["Mon 09:40", "Booked", "By your desk"],
    ],
  },
  {
    ref: "NL-47508",
    from: "BIL",
    to: "FEL",
    mode: "sea",
    state: "Delivered",
    note: "Signed for on Monday at 10:12.",
    at: 1,
    goods: "1 container, ceramic tile",
    events: [
      ["Mon 10:12", "Delivered", "Signed by the warehouse"],
      ["Mon 06:50", "Cleared at Felixstowe", "No checks"],
      ["Thu 13:20", "Sailed from Bilbao", "Berth 2"],
      ["Wed 16:05", "Loaded and sealed", "Seal 76844"],
    ],
  },
];
