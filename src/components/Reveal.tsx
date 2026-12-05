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
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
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
