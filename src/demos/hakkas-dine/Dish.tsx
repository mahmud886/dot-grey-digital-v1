import type { Art } from "./menu";

/** Small deterministic generator, so server and client draw the same plate. */
function rng(seed: number) {
  let t = seed;
  return () => {
    t = (t * 16807) % 2147483647;
    return t / 2147483647;
  };
}
const r1 = (n: number) => Math.round(n * 10) / 10;
const at = (a: number, d: number) => [r1(150 + Math.cos(a) * d), r1(150 + Math.sin(a) * d)] as const;

function Plate({ base = "#fff6e2", rim = "#17765b" }: { base?: string; rim?: string }) {
  return (
    <>
      <ellipse cx="158" cy="164" rx="134" ry="130" fill="#2a120b" opacity=".22" />
      <circle cx="150" cy="150" r="136" fill={base} />
      <circle cx="150" cy="150" r="124" fill="none" stroke={rim} strokeWidth="5" />
      <circle
        cx="150"
        cy="150"
        r="114"
        fill="none"
        stroke={rim}
        strokeWidth="4"
        strokeDasharray="3 11"
      />
      <circle cx="150" cy="150" r="104" fill="#2a120b" opacity=".08" />
    </>
  );
}

function Leaf({ x, y, a, k = 1, c = "#2e9b62" }: { x: number; y: number; a: number; k?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r1(a)}) scale(${k})`}>
      <path d="M0 0c6-14 26-14 34 0-8 14-28 14-34 0z" fill={c} />
      <path d="M2 0h26" stroke="#fff" strokeOpacity=".45" strokeWidth="2" />
    </g>
  );
}

function Onion({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r1(k)})`}>
      <circle r="8" fill="none" stroke="#1d7a48" strokeWidth="5" />
      <circle r="5" fill="none" stroke="#b9e08a" strokeWidth="2.5" />
    </g>
  );
}

