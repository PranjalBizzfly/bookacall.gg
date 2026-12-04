"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** Letter-by-letter blur-up headline. Screen readers and crawlers get the plain text. */
export function Typed({ text, delay = 0, onScroll }: { text: string; delay?: number; onScroll?: boolean }) {
  let n = 0;
  return (
    <span className="tt" data-tt={onScroll ? "scroll" : "load"}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((c, i) => (
                <span key={i} className="tt-c" style={{ animationDelay: `${delay + n++ * 0.032}s` }}>
                  {c}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}

/** Masked word-by-word rise animation for subheadlines & section titles. */
export function BlurWords({ text, delay = 0, onScroll }: { text: string; delay?: number; onScroll?: boolean }) {
  return (
    <span className="tt" data-tt={onScroll ? "scroll" : "load"}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="word-mask">
              <span className="word-in" style={{ animationDelay: `${delay + w * 0.065}s` }}>
                {word}
              </span>
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}

/** Smoothly rotates through a list of short words/phrases with vertical blur crossfade. */
export function WordRotator({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, [words.length]);

  const current = words[index] ?? words[0] ?? "";
  return (
    <span className="inline-grid overflow-hidden align-bottom">
      <span className="sr-only">{words.join(", ")}</span>
      <span key={current} aria-hidden className="word-in grad-text font-extrabold">
        {current}
      </span>
    </span>
  );
}

/** Page-wide effects: scroll progress, header shrink, reveal on scroll, magnetic buttons, spotlight & 3D card tilt. */
export function Effects() {
  const path = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const scroll = () => {
      root.toggleAttribute("data-scrolled", window.scrollY > 24);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      root.style.setProperty("--scroll-p", Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4));
    };

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tilted: HTMLElement | null = null;
    let magnetic: HTMLElement | null = null;

    const move = (e: PointerEvent) => {
      if (!still && e.pointerType === "mouse") {
        root.style.setProperty("--px", (e.clientX / innerWidth - 0.5).toFixed(3));
        root.style.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(3));
      }

      const target = e.target as Element | null;
      const btn = target?.closest?.<HTMLElement>(".btn, .btn-quiet");
      if (magnetic && magnetic !== btn) {
        magnetic.style.removeProperty("--bx");
        magnetic.style.removeProperty("--by");
      }
      magnetic = btn ?? null;
      if (btn && !still && e.pointerType === "mouse") {
        const b = btn.getBoundingClientRect();
        const bx = ((e.clientX - b.left) / b.width - 0.5) * 10;
        const by = ((e.clientY - b.top) / b.height - 0.5) * 8;
        btn.style.setProperty("--bx", `${bx.toFixed(1)}px`);
        btn.style.setProperty("--by", `${by.toFixed(1)}px`);
      }

      const card = target?.closest?.<HTMLElement>(".card");
      if (tilted && tilted !== card) tilted.style.transform = "";
      tilted = card ?? null;
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - box.left}px`);
      card.style.setProperty("--my", `${e.clientY - box.top}px`);
      // Large panels stay flat: tilting them makes their text hard to read.
      if (!still && e.pointerType === "mouse" && box.width < 520) {
        const x = (e.clientX - box.left) / box.width - 0.5;
        const y = (e.clientY - box.top) / box.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5.5).toFixed(2)}deg) rotateY(${(x * 5.5).toFixed(2)}deg)`;
      }
    };

    const leave = () => {
      if (tilted) { tilted.style.transform = ""; tilted = null; }
      if (magnetic) { magnetic.style.removeProperty("--bx"); magnetic.style.removeProperty("--by"); magnetic = null; }
    };

    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      }
    }, { threshold: 0.1 });

    // Only elements still below the screen are hidden, so nothing visible flashes.
    document.querySelectorAll("[data-reveal], [data-tt=scroll]").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.96) el.classList.add("armed");
      io.observe(el);
    });

    scroll();
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", scroll);
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [path]);

  return <div aria-hidden className="scroll-progress" />;
}

const FEED = [
  ["ok", "Strategy session", "confirmed for 60 min", "USD · Meet"],
  ["ok", "Technical review", "payment verified", "INR · Zoom"],
  ["pending", "Mentorship call", "slot held · 14m left", "AED · Meet"],
  ["ok", "Coaching session", "24h reminder sent", "USD · Link"],
  ["ok", "Product consult", "meeting link created", "INR · Meet"],
] as const;

export function Ticker() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setN((v) => v + 1), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <ol className="mt-5 grid gap-2.5">
      {[0, 1, 2].map((i) => {
        const [state, name, text, tag] = FEED[(n - i + FEED.length * 2) % FEED.length]!;
        return (
          <li
            key={n - i}
            className={`flex items-center justify-between gap-3 rounded-xl border border-line bg-surface/90 px-4 py-2.5 text-sm shadow-xs backdrop-blur-sm transition-opacity ${i === 0 ? "row-in border-accent/40" : i === 2 ? "opacity-75" : ""}`}
          >
            <span className="flex min-w-0 items-center gap-3">
              <span aria-hidden className={`size-2.5 shrink-0 rounded-full ${state === "ok" ? "bg-accent shadow-[0_0_10px_var(--accent)]" : "bg-gold shadow-[0_0_10px_var(--gold)]"}`} />
              <span className="truncate"><b className="text-ink">{name}</b> <span className="text-muted">{text}</span></span>
            </span>
            <span className="shrink-0 rounded-full bg-soft px-2.5 py-0.5 text-[0.68rem] font-bold text-muted">{tag}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / 1300));
        // Ease-out expo for crisp deceleration
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        setValue(Math.round(to * eased));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.2 });
    if (ref.current) io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  return <span ref={ref}>{value}{suffix}</span>;
}
