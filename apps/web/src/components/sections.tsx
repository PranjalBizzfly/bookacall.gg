import { toTitleCase } from "@/lib/title-case";
import type { Section } from "@/content/types";

export function SectionView({ s }: { s: Section }) {
  return (
    <section data-reveal className="py-12">
      <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{toTitleCase(s.heading)}</h2>
      <span aria-hidden className="mt-3 block h-1 w-12 rounded-full bg-accent" />
      {"intro" in s && s.intro && <p className="mt-2 max-w-2xl text-muted">{s.intro}</p>}
      <div className="mt-6">
        {s.kind === "cards" && (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.items.map(([t, d], i) => <li key={t} className="card inner-card"><span aria-hidden className="icon mb-4">{i + 1}</span><h3 className="font-bold">{toTitleCase(t)}</h3><p className="mt-2 text-sm text-muted">{d}</p></li>)}
          </ul>
        )}
        {s.kind === "steps" && (
          <ol className="max-w-2xl border-l border-line">
            {s.items.map(([t, d], i) => (
              <li key={t} className="relative pb-6 pl-8 last:pb-0">
                <span aria-hidden className="absolute -left-3.5 grid size-7 place-items-center rounded-full bg-accent text-xs font-bold text-accent-ink">{i + 1}</span>
                <h3 className="font-semibold">{toTitleCase(t)}</h3><p className="text-sm text-muted">{d}</p>
              </li>
            ))}
          </ol>
        )}
        {s.kind === "list" && (
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {s.items.map((i) => <li key={i} className="flex gap-3 border-b border-line py-3 text-sm"><span aria-hidden className="font-bold text-accent">✓</span>{i}</li>)}
          </ul>
        )}
        {s.kind === "prose" && <div className="max-w-2xl space-y-4 leading-relaxed text-muted">{s.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>}
        {s.kind === "table" && (
          <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
            <table className="w-full text-left text-sm">
              <thead className="bg-soft"><tr>{s.columns.map((c) => <th key={c} scope="col" className="px-4 py-3 font-semibold">{toTitleCase(c)}</th>)}</tr></thead>
              <tbody>{s.rows.map((r) => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className="px-4 py-3">{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