function Chilli({ x, y, a }: { x: number; y: number; a: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r1(a)})`}>
      <ellipse rx="9" ry="6.5" fill="#d61a1a" />
      <ellipse rx="5" ry="3.2" fill="#ffb27a" />
      <circle cx="-1.6" r="1.1" fill="#fff3d0" />
      <circle cx="1.8" r="1.1" fill="#fff3d0" />
    </g>
  );
}

function Noodles({ art }: { art: Extract<Art, { kind: "noodles" }> }) {
  const rand = rng(art.strand.length * 7919 + art.top.length * 104729);
  const loops = Array.from({ length: 34 }, () => {
    const a = rand() * Math.PI * 2;
    const [cx, cy] = at(a, 14 + rand() * 40);
    return {
      cx,
      cy,
      rx: r1(24 + rand() * 32),
      ry: r1(15 + rand() * 24),
      rot: Math.round(rand() * 180),
    };
  });
  const onions = Array.from({ length: 9 }, () => at(rand() * 6.28, 30 + rand() * 56));
  return (
    <>
      <ellipse cx="160" cy="166" rx="134" ry="130" fill="#2a120b" opacity=".25" />
      <circle cx="150" cy="150" r="136" fill="#2a120b" />
      <circle cx="150" cy="150" r="126" fill="none" stroke="#f7a61c" strokeWidth="3" strokeDasharray="14 8" />
      <circle cx="150" cy="150" r="116" fill="#4a2013" />
      <circle cx="150" cy="150" r="108" fill={art.broth} />
      <path d="M62 116a96 96 0 0 1 70-60" stroke="#fff" strokeOpacity=".35" strokeWidth="6" fill="none" strokeLinecap="round" />
      {loops.map((l, i) => (
        <g key={i} transform={`rotate(${l.rot} ${l.cx} ${l.cy})`} fill="none">
          <ellipse {...{ cx: l.cx, cy: l.cy, rx: l.rx, ry: l.ry }} stroke="#5a1f0a" strokeOpacity=".55" strokeWidth="10" />
          <ellipse {...{ cx: l.cx, cy: l.cy, rx: l.rx, ry: l.ry }} stroke={art.strand} strokeWidth="6.5" />
        </g>
      ))}
      {art.top === "beef" &&
        [-30, 4, 38].map((a, i) => (
          <g key={a} transform={`translate(${176 + i * 9} ${106 + i * 34}) rotate(${a})`}>
            <path d="M-38-14c18-14 56-12 72 2 8 12-2 26-20 28-24 2-52-2-58-12-3-6 0-14 6-18z" fill="#5b1f12" />
            <path d="M-34-12c18-10 50-10 64 2 5 9-4 16-18 17-22 2-46-1-50-8-2-4 0-8 4-11z" fill="#8e3a22" />
            <path d="M-24-6c14-6 34-4 46 2M-20 2c12-3 26-2 34 1" stroke="#d98a63" strokeWidth="3" fill="none" />
          </g>
        ))}
      {art.top === "egg" && (
        <g transform="translate(176 126) rotate(12)">
          <path d="M-52 2c-6-24 14-44 40-42 20-14 58 4 58 32 14 24-8 48-32 44-22 14-60 4-66-34z" fill="#fffaf0" />
          <path d="M-46 6c4 18 22 30 40 28" stroke="#e8b574" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="2" cy="-2" r="21" fill="#f79a14" />
          <ellipse cx="-4" cy="-9" rx="8" ry="5" fill="#ffd377" />
        </g>
      )}
      {art.top === "prawn" &&
        [[176, 104, 10], [198, 160, 80], [122, 186, 190]].map(([x, y, a]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
            <path d="M-28 12c0-30 26-44 48-30 12 8 12 26 2 32 0-16-10-22-22-18-12 4-14 14-12 26z" fill="#f0713a" />
            <path d="M-20-2l14 7M-8-18l6 14M10-22l-2 14" stroke="#ffd2ae" strokeWidth="4" />
            <path d="M18 14l12 10-4-14z" fill="#c2411a" />
          </g>
        ))}
      {art.top === "veg" && (
        <>
          <Leaf x={150} y={104} a={-24} k={1.9} c="#2e9b62" />
          <Leaf x={186} y={150} a={40} k={1.7} c="#49b46f" />
          <Leaf x={118} y={176} a={160} k={1.6} c="#2e9b62" />
          <circle cx="112" cy="116" r="24" fill="#a8d84e" />
          <circle cx="112" cy="116" r="19" fill="#e9f5b5" />
          <path d="M112 98v36M94 116h36M99 103l26 26M125 103l-26 26" stroke="#a8d84e" strokeWidth="3" />
        </>
      )}
      {onions.map(([x, y], i) =>
        i % 3 === 2 ? <Chilli key={i} x={x} y={y} a={i * 47} /> : <Onion key={i} x={x} y={y} k={0.8} />,
      )}
    </>
  );
}

function Bao({ art }: { art: Extract<Art, { kind: "bao" }> }) {
  return (
    <>
      <ellipse cx="160" cy="166" rx="136" ry="132" fill="#2a120b" opacity=".25" />
      <circle cx="150" cy="150" r="138" fill="#b9772c" />
      <circle cx="150" cy="150" r="130" fill="none" stroke="#8a5118" strokeWidth="3" />
      <circle cx="150" cy="150" r="122" fill="none" stroke="#dca254" strokeWidth="6" />
      <circle cx="150" cy="150" r="114" fill="#dba75c" />
      <g stroke="#b47a30" strokeWidth="4">
        {[-90, -66, -42, -18, 6, 30, 54, 78, 102].map((y) => {
          const w = r1(Math.sqrt(Math.max(0, 112 * 112 - (y - 6) * (y - 6))));
          return <path key={y} d={`M${150 - w} ${144 + y}h${r1(w * 2)}`} />;
        })}
      </g>
      <path d="M18 138h20v26H18zM262 138h20v26h-20z" fill="#5f3510" />
      {Array.from({ length: art.count }, (_, i) => {
        const a = (i / art.count) * Math.PI * 2 - Math.PI / 4;
        const [x, y] = at(a, art.count === 4 ? 58 : 52);
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 40})`}>
            <circle cx="4" cy="7" r="47" fill="#6d3f12" opacity=".4" />
            <circle r="46" fill={art.bun} />
            <path d="M-38 22a44 44 0 0 0 76 0 48 48 0 0 1-76 0z" fill="#2a120b" opacity=".12" />
            {Array.from({ length: 9 }, (_, k) => (
              <path
                key={k}
                d="M5-3c12 1 22-4 30-15"
                transform={`rotate(${k * 40})`}
                stroke="#a85c2a"
                strokeOpacity=".55"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            ))}
            <circle r="6" fill={i % 2 ? "#c2141b" : "#2e9b62"} />
          </g>
        );
      })}
    </>
  );
}

