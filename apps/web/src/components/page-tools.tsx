"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

/** Opens each new page at its top, and offers a button with a scroll progress ring to jump down or back up. */
export function PageTools() {
  const path = usePathname();
  const previous = useRef(path);
  const [state, setState] = useState({ up: false, progress: 0 });

  useLayoutEffect(() => {
    if (previous.current === path) return;
    previous.current = path;
    if (!location.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [path]);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      setState({ up: window.scrollY > window.innerHeight / 2, progress });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - state.progress);

  return (
    <button
      type="button"
      className="scroll-toggle"
      aria-label={state.up ? "Back To Top" : "Go To Bottom"}
      onClick={() => window.scrollTo({ top: state.up ? 0 : document.documentElement.scrollHeight, behavior: "smooth" })}
    >
      <svg aria-hidden viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90">
        <circle cx="24" cy="24" r={radius} fill="none" stroke="var(--line)" strokeWidth="2.5" />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 80ms linear" }}
        />
      </svg>
      <span aria-hidden className="relative text-base leading-none">{state.up ? "↑" : "↓"}</span>
    </button>
  );
}
