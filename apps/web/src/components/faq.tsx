/** Sharing one `name` makes the browser keep a single answer open. Keyboard and expanded state are native. */
export function Faq({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="mx-auto mt-8 grid max-w-3xl gap-3 text-left">
      {items.map(([q, a]) => (
        <details key={q} name="faq" className="card faq-card group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
            <span>{q}</span>
            <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-tint text-lg leading-none text-accent transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <div className="faq-body">
            <div>
              <p className="pt-3 text-sm leading-relaxed text-muted">{a}</p>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
