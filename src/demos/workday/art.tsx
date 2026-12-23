import type { ReactNode } from "react";

/** Small drawn people. Hair is a shape behind and in front of one round face. */
export type Look = { bg: string; skin: string; hair: string; top: string; style: "bob" | "crop" | "bun" | "curls" | "long" | "cap" };

const hair: Record<Look["style"], { back?: ReactNode; front: ReactNode }> = {
  bob: { back: <path d="M12 26c0-20 24-20 24 0v8H12Z" />, front: <path d="M14 22c2-11 18-12 20 0-7 0-11-2-13-5-1 3-3 5-7 5Z" /> },
  crop: { front: <path d="M14 21c-1-12 21-14 20 0l-2-4c-5 1-11 0-14-2l-3 3Z" /> },
  bun: { back: <circle cx="24" cy="8" r="5.5" />, front: <path d="M14 21c1-11 19-11 20 0-5-1-7-4-10-6-3 2-5 5-10 6Z" /> },
  curls: { back: <path d="M13 24a6 6 0 0 1 0-9 6.500 6.500 0 0 1 9-6 7 7 0 0 1 11 4 6 6 0 0 1 2 10l-3 3H15Z" />, front: <path d="M15 19c2-5 6-6 9-4 3-3 8-1 9 4-3 1-5-1-6-2-3 2-7 2-12 2Z" /> },
  long: { back: <path d="M12 24c0-19 24-19 24 0v16H12Z" />, front: <path d="M14 22c1-12 19-12 20 0-3-1-5-4-6-7-3 4-8 7-14 7Z" /> },
  cap: { front: <path d="M13 19c0-13 22-13 22 0l4 2H13Z" /> },
};

export function Face({ look, size = 48 }: { look: Look; size?: number }) {
  const h = hair[look.style];
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" style={{ borderRadius: "34%", flex: "none", background: look.bg }}>
      <g fill={look.hair}>{h.back}</g>
      <path d="M7 50c0-11 7-15 17-15s17 4 17 15Z" fill={look.top} />
      <path d="M20 30h8v7a4 4 0 0 1-8 0Z" fill={look.skin} />
      <ellipse cx="24" cy="23" rx="9.500" ry="11" fill={look.skin} />
      <g fill={look.hair}>{h.front}</g>
      <circle cx="20.500" cy="24" r="1.200" fill="#3a1020" />
      <circle cx="27.500" cy="24" r="1.200" fill="#3a1020" />
      <path d="M21 28.500c1.500 1.800 4.500 1.800 6 0" fill="none" stroke="#3a1020" strokeWidth="1.300" strokeLinecap="round" />
    </svg>
  );
}

const paths = {
  approve: "M4 12.5 9.500 18 20 6.500",
  decline: "M6 6l12 12M18 6 6 18",
  status: "M12 7v5.500l3.500 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
  submit: "M12 5v14M5 12h14",
  back: "M14.500 5 8 12l6.500 7",
  browse: "M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v5H4zM14 15h6v5h-6z",
  undo: "M8 5 4 9l4 4M4.500 9H14a5.500 5.500 0 0 1 0 11h-3",
  alert: "M12 5v9M12 18.500v.200",
  offline: "M3 3l18 18M5 12a10 10 0 0 1 5-3M19 12a10 10 0 0 0-4-2.600M9 16a4.500 4.500 0 0 1 6 0",
} as const;

export function Icon({ name, size = 24, weight = 2.8 }: { name: keyof typeof paths; size?: number; weight?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
      <path d={paths[name]} />
    </svg>
  );
}

export function Logo() {
  return (
    <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
      <rect width="40" height="40" rx="13" fill="#3a1020" />
      <circle cx="13.500" cy="23.500" r="6" fill="#ffc3b3" />
      <circle cx="27" cy="16" r="6" fill="#ffc3b3" />
      <path d="M8 13.500a9 9 0 0 1 7-3.500" fill="none" stroke="#ffc3b3" strokeWidth="2.600" strokeLinecap="round" />
    </svg>
  );
}
