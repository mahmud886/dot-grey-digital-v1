import { Truck } from "./Truck";
import { WordPaths } from "./Wordmark";
import s from "./page.module.css";

const G = "#2a2c2d";
const G2 = "#3a3d3e";
const L = "#c9c8c1";
const Y = "#ffc20e";

/** A 40 ft box, 1220 by 260. */
function Box({ x, y, tone, mark }: { x: number; y: number; tone: "g" | "l" | "w"; mark?: boolean }) {
  const fill = { g: G, l: L, w: "#f6f5f1" }[tone];
  const rib = { g: G2, l: "#b6b5ae", w: "#dddcd6" }[tone];
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0H1220V260H0Z" fill={fill} stroke={G} strokeWidth="4" />
      {!mark && Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${46 + i * 53.6} 18V242`} stroke={rib} strokeWidth="14" />)}
      <path d="M0 0H1220V14H0ZM0 246H1220V260H0ZM0 0H16V260H0ZM1204 0h16V260h-16Z" fill={rib} />
      {mark && (
        <g transform="translate(90 58) scale(1.44)" color={tone === "g" ? "#f6f5f1" : G}>
          <WordPaths line={775} lineColor={Y} />
        </g>
      )}
    </g>
  );
}

function Bogie({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 120} 352h240v16h-240z`} fill={G2} />
      {[-78, 78].map((d) => (
        <g key={d}>
          <circle cx={x + d} cy="374" r="44" fill="#161718" />
          <circle cx={x + d} cy="374" r="24" fill="#8e908d" />
          <circle cx={x + d} cy="374" r="8" fill="#161718" />
        </g>
      ))}
    </g>
  );
}

export const Road = () => <Truck className={s.fleetArt} view="-1650 -18 3300 418" />;

export function Rail() {
  return (
    <svg viewBox="0 0 3300 418" className={s.fleetArt} aria-hidden="true" focusable="false">
      {[-1210, 170].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 40} 308H${x + 1260}V336H${x - 40}Z`} fill="#161718" />
          <path d={`M${x + 1260} 318h70v10h-70z`} fill="#4a4d4e" />
          <Bogie x={x + 170} />
          <Bogie x={x + 1050} />
          <Box x={x} y={46} tone={i ? "g" : "l"} mark={i === 1} />
        </g>
      ))}
      <path d="M1520 332V70Q1520 46 1544 46H3040Q3080 46 3104 76L3190 196Q3206 220 3206 250V332Z" fill="#f6f5f1" stroke={G} strokeWidth="5" />
      <path d="M1520 226H3199Q3206 236 3206 250V332H1520Z" fill={G} />
      <path d="M1520 206H3196L3206 228H1520Z" fill={Y} />
      <path d="M3036 84h54l72 100h-126z" fill="#39464c" />
      <path d="M2900 92h84v92h-84z" fill="#39464c" />
      <path d="M2888 80h108v250h-108z" fill="none" stroke={G} strokeWidth="4" />
      {[1640, 1880, 2120, 2360, 2600].map((x) => (
        <g key={x}>
          <path d={`M${x} 84h180v96h-180z`} fill="none" stroke={G} strokeWidth="4" />
          <path d={`M${x + 8} 100h164M${x + 8} 116h164M${x + 8} 132h164M${x + 8} 148h164M${x + 8} 164h164`} stroke="#8e908d" strokeWidth="5" />
        </g>
      ))}
      <path d="M1700 46V28h260v18M2300 46l90-40 110 34" fill="none" stroke={G} strokeWidth="9" />
      <path d="M2330 4h140" stroke={G} strokeWidth="9" />
      <path d="M3160 268h34v24h-34z" fill="#fff" />
      <path d="M3206 300h34v22h-34z" fill="#161718" />
      <Bogie x={1800} />
      <Bogie x={2900} />
      <text x="1580" y="296" fill="#f6f5f1" fontSize="40" fontWeight="600" fontFamily="var(--font-nl)">
        NL 2 093
      </text>
    </svg>
  );
}

export function Sea() {
  return (
    <svg viewBox="0 0 3300 418" className={s.fleetArt} aria-hidden="true" focusable="false">
      <Box x={-700} y={-164} tone="l" />
      <Box x={534} y={-164} tone="g" />
      <Box x={1768} y={-164} tone="w" />
      <Box x={-700} y={98} tone="w" />
      <Box x={534} y={98} tone="w" mark />
      <Box x={1768} y={98} tone="l" />
      <path d="M0 356H2990L3010 250H3270Q3180 330 3140 418H0Z" fill={G} />
      <path d="M0 384H3158L3150 398H0Z" fill={Y} />
      <path d="M3010 250V212H3250M3060 250V212M3120 250V212M3180 250V212M3240 250V212" stroke={G} strokeWidth="6" fill="none" />
      <path d="M3096 250V120h10v130zM3076 140h50" stroke={G} strokeWidth="8" fill={G} />
      <circle cx="3090" cy="318" r="15" fill="#161718" stroke="#8e908d" strokeWidth="6" />
    </svg>
  );
}