function Dumplings({ art }: { art: Extract<Art, { kind: "dumpling" }> }) {
  return (
    <>
      <Plate rim="#c2141b" />
      <circle cx="150" cy="150" r="98" fill={art.dip} opacity=".9" />
      <path d="M66 128a88 88 0 0 1 52-56" stroke="#fff" strokeOpacity=".4" strokeWidth="6" fill="none" strokeLinecap="round" />
      <g transform="rotate(-18 150 150)">
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} transform={`translate(${i % 2 ? 194 : 106} ${96 + Math.floor(i / 2) * 54}) scale(1.08)`}>
            <path d="M-38 12c4-34 72-34 76 0-8 18-68 18-76 0z" fill="#120603" opacity=".35" transform="translate(4 7)" />
            <path d="M-38 10c0-38 76-38 76 0-8 16-68 16-76 0z" fill={art.skin} />
            <path d="M-35 12c14 10 56 10 70 0" stroke="#b0692a" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path
              d="M-32-6l8 9M-21-14l6 10M-8-18l3 11M6-18l-1 11M19-15l-5 10M30-7l-8 9"
              stroke="#5b2a0d"
              strokeOpacity=".5"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>
      {[[96, 122], [150, 128], [206, 174], [140, 214], [168, 74]].map(([x, y], i) =>
        i % 2 ? <Chilli key={x} x={x} y={y} a={i * 40} /> : <Onion key={x} x={x} y={y} k={0.8} />,
      )}
    </>
  );
}

function Wok({ art }: { art: Extract<Art, { kind: "wok" }> }) {
  const rand = rng(art.glaze.charCodeAt(1) * 3571 + art.glaze.charCodeAt(3) * 911 + 13);
  const pieces = [
    ...Array.from({ length: 11 }, (_, i) => at((i / 11) * 6.28 + 0.2, 66 + rand() * 12)),
    ...Array.from({ length: 6 }, (_, i) => at((i / 6) * 6.28, 30 + rand() * 6)),
    at(0, 0),
  ];
  const shape = "M-26-8c4-16 22-20 34-14 14-2 24 12 18 24 2 14-14 22-28 18-14 4-30-8-24-28z";
  return (
    <>
      <Plate rim="#17765b" />
      <circle cx="150" cy="150" r="92" fill={art.dark} opacity=".5" />
      {pieces.map(([x, y], i) => {
        const rot = Math.round(rand() * 360);
        return (
          <g key={i}>
            <g transform={`translate(${x} ${y}) rotate(${rot})`}>
              <path d={shape} fill={art.dark} transform="translate(2 5)" />
              <path d={shape} fill={art.glaze} />
              <path d="M-14-8c4-8 14-10 20-7" stroke="#fff" strokeOpacity=".55" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              <path d="M-8 10c8 4 16 2 22-3" stroke={art.dark} strokeOpacity=".6" strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>
            {i % 2 === 0 && (
              <path
                d="M-15-6c10-10 24-8 30 2-4 8-22 12-30-2z"
                transform={`translate(${r1(x + 12)} ${r1(y - 12)}) rotate(${rot + 60})`}
                fill={art.bits[(i / 2) % art.bits.length]}
              />
            )}
          </g>
        );
      })}
      <Leaf x={140} y={128} a={-40} k={1.1} />
      <Chilli x={118} y={150} a={20} />
      <Chilli x={176} y={176} a={-30} />
      <Onion x={182} y={122} k={0.9} />
      <Onion x={130} y={190} k={0.9} />
    </>
  );
}

