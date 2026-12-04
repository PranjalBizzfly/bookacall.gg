"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type Group = { label: string; links: { href: string; title: string }[] };

/** A side drawer. The native modal dialog supplies the backdrop, Esc and focus handling. */
export function MobileMenu({ groups }: { groups: Group[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const close = () => dialog.current?.close();
  useEffect(() => dialog.current?.close(), [path]);

  return (
    <div className="xl:hidden">
      <button type="button" className="nav-pill w-10.5 justify-center" aria-label="Open Menu" onClick={() => dialog.current?.showModal()}>☰</button>
      <dialog ref={dialog} className="drawer" aria-label="Menu" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="drawer-body">
          <button type="button" className="search-esc ml-auto block" onClick={close}>Close</button>
          {groups.map(({ label, links }) => (
            <details key={label} name="drawer" className="border-b border-line py-3">
              <summary className="cursor-pointer font-bold">{label}</summary>
              <ul className="mg mt-2">{links.map((l) => <li key={l.href}><Link href={l.href} onClick={close}>{l.title}</Link></li>)}</ul>
            </details>
          ))}
          <ul className="mg mt-3">
            <li><Link href="/" onClick={close}>Home</Link></li>
            <li><Link href="/marketing/contact-us" onClick={close}>Contact Us</Link></li>
            <li><Link href="/application/login" onClick={close}>Login</Link></li>
          </ul>
        </div>
      </dialog>
    </div>
  );
}
