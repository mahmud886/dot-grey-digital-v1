import type { CSSProperties } from "react";
import { plants, type Season } from "./plants";
import s from "./page.module.css";

/** `draw` plays the self-drawing sequence; without it the plant is simply there. */
export function Plant({ season, draw, className }: { season: Season; draw?: boolean; className?: string }) {
  const strokes = plants[season];
  return (
    <svg
      className={`${s.plant} ${draw ? s.draw : ""} ${className ?? ""}`}
      viewBox="0 0 700 940"
      aria-hidden="true"
    >
      {draw && (
        <g className={s.halo}>
          {strokes.map((k, i) => (
            <path
              key={i}
              d={k.d}
              pathLength={1}
              data-solid={k.fill}
              strokeWidth={k.w + 7}
              style={{ "--at": `${(k.at * 1.1).toFixed(2)}s` } as CSSProperties}
            />
          ))}
        </g>
      )}
      <g className={s.wash}>
        {strokes.map(
          (k, i) =>
            k.fill && (
              <path key={i} data-fill={k.fill} d={k.d} style={{ "--at": `${(k.at * 1.1 + 0.9).toFixed(2)}s` } as CSSProperties} />
            ),
        )}
      </g>
      <g className={s.ink}>
        {strokes.map((k, i) => (
          <path
            key={i}
            d={k.d}
            pathLength={1}
            strokeWidth={k.w}
            style={{ "--at": `${(k.at * 1.1).toFixed(2)}s` } as CSSProperties}
          />
        ))}
      </g>
    </svg>
  );
}
