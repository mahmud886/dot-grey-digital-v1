import { MarkShape, type Weight } from "./Mark";
import s from "./page.module.css";

const LIST: { w: Weight; name: string; where: string; rule: string }[] = [
  { w: "screen", name: "Screen", where: "Watch faces, results pages", rule: "Seven pieces. Never below 24 px wide." },
  { w: "print", name: "Print", where: "Race bibs, shoe boxes", rule: "Five pieces. Gaps survive wet ink." },
  { w: "foil", name: "Foil", where: "Heel tabs, medals", rule: "Four pieces. Wide enough to press cleanly." },
  { w: "thread", name: "Thread", where: "Chest logos, caps", rule: "One shape and an eye. 25 mm or larger." },
];

/** The four weights, each shown on the material it was drawn for. */
export function Weights() {
  return (
    <ul className={s.weights}>
      {LIST.map(({ w, name, where, rule }) => (
        <li key={w} data-w={w}>
          <svg viewBox="0 0 420 320" aria-hidden="true">
            <defs>
              <pattern id={`ka-p-${w}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
                <path d="M0 3h6" stroke="#b52d00" strokeWidth="1.3" />
                <path d="M0 5.6h3" stroke="#ff9468" strokeWidth="1" />
              </pattern>
              <pattern id={`ka-g-${w}`} width="10" height="10" patternUnits="userSpaceOnUse">
                {w === "screen" ? (
                  <path d="M10 0H0V10" fill="none" stroke="#3b4146" strokeWidth="1" />
                ) : w === "print" ? (
                  <circle cx="3" cy="3" r="1" fill="#d8d4c6" />
                ) : (
                  <path d="M0 2.5h10M0 7.5h10M2.5 0v10M7.5 0v10" stroke="#30353a" strokeWidth="1.6" />
                )}
              </pattern>
              <linearGradient id={`ka-f-${w}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#8b9197" />
                <stop offset=".3" stopColor="#f6f8f9" />
                <stop offset=".46" stopColor="#7d848a" />
                <stop offset=".62" stopColor="#ffffff" />
                <stop offset="1" stopColor="#6d747a" />
              </linearGradient>
              <clipPath id={`ka-c-${w}`}>
                <rect width="420" height="320" />
              </clipPath>
            </defs>
            <rect width="420" height="320" fill={w === "print" ? "#f4f3ee" : w === "foil" ? "#ff4b0a" : "#1f2326"} />
            {w !== "foil" && <rect width="420" height="320" fill={`url(#ka-g-${w})`} />}
            <g transform="translate(46 58) scale(1.06)">
              {w === "screen" && (
                <g color="#dfff3a">
                  <MarkShape weight={w} />
                </g>
              )}
              {w === "print" && (
                <>
                  <g color="#ff4b0a" opacity=".45" transform="translate(3 3)">
                    <MarkShape weight={w} />
                  </g>
                  <g color="#16181a">
                    <MarkShape weight={w} />
                  </g>
                </>
              )}
              {w === "foil" && (
                <>
                  <g color="#9c2a00" transform="translate(2.5 3.5)">
                    <MarkShape weight={w} />
                  </g>
                  <g className={s.foil} style={{ color: `url(#ka-f-${w})` }}>
                    <MarkShape weight={w} />
                  </g>
                </>
              )}
              {w === "thread" && (
                <>
                  <g color="#0c0e0f" transform="translate(3 5)">
                    <MarkShape weight={w} />
                  </g>
                  <g color="#ff4b0a">
                    <MarkShape weight={w} />
                  </g>
                  <g className={s.stitch}>
                    <MarkShape weight={w} />
                  </g>
                </>
              )}
            </g>
          </svg>
          <h3>{name}</h3>
          <p>{where}</p>
          <p>{rule}</p>
        </li>
      ))}
    </ul>
  );
}
