import Link from "next/link";
import s from "./demo.module.css";

/** The strip above every demo page: says what this is, and leads back to the case study. */
export function DemoBar({ slug, note }: { slug: string; note?: string }) {
  return (
    <aside className={s.bar} aria-label="About this page">
      <span>
        <b>Concept</b> designed by DotGrey Digital. {note ?? "Not the client's live website."}
      </span>
      <Link href={`/work/${slug}`}>← Case study</Link>
    </aside>
  );
}
