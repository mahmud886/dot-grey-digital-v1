export type Season = "spring" | "summer" | "autumn" | "winter";

/** A plant is a list of strokes, drawn in order, plus flat shapes that bloom in behind them. */
export type Stroke = { d: string; w: number; at: number; fill?: "leaf" | "petal" | "core" };

const f = (n: number) => (Math.round(n * 10) / 10).toString();
const rad = (deg: number) => (deg * Math.PI) / 180;
type P = [number, number];

const place = ([x, y]: P, [ox, oy]: P, a: number): P => [
  ox + x * Math.cos(a) - y * Math.sin(a),
  oy + x * Math.sin(a) + y * Math.cos(a),
];

const poly = (pts: P[], close = true) =>
  `M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join("L")}${close ? "z" : ""}`;

/** Smooth curve through points (Catmull-Rom to Bezier). */
function curve(pts: P[], close = false) {
  const n = pts.length;
  const g = (i: number) => (close ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(
      c[1] - (e[1] - b[1]) / 6,
    )} ${f(c[0])} ${f(c[1])}`;
  }
  return close ? `${d}z` : d;
}

/** Leaf from its base point, pointing at `deg` (0 is right, -90 is up). */
function leaf(o: P, deg: number, len: number, wide: number, at: number, teeth = 0, bend = 0.12): Stroke[] {
  const a = rad(deg);
  const mid = (t: number): P => [t * len, Math.sin(t * Math.PI) * -bend * len];
  const half = (t: number) => Math.pow(Math.sin(Math.PI * Math.pow(t, 0.82)), 0.92) * wide;
  const n = teeth || 9;
  const side = (s: 1 | -1) => {
    const out: P[] = [];
    for (let i = 1; i < n; i++) {
      const t = i / n;
      const [mx, my] = mid(t);
      out.push([mx, my + s * half(t)]);
      if (teeth) {
        const u = (i + 0.24) / n;
        const [nx, ny] = mid(u);
        out.push([nx, ny + s * half(u) * 0.86]);
      }
    }
    return out;
  };
  const pts = [mid(0), ...side(-1), mid(1), ...side(1).reverse()].map((p) => place(p, o, a));
  const rib = [0, 0.33, 0.66, 0.97].map((t) => place(mid(t), o, a));
  const veins: string[] = [];
  const count = Math.max(3, Math.round(len / 22));
  for (let i = 1; i < count; i++) {
    const t = i / count;
    for (const s of [1, -1]) {
      const end = Math.min(0.96, t + 0.15);
      const [mx, my] = mid(t);
      const [ex, ey] = mid(end);
      veins.push(poly([place([mx, my], o, a), place([ex, ey + s * half(end) * 0.76], o, a)], false));
    }
  }
  return [
    { d: teeth ? poly(pts) : curve(pts, true), w: 1.7, at, fill: "leaf" },
    { d: curve(rib), w: 1.5, at: at + 0.15 },
    { d: veins.join(""), w: 0.8, at: at + 0.4 },
  ];
}

function along(pts: P[], t: number): { p: P; deg: number } {
  const x = t * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(x));
  const k = x - i;
  const [a, b] = [pts[i], pts[i + 1]];
  return {
    p: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k],
    deg: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI,
  };
}

/** Dense samples of a cubic, so `along` follows the drawn line closely. */
const cubic = (a: P, b: P, c: P, d: P, n = 24): P[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const u = 1 - t;
    const m = (k: 0 | 1) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
    return [m(0), m(1)] as P;
  });

const circle = ([x, y]: P, r: number) =>
  `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(r * 2)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-r * 2)} 0`;

/* Elderflower: opposite toothed leaflets, flat plates of five-petalled stars. */
function elder(): Stroke[] {
  const out: Stroke[] = [];
  const stem = cubic([330, 960], [318, 700], [372, 520], [346, 300]);
  out.push({ d: curve(stem), w: 5, at: 0 });
  const umbel = (o: P, deg: number, size: number, at: number) => {
    const rays = 9;
    for (let i = 0; i < rays; i++) {
      const u = i / (rays - 1) - 0.5;
      const a = rad(deg + u * 128);
      const len = size * (0.74 + 0.26 * Math.cos(u * Math.PI));
      const tip: P = [o[0] + Math.cos(a) * len, o[1] + Math.sin(a) * len];
      const knee: P = [
        o[0] + Math.cos(rad(deg + u * 80)) * len * 0.5,
        o[1] + Math.sin(rad(deg + u * 80)) * len * 0.5,
      ];
      out.push({ d: curve([o, knee, tip]), w: 1.6, at: at + i * 0.05 });
      for (let k = 0; k < 5; k++) {
        const b = rad(deg + u * 60 + (k - 2) * 44);
        const reach = size * (k % 2 ? 0.2 : 0.29);
        const c: P = [tip[0] + Math.cos(b) * reach, tip[1] + Math.sin(b) * reach];
        const r = size * 0.066 * (1 + ((i * 3 + k * 5) % 4) * 0.09);
        out.push({ d: poly([tip, c], false), w: 0.9, at: at + 0.5 + i * 0.05 });
        const petals: P[] = Array.from({ length: 20 }, (_, q) => {
          const rr = r * (q % 4 === 0 ? 0.42 : q % 4 === 2 ? 1.34 : 1.12);
          const t = rad(q * 18 + i * 23 + k * 11);
          return [c[0] + Math.cos(t) * rr, c[1] + Math.sin(t) * rr];
        });
        out.push({ d: curve(petals, true), w: 1.15, at: at + 0.75 + i * 0.05 + k * 0.03, fill: "petal" });
        out.push({ d: circle(c, r * 0.2), w: 1, at: at + 1.2 + i * 0.05, fill: "core" });
      }
    }
  };
  const compound = (t: number, side: 1 | -1, size: number, at: number) => {
    const { p } = along(stem, t);
    const end: P = [p[0] + side * size, p[1] - size * 0.34];
    const rachis = cubic(p, [p[0] + side * size * 0.3, p[1] - size * 0.36], [end[0] - side * size * 0.3, end[1] - 10], end);
    out.push({ d: curve(rachis), w: 2.4, at });
    [0.42, 0.72].forEach((u, i) => {
      const q = along(rachis, u);
      out.push(...leaf(q.p, side > 0 ? -76 : -104, size * (0.56 - i * 0.08), size * 0.135, at + 0.3 + i * 0.12, 13));
      out.push(...leaf(q.p, side > 0 ? 62 : 118, size * (0.52 - i * 0.08), size * 0.13, at + 0.36 + i * 0.12, 13));
    });
    out.push(...leaf(end, side > 0 ? 4 : 176, size * 0.62, size * 0.15, at + 0.6, 14));
  };
  compound(0.3, 1, 172, 0.5);
  compound(0.36, -1, 160, 0.6);
  compound(0.68, 1, 112, 0.9);
  const branch = cubic(along(stem, 0.62).p, [320, 440], [230, 420], [196, 330]);
  out.push({ d: curve(branch), w: 3, at: 0.8 });
  umbel([196, 330], -112, 118, 1.2);
  umbel([346, 300], -78, 168, 1.1);
  const b2 = cubic(along(stem, 0.8).p, [400, 400], [500, 400], [534, 340]);
  out.push({ d: curve(b2), w: 2.6, at: 1 });
  umbel([534, 340], -58, 104, 1.5);
  return out;
}

/* Calendula: ragged double rings of petals, paddle leaves. */
function calendula(): Stroke[] {
  const out: Stroke[] = [];
  const flower = (c: P, r: number, tilt: number, at: number, squash = 0.84) => {
    const put = (x: number, y: number): P => place([x, y * squash], c, rad(tilt));
    [
      { n: 19, r1: r, r0: r * 0.3, w: 0.145 },
      { n: 15, r1: r * 0.74, r0: r * 0.24, w: 0.17 },
    ].forEach((ring, k) => {
      for (let i = 0; i < ring.n; i++) {
        const a = (i / ring.n) * Math.PI * 2 + k * 0.2;
        const len = ring.r1 * (0.92 + ((i * 7) % 5) * 0.03);
        const pt = (d: number, s: number): P => put(Math.cos(a + s) * d, Math.sin(a + s) * d);
        const pts: P[] = [
          pt(ring.r0, 0),
          pt(len * 0.62, -ring.w),
          pt(len * 0.95, -ring.w * 0.8),
          pt(len, -ring.w * 0.35),
          pt(len * 0.96, 0),
          pt(len, ring.w * 0.35),
          pt(len * 0.95, ring.w * 0.8),
          pt(len * 0.62, ring.w),
        ];
        out.push({ d: curve(pts, true), w: 1.3, at: at + k * 0.35 + i * 0.03, fill: "petal" });
        out.push({
          d: poly([pt(ring.r0 * 1.4, 0), pt(len * 0.78, 0.03)], false),
          w: 0.7,
          at: at + 0.6 + k * 0.35 + i * 0.03,
        });
      }
    });
    out.push({ d: curve(Array.from({ length: 14 }, (_, i) => put(Math.cos(i * 0.449) * r * 0.3, Math.sin(i * 0.449) * r * 0.3)), true), w: 1.4, at: at + 1, fill: "core" });
    let dots = "";
    for (let i = 0; i < 46; i++) {
      const d = Math.sqrt(i / 46) * r * 0.26;
      dots += circle(put(Math.cos(i * 2.4) * d, Math.sin(i * 2.4) * d), r * 0.018);
    }
    out.push({ d: dots, w: 1, at: at + 1.3 });
  };
  const s1 = cubic([356, 960], [350, 760], [300, 560], [330, 330]);
  const s2 = cubic([362, 800], [400, 690], [500, 640], [520, 520]);
  const s3 = cubic([346, 740], [300, 660], [190, 640], [160, 560]);
  out.push({ d: curve(s1), w: 5, at: 0 }, { d: curve(s2), w: 3.6, at: 0.4 }, { d: curve(s3), w: 3.2, at: 0.5 });
  const put = (st: P[], t: number, deg: number, len: number, w: number, at: number) =>
    out.push(...leaf(along(st, t).p, deg, len, w, at, 0, 0.16));
  put(s1, 0.12, -28, 210, 34, 0.4);
  put(s1, 0.2, 204, 220, 36, 0.5);
  put(s1, 0.52, -36, 150, 25, 0.8);
  put(s1, 0.62, 214, 140, 24, 0.9);
  put(s1, 0.8, -52, 92, 15, 1.1);
  put(s2, 0.55, 10, 120, 19, 1);
  put(s3, 0.55, 196, 110, 18, 1.1);
  flower([328, 262], 158, -8, 1.1);
  flower([532, 470], 98, 24, 1.5, 0.66);
  // a bud, still closed
  const b: P = [152, 520];
  for (const a of [-118, -104, -90, -76, -62]) {
    out.push(...leaf([b[0] + (a + 90) * 0.4, b[1] + 34], a, 82, 10, 1.4, 0, 0).slice(0, 1).map((x) => ({ ...x, fill: "petal" as const })));
  }
  for (const a of [-130, -110, -90, -70, -50]) {
    out.push(...leaf([b[0] + (a + 90) * 0.3, b[1] + 42], a, 50, 9, 1.6, 0, 0).slice(0, 2));
  }
  return out;
}

/* Dog rose in fruit: arching cane, seven toothed leaflets, flask-shaped hips. */
function rosehip(): Stroke[] {
  const out: Stroke[] = [];
  const cane = cubic([170, 960], [150, 620], [250, 260], [560, 190], 30);
  out.push({ d: curve(cane), w: 5.5, at: 0 });
  const thorns = [0.1, 0.2, 0.31, 0.44, 0.56, 0.7].map((t, i) => {
    const { p, deg } = along(cane, t);
    const s = i % 2 ? 1 : -1;
    const a = rad(deg);
    return curve([
      place([-7, s * 2], p, a),
      place([-3, s * 15], p, a),
      place([6, s * 2], p, a),
    ]);
  });
  out.push({ d: thorns.join(""), w: 1.8, at: 0.8 });
  const pinnate = (t: number, deg: number, size: number, at: number) => {
    const { p } = along(cane, t);
    const a = rad(deg);
    const line = [0, 0.33, 0.66, 1].map((u) => place([u * size, Math.sin(u * 2.6) * size * 0.1], p, a));
    out.push({ d: curve(line), w: 1.9, at });
    [0.36, 0.62, 0.86].forEach((u, i) => {
      const q = along(line, u).p;
      const l = size * (0.42 - i * 0.03);
      out.push(...leaf(q, deg - 68, l, l * 0.3, at + 0.2 + i * 0.1, 11));
      out.push(...leaf(q, deg + 68, l, l * 0.3, at + 0.25 + i * 0.1, 11));
    });
    out.push(...leaf(line[3], deg + 4, size * 0.44, size * 0.13, at + 0.6, 11));
  };
  pinnate(0.2, -22, 170, 0.4);
  pinnate(0.36, 196, 128, 0.6);
  pinnate(0.52, 26, 172, 0.8);
  pinnate(0.72, -98, 130, 1);
  pinnate(0.99, -6, 104, 1.2);
  const hip = (from: P, deg: number, stalk: number, r: number, at: number) => {
    const a = rad(deg);
    const line = [place([0, 0], from, a), place([stalk * 0.5, stalk * 0.08], from, a), place([stalk, 0], from, a)];
    out.push({ d: curve(line), w: 2.1, at });
    const body: P[] = (
      [[0, 0], [0.4, -0.52], [1.2, -0.78], [2.05, -0.56], [2.5, -0.22], [2.5, 0.22], [2.05, 0.56], [1.2, 0.78], [0.4, 0.52]] as P[]
    ).map(([x, y]) => place([stalk + x * r, y * r], from, a));
    out.push({ d: curve(body, true), w: 1.9, at: at + 0.25, fill: "petal" });
    const shine: P[] = ([[0.6, -0.36], [1.2, -0.52], [1.8, -0.38]] as P[]).map(([x, y]) => place([stalk + x * r, y * r], from, a));
    out.push({ d: curve(shine), w: 1.3, at: at + 0.7 });
    const crown = [-38, -18, 0, 18, 38].map((c) => {
      const b = place([stalk + 2.45 * r, c * r * 0.008], from, a);
      const e = place([stalk + 3.4 * r, c * r * 0.028], from, a);
      const m = place([stalk + 2.95 * r, c * r * 0.024], from, a);
      return curve([b, m, e]);
    });
    out.push({ d: crown.join(""), w: 1.8, at: at + 0.6 });
  };
  hip(along(cane, 0.6).p, 78, 92, 34, 1);
  hip(along(cane, 0.6).p, 112, 74, 29, 1.1);
  hip(along(cane, 0.82).p, 84, 84, 36, 1.2);
  hip(along(cane, 0.84).p, 54, 78, 30, 1.3);
  hip(along(cane, 0.8).p, 116, 62, 26, 1.35);
  hip(along(cane, 0.42).p, 150, 58, 25, 1.4);
  return out;
}

/* Witch hazel: bare zigzag twig, crinkled ribbon petals, last year's seed cups. */
function hazel(): Stroke[] {
  const out: Stroke[] = [];
  const main: P[] = [[300, 960], [312, 830], [286, 720], [322, 610], [300, 500], [348, 400], [338, 300], [392, 200], [400, 120]];
  const left: P[] = [[286, 720], [226, 650], [204, 570], [146, 500], [128, 410]];
  const right: P[] = [[322, 610], [398, 548], [430, 476], [506, 420], [534, 330]];
  const top: P[] = [[348, 400], [292, 330], [270, 250], [224, 190]];
  const far: P[] = [[430, 476], [500, 500], [566, 484], [622, 510]];
  out.push(
    { d: curve(main), w: 6, at: 0 },
    { d: curve(left), w: 4, at: 0.4 },
    { d: curve(right), w: 4, at: 0.5 },
    { d: curve(top), w: 3, at: 0.8 },
    { d: curve(far), w: 2.6, at: 0.9 },
  );
  const bloom = (c: P, r: number, turn: number, at: number) => {
    for (let i = 0; i < 9; i++) {
      const a = rad(turn + i * 40 + ((i * 17) % 13));
      const len = r * (0.82 + ((i * 5) % 4) * 0.09);
      const w = r * 0.052;
      const edge = (s: number): P[] =>
        [0.12, 0.3, 0.48, 0.66, 0.84, 1].map((t, k) =>
          place([t * len, Math.sin(k * 2.1 + i) * r * 0.075 + Math.sin(t * 2 + i) * r * 0.1 + s * w], c, a),
        );
      out.push({ d: curve([...edge(-1), ...edge(1).reverse()], true), w: 1.2, at: at + i * 0.04, fill: "petal" });
    }
    out.push({ d: circle(c, r * 0.13), w: 1.6, at: at + 0.4, fill: "core" });
    out.push({ d: [0, 90, 180, 270].map((q) => circle(place([r * 0.12, 0], c, rad(turn + q)), r * 0.045)).join(""), w: 1.2, at: at + 0.6 });
  };
  const on = (l: P[], i: number) => l[i];
  bloom(on(main, 8), 70, 10, 1);
  bloom(on(main, 6), 78, 40, 1.1);
  bloom(on(main, 4), 66, 0, 1.2);
  bloom(on(left, 4), 72, 70, 1.15);
  bloom(on(left, 2), 64, 20, 1.3);
  bloom(on(right, 4), 80, 15, 1.2);
  bloom(on(right, 2), 62, 55, 1.4);
  bloom(on(top, 3), 66, 30, 1.45);
  bloom(on(far, 3), 60, 5, 1.5);
  bloom([392, 200], 52, 64, 1.6);
  // seed cups
  for (const [x, y, a] of [[290, 790, 170], [318, 662, 12], [176, 535, 200], [470, 446, 70]] as const) {
    const o: P = [x, y];
    const g = (px: number, py: number) => place([px, py], o, rad(a));
    out.push({ d: curve([g(0, 0), g(10, -13), g(28, -13), g(34, -6), g(28, 0), g(34, 6), g(28, 13), g(10, 13)], true), w: 1.7, at: 1.4, fill: "core" });
  }
  // tight winter buds
  for (const [l, i, a] of [[left, 3, 200], [right, 3, -20], [top, 1, 170], [far, 1, 50]] as const) {
    out.push(...leaf(on(l, i), a, 26, 5, 1.3, 0, 0).slice(0, 2));
  }
  return out;
}

export const plants: Record<Season, Stroke[]> = {
  spring: elder(),
  summer: calendula(),
  autumn: rosehip(),
  winter: hazel(),
};
