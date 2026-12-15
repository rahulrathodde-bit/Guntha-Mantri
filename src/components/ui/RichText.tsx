import Link from "next/link";
import { Info } from "lucide-react";
import type { Block } from "@/content/types";
import { Fragment, type ReactNode } from "react";

/** Minimal inline formatter: **bold** and [text](/href). Content is authored in-repo, never user input. */
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) parts.push(<strong key={i++}>{m[1]}</strong>);
    else if (m[2] && m[3]) {
      const href = m[3];
      parts.push(
        href.startsWith("/") ? (
          <Link key={i++} href={href}>{m[2]}</Link>
        ) : (
          <a key={i++} href={href} target="_blank" rel="noopener noreferrer">{m[2]}</a>
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((p, k) => <Fragment key={k}>{p}</Fragment>)}</>;
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (typeof b === "string") return <p key={i}><Inline text={b} /></p>;
        if (b.type === "ul" || b.type === "ol") {
          const L = b.type;
          return <L key={i}>{b.items.map((it) => <li key={it}><Inline text={it} /></li>)}</L>;
        }
        if (b.type === "table")
          return (
            <div key={i} className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
              <table>
                <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>{b.rows.map((r, ri) => <tr key={ri}>{r.map((c, ci) => <td key={ci}>{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          );
        if (b.type !== "callout") return null;
        return (
          <aside key={i} className="my-8 flex gap-4 border-l-2 border-gold bg-gold-100/60 p-5 text-[0.95rem]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-700" aria-hidden />
            <div>
              {b.title && <p className="mb-1! font-semibold text-navy">{b.title}</p>}
              <p className="mb-0!"><Inline text={b.text} /></p>
            </div>
          </aside>
        );
      })}
    </>
  );
}