function Rice({ art }: { art: Extract<Art, { kind: "rice" }> }) {
  const rand = rng(art.grain.charCodeAt(2) * 7717 + 5);
  const grains = Array.from({ length: 170 }, () => {
    const d = Math.sqrt(rand()) * 86;
    const [x, y] = at(rand() * 6.28, d);
    return { x, y, r: Math.round(rand() * 180), k: rand() };
  });
  return (
    <>
      <Plate rim="#c2141b" />
      <circle cx="150" cy="150" r="90" fill="#8a4310" opacity=".45" />
      <circle cx="150" cy="147" r="86" fill={art.grain} />
      {grains.map((g, i) => (
        <g key={i} transform={`translate(${g.x} ${g.y}) rotate(${g.r})`}>
          {g.k > 0.86 ? (
            <rect x="-5" y="-5" width="10" height="10" rx="2.5" fill={art.bits[i % art.bits.length]} />
          ) : (
            <>
              <ellipse cy="1.6" rx="8" ry="3.4" fill="#8a4310" opacity=".35" />
              <ellipse rx="8" ry="3.4" fill={g.k > 0.4 ? art.grain : "#fffaf0"} />
            </>
          )}
        </g>
      ))}
      <Leaf x={134} y={150} a={-30} k={1.2} />
      <Leaf x={152} y={158} a={30} k={1} c="#49b46f" />
    </>
  );
}

function Drink({ art }: { art: Extract<Art, { kind: "drink" }> }) {
  return (
    <>
      <circle cx="150" cy="150" r="136" fill="#17765b" />
      <circle cx="150" cy="150" r="124" fill="none" stroke="#7fd3b3" strokeWidth="3" strokeDasharray="4 10" />
      <ellipse cx="156" cy="262" rx="58" ry="10" fill="#0c3f30" />
      <path d="M178 24l-22 100" stroke="#f7a61c" strokeWidth="9" strokeLinecap="round" />
      <path d="M94 70h112l-14 178a14 14 0 0 1-14 12h-56a14 14 0 0 1-14-12z" fill="#fff" opacity=".28" />
      <path d="M97 104h106l-12 140a10 10 0 0 1-10 9h-62a10 10 0 0 1-10-9z" fill={art.liquid} />
      <path d="M97 104h106l-1 14H98z" fill="#fff" opacity=".45" />
      {[[116, 130, -12], [152, 122, 14], [128, 168, 20]].map(([x, y, a]) => (
        <rect key={x} x={x} y={y} width="32" height="32" rx="6" fill="#fff" opacity=".5" transform={`rotate(${a} ${x + 16} ${y + 16})`} />
      ))}
      {art.garnish === "pearl" &&
        [[118, 238], [134, 242], [150, 239], [166, 242], [181, 237], [126, 226], [143, 228], [160, 227], [175, 225]].map(
          ([x, y]) => <circle key={x} cx={x} cy={y} r="8" fill="#2a120b" />,
        )}
      {art.garnish !== "pearl" && (
        <g transform="translate(202 78)">
          <circle r="30" fill="#4f9a2f" />
          <circle r="25" fill="#f2f7c4" />
          <path d="M0-23v46M-23 0h46M-16-16l32 32M16-16l-32 32" stroke="#8fc24a" strokeWidth="4" />
        </g>
      )}
      <path d="M106 80l10 156" stroke="#fff" strokeOpacity=".6" strokeWidth="6" strokeLinecap="round" />
    </>
  );
}

export function DishArt({ art, className }: { art: Art; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 300" aria-hidden="true">
      {art.kind === "noodles" && <Noodles art={art} />}
      {art.kind === "bao" && <Bao art={art} />}
      {art.kind === "dumpling" && <Dumplings art={art} />}
      {art.kind === "wok" && <Wok art={art} />}
      {art.kind === "rice" && <Rice art={art} />}
      {art.kind === "drink" && <Drink art={art} />}
    </svg>
  );
}
