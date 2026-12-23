import { WordPaths } from "./Wordmark";
import s from "./page.module.css";

const G = "#2a2c2d";
const G2 = "#3a3d3e";
const Y = "#ffc20e";

export function Wheel({ x, r = 51 }: { x: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${400 - r})`}>
      <circle r={r} fill="#161718" />
      <g className={s.wheel}>
        <circle r={r * 0.62} fill="#c9c9c4" />
        <circle r={r * 0.5} fill="#8e908d" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <circle key={a} r={r * 0.075} cx={r * 0.39} transform={`rotate(${a})`} fill="#2a2c2d" />
        ))}
        <circle r={r * 0.2} fill="#e4e3de" />
        <path d={`M0 0H${r * 0.17}`} stroke="#2a2c2d" strokeWidth="3" />
      </g>
    </g>
  );
}

/** Side elevation, 100 units to the metre: 16.5 m long, 4 m high, facing right. */
export function Truck({ className, view = "0 0 1650 400" }: { className?: string; view?: string }) {
  return (
    <svg viewBox={view} className={className} aria-hidden="true" focusable="false">
      {/* chassis */}
      <path d="M30 296H1340V314H30Z" fill="#161718" />
      <path d="M1180 312H1610V334H1180Z" fill="#161718" />
      <path d="M622 322H1000M622 344H1000" stroke="#6d706f" strokeWidth="9" />
      <path d="M640 310V350M810 310V350M982 310V350" stroke="#6d706f" strokeWidth="6" />
      <path d="M1056 312V384M1036 388H1076" stroke="#4a4d4e" strokeWidth="12" />
      <path d="M24 296V346H40" stroke="#161718" strokeWidth="8" fill="none" />
      <path d="M16 318h18v20H16z" fill="#b3261e" />
      <path d="M178 330q0-38 38-38h308q38 0 38 38l-10 6q-6-26-34-26H222q-28 0-34 26Z" fill="#161718" />
      {/* box */}
      <path d="M12 6H1356V298H12Z" fill={G} />
      <path d="M12 6H1356V16H12ZM12 288H1356V298H12Z" fill={G2} />
      <path d="M12 6H28V298H12ZM1342 6h14V298h-14Z" fill={G2} />
      <path d="M12 60h10M12 150h10M12 240h10" stroke="#8e908d" strokeWidth="10" />
      <g fill={Y}>
        {[90, 330, 570, 810, 1050, 1290].map((x) => (
          <path key={x} d={`M${x} 290h22v6h-22z`} />
        ))}
      </g>
      <g transform="translate(96 52) scale(1.94)" color="#f6f5f1">
        <WordPaths line={649.6} lineColor={Y} />
      </g>
      <text x="1330" y="272" textAnchor="end" fill="#f6f5f1" fontSize="24" fontWeight="600" fontFamily="var(--font-nl)">
        NL 0417
      </text>
      {/* tractor */}
      <path d="M1364 210h34v110h-34z" fill="#161718" />
      <path d="M1396 322V112L1440 40Q1450 24 1470 24H1556Q1584 24 1594 50L1634 176Q1640 190 1640 206V322Z" fill="#f6f5f1" stroke={G} strokeWidth="5" />
      <path d="M1396 112L1440 40Q1450 24 1470 24H1556Q1584 24 1594 50L1602 76H1420Z" fill={G} />
      <path d="M1500 92H1586Q1596 92 1600 102L1624 178H1500Z" fill="#39464c" />
      <path d="M1520 178L1556 92H1580L1546 178Z" fill="#fff" opacity=".16" />
      <path d="M1486 84V312M1632 180H1486" stroke={G} strokeWidth="3" fill="none" />
      <path d="M1396 175.4H1640V192.4H1396Z" fill={Y} />
      <path d="M1498 214h30" stroke={G} strokeWidth="7" />
      <path d="M1612 98h22v66h-22z" fill={G} />
      <path d="M1604 250h36v30h-36z" fill="#fff" stroke={G} strokeWidth="4" />
      <path d="M1396 304H1644V344H1624V322H1396Z" fill={G} />
      <path d="M1494 352q0-60 66-60t66 60h-14q-4-44-52-44t-52 44Z" fill={G} />
      <path d="M1384 318h100v44h-100z" fill="#4a4d4e" />
      <Wheel x={258} />
      <Wheel x={388} />
      <Wheel x={518} />
      <Wheel x={1268} />
      <Wheel x={1560} />
    </svg>
  );
}
