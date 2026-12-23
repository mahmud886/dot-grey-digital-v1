/**
 * The wordmark: one stroke weight, one radius, x-height 64 on a 100-unit letter.
 * The crossbar of the final e is the only flourish; `line` runs it on to that x.
 */
export const WORD_W = 520;

export function WordPaths({ line, lineColor }: { line?: number; lineColor?: string }) {
  const arch = "a21.5 21.5 0 0 1 43 0V100";
  return (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="17">
        <path d={`M8.5 100V36M8.5 66${arch}`} />
        <rect x="82.5" y="44.5" width="45" height="47" rx="22.5" />
        <path d="M150.5 100V36M150.5 66a21.5 21.5 0 0 1 21.5-21.5h9" />
        <path d="M204 14V80a11.5 11.5 0 0 0 11.5 11.5H229M189 44.5H229" />
        <path d={`M251.5 100V0M251.5 66${arch}`} />
        <path d="M326.5 0V100M359.5 36V100M359.5 3V21" />
        <path d={`M392.5 100V36M392.5 66${arch}`} />
        <path d="M511.5 68V67a22.5 22.5 0 0 0-45 0v2a22.5 22.5 0 0 0 22.5 22.5h23" />
        <path d="M466.5 68H520" />
      </g>
      {line && <path d={`M${WORD_W} 68H${line}`} stroke={lineColor ?? "currentColor"} strokeWidth="17" />}
    </>
  );
}

export function Wordmark({ className, line, title }: { className?: string; line?: number; title?: string }) {
  return (
    <svg viewBox={`0 0 ${line ?? WORD_W} 100`} className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <WordPaths line={line} />
    </svg>
  );
}
