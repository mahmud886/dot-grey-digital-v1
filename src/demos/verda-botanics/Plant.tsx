import type { CSSProperties } from "react";
import { plants, type Season } from "./plants";
import s from "./page.module.css";

/**
 * The hero plant (`draw`) defines the strokes once and plays the self-drawing sequence.
 * Every other plant on the page is the same season, so it points at those strokes with
 * <use> instead of repeating about 120 KB of path data.
 */
export function Plant({ season, draw, className }: { season: Season; draw?: boolean; className?: string }) {
  const strokes = plants[season];
  const href = (i: number) => `#plant-${season}-${i}`;
  const at = (sec: number) => (draw ? ({ "--at": `${sec.toFixed(2)}s` } as CSSProperties) : undefined);
  return (
    <svg
      className={`${s.plant} ${draw ? s.draw : ""} ${className ?? ""}`}
      viewBox="0 0 700 940"
      aria-hidden="true"
    >
      {draw && (
        <>
          <defs>
            {strokes.map((k, i) => (
              <path key={i} id={`plant-${season}-${i}`} d={k.d} pathLength={1} />
            ))}
          </defs>
          <g className={s.halo}>
            {strokes.map((k, i) => (
              <use key={i} href={href(i)} data-solid={k.fill} strokeWidth={k.w + 7} style={at(k.at * 1.1)} />
            ))}
          </g>
        </>
      )}
      <g className={s.wash}>
        {strokes.map((k, i) => k.fill && <use key={i} href={href(i)} data-fill={k.fill} style={at(k.at * 1.1 + 0.9)} />)}
      </g>
      <g className={s.ink}>
        {strokes.map((k, i) => (
          <use key={i} href={href(i)} strokeWidth={k.w} style={at(k.at * 1.1)} />
        ))}
      </g>
    </svg>
  );
}
