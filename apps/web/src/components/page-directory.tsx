"use client";

import Link from "next/link";
import { useState } from "react";
import { toTitleCase } from "@/lib/title-case";

type Group = { name: string; pages: { href: string; title: string }[] };

export function PageDirectory({ groups }: { groups: Group[] }) {
  const [query, setQuery] = useState("");
  const [section, setSection] = useState("All");
  const [closed, setClosed] = useState<string[]>([]);

  const needle = query.trim().toLowerCase();
  const shown = groups
    .filter((g) => section === "All" || g.name === section)
    .map((g) => ({ ...g, pages: g.pages.filter((p) => p.title.toLowerCase().includes(needle)) }))
    .filter((g) => g.pages.length);
  const count = shown.reduce((n, g) => n + g.pages.length, 0);
  const total = groups.reduce((n, g) => n + g.pages.length, 0);
  const allClosed = shown.length > 0 && shown.every((g) => closed.includes(g.name));
  const chips = [["All", total] as const, ...groups.map((g) => [g.name, g.pages.length] as const)];
  const plural = (n: number) => `${n} ${n === 1 ? "Page" : "Pages"}`;

  return (
    <div className="dir-wrap py-12">
      <div className="dir-panel">
        <div className="flex flex-wrap items-center gap-6">
          <input type="search" className="dir-input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search pages..." aria-label="Search pages" />
          <p role="status" className="text-sm font-extrabold uppercase tracking-wider">{plural(count)}</p>
          <button type="button" className="dir-collapse" onClick={() => setClosed(allClosed ? [] : groups.map((g) => g.name))}>{allClosed ? "Expand All" : "Collapse All"}</button>
        </div>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {chips.map(([name, n]) => (
            <button key={name} type="button" className="dir-chip" aria-pressed={section === name} onClick={() => setSection(name)}>{toTitleCase(name)}<small>{n}</small></button>
          ))}
        </div>
      </div>
      {shown.map((g) => {
        const open = !closed.includes(g.name);
        return (
          <section key={g.name} className="mt-16">
            <div className="dir-head">
              <h2>{toTitleCase(g.name)}</h2>
              <button type="button" aria-expanded={open} aria-label={`${g.name}, ${plural(g.pages.length)}`} onClick={() => setClosed(open ? [...closed, g.name] : closed.filter((c) => c !== g.name))}>
                {plural(g.pages.length)} <span aria-hidden className="dir-chevron" />
              </button>
            </div>
            {open && <ul className="dir-list">{g.pages.map((p) => <li key={p.href}><Link href={p.href}>{p.title}</Link></li>)}</ul>}
          </section>
        );
      })}
      {!shown.length && <p className="mt-10 text-muted">No pages found.</p>}
    </div>
  );
}
