import type { CSSProperties } from "react";
import type { PageContent, Section } from "@/content/types";
import { toTitleCase } from "@/lib/title-case";

type Row = [title: string, text: string];

const rowsOf = (s: Section): Row[] =>
  s.kind === "cards" || s.kind === "steps" ? s.items
  : s.kind === "list" ? s.items.map((i): Row => [i, ""])
  : s.kind === "table" ? s.rows.map((r): Row => [r[0] ?? "", r[1] ?? ""])
  : [];

/** A picture of the page's own content: its first two structured sections, laid out one of five ways. */
export function HeroMock({ path, title, page }: { path: string; title: string; page: Pick<PageContent, "sections"> }) {
  const hash = [...path].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const [first, second] = page.sections.filter((s) => s.kind !== "prose");
  if (!first) return null;
  const rows = rowsOf(first).slice(0, 4);
  const extra = second ? rowsOf(second).slice(0, 3) : [];
  const layout = ["window", "phone", "timeline", "tiles", "stack"][hash % 5]!;

  return (
    <figure className={`mock mock-${layout}`} style={{ "--turn": `${(hash >>> 3) % 360}deg` } as CSSProperties}>
      <div className="mock-frame">
        <div className="mock-bar"><i /><i /><i /><span>bookacall.gg{path}</span></div>
        <div className="mock-body">
          <p className="mock-title">{title}</p>
          <p className="mock-label">{toTitleCase(first.heading)}</p>
          <ol className="mock-rows">
            {rows.map(([t, d], i) => (
              <li key={t} style={{ animationDelay: `${i * 0.12}s` }}>
                <b aria-hidden>{i + 1}</b>
                <span><strong>{toTitleCase(t)}</strong>{d && <small>{d}</small>}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      {second && extra.length > 0 && (
        <div className="mock-float">
          <p className="mock-label">{toTitleCase(second.heading)}</p>
          <ul>{extra.map(([t]) => <li key={t}>{toTitleCase(t)}</li>)}</ul>
        </div>
      )}
      <figcaption>Illustration of what this page covers.</figcaption>
    </figure>
  );
}
