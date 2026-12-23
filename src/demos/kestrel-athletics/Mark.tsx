/**
 * The bird, drawn four times rather than scaled four times. Heavier materials lose the
 * fine cuts first, then the gaps between feathers; the eye opens up as they go.
 */
export type Weight = "screen" | "print" | "foil" | "thread";

const TOP = "M0 0L150 42 214 72 188 78 62 44z";
const MID = "M48 52L186 86 160 95 92 78z";
const LAST = "M88 90L156 104 128 113z";
const BODY = "M20 158L92 124 176 96 226 74 246 60 270 58 290 70 305 90 284 85 266 94 240 114 186 130 104 138z";
/** Body and near wing as one outline, for thread. */
const SOLID =
  "M20 158L92 124 176 96 226 74 246 60 270 58 290 70 305 90 284 85 266 94 240 114 202 150 104 212 146 156 164 137 104 138z";
const LOW = "M176 140L236 122 202 150 104 212 146 156z";

const DRAWN: Record<Weight, { parts: string[]; grow: number; eye: string }> = {
  screen: {
    parts: [
      "M0 0L150 42 214 72 204 74z",
      "M11 8L196 76 188 78 62 44z",
      MID,
      LAST,
      BODY,
      "M176 140L226 125 104 212 146 156z",
      "M236 122L202 150 128 197z",
    ],
    grow: 0,
    eye: "M263 73L278 77 269 81z",
  },
  print: { parts: [TOP, MID, LAST, BODY, LOW], grow: 2.4, eye: "M261 71L282 77 268 83z" },
  foil: { parts: [TOP, "M46 54L178 87 140 112 84 80z", BODY, LOW], grow: 4, eye: "M259 70L284 77 267 84z" },
  thread: {
    parts: ["M0 0L150 42 230 76 176 100 118 116 84 86 98 84 46 50 64 47z", SOLID],
    grow: 8,
    eye: "M255 67L288 77 266 88z",
  },
};

export function Mark({
  weight = "print",
  className,
  title,
}: {
  weight?: Weight;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="-6 -8 320 228"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <MarkShape weight={weight} />
    </svg>
  );
}

/** Bare shapes, for use inside a larger drawing. Inherits `color`. */
export function MarkShape({ weight = "print" }: { weight?: Weight }) {
  const m = DRAWN[weight];
  return (
    <g fill="currentColor" stroke="currentColor" strokeWidth={m.grow} strokeLinejoin="miter" strokeMiterlimit={3}>
      {m.parts.map((d) => (
        <path key={d} d={d === BODY || d === SOLID ? `${d}${m.eye}` : d} fillRule="evenodd" />
      ))}
    </g>
  );
}
