"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

const START_HERE = ["/features/personal-booking-pages", "/features/paid-meetings", "/marketing/how-bookacall-works", "/marketing/product-tour", "/marketing/interactive-product-demo", "/marketing/contact-us"];

export function NavLink({ href, paths = [href], children }: { href: string; paths?: string[]; children: ReactNode }) {
  const pathname = usePathname();
  return <Link href={href} className="nav-link" data-active={paths.includes(pathname) || undefined}>{children}</Link>;
}

export function NavSearch({ pages }: { pages: { href: string; title: string }[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || target.isContentEditable || target.matches("input, textarea, select")) return;
      e.preventDefault();
      dialog.current?.showModal();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => dialog.current?.close(), [pathname]);

  const [active, setActive] = useState(0);
  const needle = query.trim().toLowerCase();
  const results = needle
    ? pages.filter((p) => p.title.toLowerCase().includes(needle)).slice(0, 6)
    : START_HERE.flatMap((href) => pages.filter((p) => p.href === href));

  function onArrows(e: React.KeyboardEvent) {
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (step && results.length) {
      e.preventDefault();
      setActive((active + step + results.length) % results.length);
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      dialog.current?.close();
      router.push(results[active].href);
    }
  }

  return (
    <>
      <button type="button" className="nav-pill nav-search" aria-label="Search" onClick={() => dialog.current?.showModal()}>
        <svg aria-hidden viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <span className="max-2xl:hidden">Search</span>
        <kbd className="max-2xl:hidden">/</kbd>
      </button>
      <dialog ref={dialog} className="search-dialog" aria-label="Search pages" onClose={() => { setQuery(""); setActive(0); }} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <div className="search-bar">
          <svg aria-hidden viewBox="0 0 24 24" className="size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input autoFocus value={query} onChange={(e) => { setQuery(e.target.value); setActive(0); }} onKeyDown={onArrows} placeholder="Search features, solutions, guides..." aria-label="Search pages" />
          <button type="button" className="search-esc" onClick={() => dialog.current?.close()}>Esc</button>
        </div>
        <div className="p-3">
          {!needle && <p className="search-label">Start here</p>}
          <ul>
            {results.map((p, i) => (
              <li key={p.href}>
                <Link href={p.href} className="search-item" data-active={i === active || undefined} onMouseEnter={() => setActive(i)} onClick={() => dialog.current?.close()}>{p.title}<span aria-hidden>→</span></Link>
              </li>
            ))}
          </ul>
          {!results.length && <p className="px-3 py-2 text-sm">No pages found.</p>}
          <p className="px-3 py-3 text-sm text-muted">Type to search every page on the site. Use ↑ ↓ to move, Enter to open.</p>
        </div>
        <Link href="/site-map" className="search-all" onClick={() => dialog.current?.close()}>
          <span><span aria-hidden className="text-accent">⊞</span> Explore All Pages</span>
          <small>{pages.length} Pages <span aria-hidden className="text-accent">→</span></small>
        </Link>
      </dialog>
    </>
  );
}
