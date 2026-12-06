"use client";

import { useEffect, useRef } from "react";

type Props = {
  children: React.ReactNode;
  /** Direction the content travels in from. "grow" stays visible and only scales up to full size. */
  from?: "up" | "left" | "right" | "zoom" | "grow";
  /** Delay in ms, for staggering siblings. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "span";
};

/** Fades/slides its children in the first time they scroll into view. */
export default function Reveal({ children, from = "up", delay = 0, className = "", as: Tag = "div" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Starts a little before the element reaches the screen, so on a fast scroll it is
    // already appearing instead of leaving an empty black gap. Anything the page has
    // already scrolled past (fast scroll, jump links) is shown straight away.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px 15% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`reveal reveal-${from} ${className}`}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
