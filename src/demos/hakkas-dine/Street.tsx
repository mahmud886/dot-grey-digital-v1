import s from "./page.module.css";

function Lantern({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle cy="34" r="74" fill="url(#hd-glow)" />
      <path d="M0-20V6" stroke="#120603" strokeWidth="3" />
      <rect x="-14" y="4" width="28" height="8" rx="2" fill="#f7a61c" />
      <ellipse cy="36" rx="36" ry="28" fill="#e0201f" />
      <path d="M-18 13c-14 14-14 32 0 46M0 9v54M18 13c14 14 14 32 0 46" stroke="#8f0e12" strokeWidth="2.5" fill="none" />
      <ellipse cx="-14" cy="26" rx="8" ry="6" fill="#ff8c5a" opacity=".7" />
      <rect x="-14" y="61" width="28" height="7" rx="2" fill="#f7a61c" />
      <path d="M-7 68v20M0 68v26M7 68v20" stroke="#f7a61c" strokeWidth="3" />
    </g>
  );
}

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 566)`} fill="none">
      <circle r="58" stroke="#120603" strokeWidth="9" />
      <circle r="50" stroke="#d9d2c0" strokeWidth="3" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d="M-50 0H50" stroke="#d9d2c0" strokeWidth="1.6" transform={`rotate(${i * 22.5})`} />
      ))}
      <circle r="8" fill="#f7a61c" />
    </g>
  );
}

/** Our corner of the road at night: shopfront, lanterns, a painted rickshaw. */
export function Street() {
  return (
    <svg
      className={s.street}
      viewBox="0 0 1440 660"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="The restaurant at night: a lit shopfront under red lanterns, with a painted rickshaw waiting outside"
    >
      <defs>
        <radialGradient id="hd-glow">
          <stop offset="0" stopColor="#ffb445" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffb445" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* neighbours */}
      <path d="M0 180h170v-60h150v90h110v450H0zM1010 130h150v70h130v-50h150v510h-430z" fill="#3a1a12" />
      <g fill="#f7a61c" opacity=".55">
        {[[36, 220], [96, 220], [200, 160], [260, 160], [36, 290], [260, 240], [200, 320], [1050, 170], [1200, 240], [1330, 190], [1390, 190], [1330, 270], [1110, 170], [1240, 330]].map(
          ([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="34" height="44" rx="2" />
          ),
        )}
      </g>
      {/* our building */}
      <path d="M400 70h640v550H400z" fill="#a90f16" />
      <path d="M380 70h680l-34-44H414z" fill="#17765b" />
      <g stroke="#0c4a38" strokeWidth="5">
        {Array.from({ length: 21 }, (_, i) => (
          <path key={i} d={`M${412 + i * 31} 70l${((10 - i) * -1.4).toFixed(1)}-42`} />
        ))}
      </g>
      <path d="M368 70h704v14H368z" fill="#f7a61c" />
      <rect x="440" y="112" width="560" height="96" rx="8" fill="#2a120b" />
      <text x="720" y="184" textAnchor="middle" className={s.shopSign}>
        HAKKA&rsquo;S DINE
      </text>
      {/* window with the noodle puller */}
      <rect x="446" y="300" width="330" height="236" rx="6" fill="#ffd98a" />
      <rect x="446" y="300" width="330" height="236" rx="6" fill="none" stroke="#2a120b" strokeWidth="10" />
      <path d="M446 470h330v66H446z" fill="#b9772c" />
      <circle cx="610" cy="366" r="25" fill="#9a5630" />
      <path d="M583 358c0-34 54-34 54 0z" fill="#fff6e2" />
      <path d="M576 470c0-52 14-72 34-72s34 20 34 72z" fill="#fff6e2" />
      <path d="M586 414l-74 18M634 414l74 18" stroke="#fff6e2" strokeWidth="17" strokeLinecap="round" />
      <circle cx="506" cy="434" r="10" fill="#9a5630" />
      <circle cx="714" cy="434" r="10" fill="#9a5630" />
      <g fill="none" stroke="#a2430c" strokeWidth="3">
        {[0, 8, 16, 24, 32].map((k) => (
          <path key={k} d={`M506 ${434 + k * 0.2}C560 ${458 + k} 660 ${458 + k} 714 ${434 + k * 0.2}`} />
        ))}
      </g>
      <path d="M470 330h60M470 346h40" stroke="#fff6e2" strokeWidth="6" strokeLinecap="round" />
      {/* door */}
      <rect x="820" y="300" width="160" height="320" fill="#2a120b" />
      <rect x="834" y="314" width="132" height="306" fill="#ffc766" />
      <path d="M900 314v306M834 440h132" stroke="#2a120b" strokeWidth="8" />
      <path d="M834 314h132v62c-22-18-44-18-66 0-22-18-44-18-66 0z" fill="#17765b" />
      {/* awning */}
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M${440 + i * 35} 236h35v44a17.5 17.5 0 0 1-35 0z`} fill={i % 2 ? "#fff1d3" : "#17765b"} />
      ))}
      {/* vertical sign */}
      <rect x="1052" y="96" width="82" height="372" rx="8" fill="#f7a61c" />
      <rect x="1062" y="106" width="62" height="352" rx="4" fill="#2a120b" />
      {"NOODLES".split("").map((c, i) => (
        <text key={i} x="1093" y={152 + i * 49} textAnchor="middle" className={s.vertSign}>
          {c}
        </text>
      ))}
      {/* lantern line */}
      <path d="M0 210Q220 290 400 200M1040 200q220 100 400 10" stroke="#120603" strokeWidth="4" fill="none" />
      <Lantern x={90} y={254} />
      <Lantern x={214} y={268} k={1.15} />
      <Lantern x={330} y={246} />
      <Lantern x={1200} y={270} k={1.1} />
      <Lantern x={1330} y={260} />
      {/* road */}
      <path d="M0 618h1440v42H0z" fill="#120603" />
      <path d="M60 640h120M320 640h120M580 640h120M840 640h120M1100 640h120M1340 640h100" stroke="#f7a61c" strokeWidth="5" opacity=".7" />
      {/* rickshaw */}
      <g transform="translate(20 0)">
        <Wheel x={110} />
        {/* folding hood: five painted panels fanning from the seat hinge */}
        {["#d9185b", "#f7a61c", "#17765b", "#fff1d3", "#d9185b"].map((c, i) => {
          const pt = (k: number) => {
            const a = ((178 + k * 25) * Math.PI) / 180;
            return `${Math.round(122 + Math.cos(a) * 104)} ${Math.round(462 + Math.sin(a) * 140)}`;
          };
          return (
            <path key={i} d={`M122 462L${pt(i)}A104 140 0 0 1 ${pt(i + 1)}z`} fill={c} stroke="#120603" strokeWidth="4" strokeLinejoin="round" />
          );
        })}
        <path d="M44 474v-50q0-14 14-14h20v64z" fill="#c2141b" />
        <path d="M60 456h112v18H60z" fill="#c2141b" />
        <path d="M30 470h148l14 58H44z" fill="#17765b" />
        <path d="M44 528h148v14H48z" fill="#f7a61c" />
        <g fill="#fff1d3">
          <circle cx="76" cy="500" r="11" />
          <circle cx="112" cy="500" r="11" />
          <circle cx="148" cy="500" r="11" />
        </g>
        <g fill="#c2141b">
          <circle cx="76" cy="500" r="5" />
          <circle cx="112" cy="500" r="5" />
          <circle cx="148" cy="500" r="5" />
        </g>
        <path d="M184 534l62-6 52-66 32 104M246 528l-14-78M298 462l-14-40h-28" stroke="#1f8f6b" strokeWidth="9" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M212 448h44" stroke="#120603" strokeWidth="13" strokeLinecap="round" />
        <Wheel x={330} />
      </g>
    </svg>
  );
}
