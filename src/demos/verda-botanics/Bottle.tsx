import type { Vessel } from "./data";
import type { Season } from "./plants";
import s from "./page.module.css";

const SPRIG: Record<Season, string> = {
  spring: "M0 26V2M0 12L-9 3M0 12L9 3M0 18L-6 13M0 18l6-5M-9 3l-4-5M-9 3l3-7M9 3l4-5M9 3L6-4M0 2l-4-8M0 2l4-8M0 2v-9",
  summer: "M0 28V8M0 20q-9 0-11-8M0 23q9 0 11-8M0 8V-8M-8 0H8M-6-6L6 6M6-6L-6 6M-3-8L3 8M3-8L-3 8M-8-3L8 3M8-3L-8 3",
  autumn: "M-8 28Q-8 2 10-6M10-6v6M4-4q-6 2-6 8 0 5 4 5 5 0 5-7 0-4-3-6M10 0q-5 3-5 9 0 5 4 5 5 0 5-7 0-5-4-7M-7 16q-7 0-9-7 8-1 9 7M-8 22q6 0 9-6-8-2-9 6",
  winter: "M0 28L-2 16 3 6M-2 16L-9 8M3 6q6-1 8-7M3 6q0-7 5-12M3 6Q-1 0-1-8M3 6Q-3 5-8 0M-9 8q-6-1-9-6M-9 8q-2-5 0-10",
};

/** Line-and-wash glassware. Colours come from the season's custom properties. */
export function Bottle({
  vessel,
  season,
  name,
  className,
}: {
  vessel: Vessel;
  season: Season;
  name: string;
  className?: string;
}) {
  const label = (y: number, w = 92, h = 92) => (
    <g>
      <rect x={100 - w / 2} y={y} width={w} height={h} className={s.label} />
      <g transform={`translate(100 ${y + 26})`}>
        <path d={SPRIG[season]} className={s.sprig} />
      </g>
      <text x="100" y={y + 72} textAnchor="middle" className={s.labelName}>
        {name}
      </text>
      <text x="100" y={y + 84} textAnchor="middle" className={s.labelSmall}>
        Verda
      </text>
    </g>
  );
  return (
    <svg className={`${s.bottle} ${className ?? ""}`} viewBox="0 0 200 330" aria-hidden="true">
      <ellipse cx="104" cy="318" rx="78" ry="7" className={s.cast} />
      {vessel === "dropper" && (
        <>
          <path d="M84 62C80 24 86 6 100 6s20 18 16 56z" className={s.rubber} />
          <path d="M78 60h44v38H78z" className={s.cap} />
          <path d="M86 62v34M94 62v34M102 62v34M110 62v34" className={s.capLine} />
          <path d="M82 98h36v12c0 14 46 14 46 50v138a18 18 0 0 1-18 18H54a18 18 0 0 1-18-18V160c0-36 46-36 46-50z" className={s.glass} />
          <path d="M42 176h116v120a14 14 0 0 1-14 14H56a14 14 0 0 1-14-14z" className={s.liquid} />
          <path d="M96 98v150l4 12 4-12V98z" className={s.pipette} />
          {label(192)}
          <path d="M48 164c2-18 14-26 28-32M47 176v110" className={s.shine} />
        </>
      )}
      {vessel === "cork" && (
        <>
          <path d="M80 34h40l4 34H76z" className={s.cork} />
          <path d="M78 64h44v44c0 14 26 16 26 46v146a16 16 0 0 1-16 16H68a16 16 0 0 1-16-16V154c0-30 26-32 26-46z" className={s.glass} />
          <path d="M58 168h84v130a12 12 0 0 1-12 12H70a12 12 0 0 1-12-12z" className={s.liquid} />
          <path d="M74 66h52v9H74z" className={s.cap} />
          {label(190, 78, 96)}
          <path d="M62 160c1-16 10-20 22-30M63 172v110" className={s.shine} />
        </>
      )}
      {vessel === "pump" && (
        <>
          <path d="M100 26h-46v12M92 24h28v18H92z" className={s.pumpHead} />
          <path d="M96 42h8v30h-8z" className={s.pipette} />
          <path d="M74 72h52v30H74z" className={s.cap} />
          <path d="M82 74v26M91 74v26M100 74v26M109 74v26M118 74v26" className={s.capLine} />
          <path d="M44 128c0-18 12-26 30-26h52c18 0 30 8 30 26v172a16 16 0 0 1-16 16H60a16 16 0 0 1-16-16z" className={s.glass} />
          <path d="M50 146h100v150a14 14 0 0 1-14 14H64a14 14 0 0 1-14-14z" className={s.liquid} />
          {label(178)}
          <path d="M54 134c2-14 8-20 20-22M55 150v136" className={s.shine} />
        </>
      )}
      {vessel === "jar" && (
        <>
          <path d="M30 168h140v44H30z" className={s.cap} />
          <path d="M30 176h140M30 204h140" className={s.capLine} />
          <path d="M24 212h152v78a26 26 0 0 1-26 26H50a26 26 0 0 1-26-26z" className={s.glass} />
          <path d="M34 222h132v66a20 20 0 0 1-20 20H54a20 20 0 0 1-20-20z" className={s.liquid} />
          <rect x="52" y="226" width="96" height="66" className={s.label} />
          <text x="100" y="262" textAnchor="middle" className={s.labelName}>
            {name}
          </text>
          <text x="100" y="278" textAnchor="middle" className={s.labelSmall}>
            Verda
          </text>
          <path d="M35 224v58" className={s.shine} />
        </>
      )}
    </svg>
  );
}
