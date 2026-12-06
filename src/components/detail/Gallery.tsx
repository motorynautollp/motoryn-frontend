"use client";

import Image from "@/components/ui/SafeImage";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export default function Gallery({ photos, title }: { photos: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [full, setFull] = useState(false);
  const thumbs = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const count = photos.length;

  const go = useCallback((d: number) => setIndex((i) => (i + d + count) % count), [count]);

  // Keep the active thumbnail in view
  useEffect(() => {
    const el = thumbs.current?.children[index] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [index]);

  // Keyboard: arrows anywhere on the page, Esc closes full screen
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "Escape") setFull(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  useEffect(() => {
    document.body.style.overflow = full ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [full]);

  const swipe = {
    onTouchStart: (e: React.TouchEvent) => (touchX.current = e.touches[0].clientX),
    onTouchEnd: (e: React.TouchEvent) => {
      if (touchX.current == null) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      touchX.current = null;
    },
  };

  const Arrows = ({ big = false }: { big?: boolean }) => (
    <>
      {(["prev", "next"] as const).map((dir) => (
        <button
          key={dir}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(dir === "prev" ? -1 : 1);
          }}
          aria-label={dir === "prev" ? "Previous photo" : "Next photo"}
          className={`absolute top-1/2 z-10 flex -translate-y-1/2 items-center justify-center bg-black/60 text-white backdrop-blur transition-colors hover:bg-brand ${
            dir === "prev" ? "left-3" : "right-3"
          } ${big ? "h-12 w-12" : "h-10 w-10"}`}
        >
          {dir === "prev" ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
        </button>
      ))}
    </>
  );

  return (
    <div>
      {/* Main photo */}
      <div className="group relative aspect-[16/10] overflow-hidden border border-line bg-surface" {...swipe}>
        {photos.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${title}, photo ${i + 1} of ${count}`}
            fill
            priority={i === 0}
            sizes="(min-width:1024px) 60vw, 100vw"
            className={`object-cover transition-opacity duration-500 ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <Arrows />
        <button
          type="button"
          onClick={() => setFull(true)}
          className="absolute right-3 top-3 z-10 flex items-center gap-2 bg-black/60 px-3 py-2 text-xs font-semibold backdrop-blur transition-colors hover:bg-brand"
        >
          <Expand className="h-4 w-4" /> Full screen
        </button>
        <span className="absolute bottom-3 left-3 z-10 bg-black/70 px-3 py-1.5 text-xs font-semibold backdrop-blur">
          {index + 1} / {count}
        </span>
      </div>

      {/* Thumbnails */}
      <div ref={thumbs} className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index}
            className={`relative aspect-[16/10] w-24 shrink-0 overflow-hidden border-2 transition-all sm:w-28 ${
              i === index ? "border-brand" : "border-transparent opacity-55 hover:opacity-100"
            }`}
          >
            <Image src={src} alt="" fill sizes="112px" className="object-cover" />
          </button>
        ))}
      </div>

      {/* Full-screen viewer */}
      {full && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photos`}
          className="fixed inset-0 z-[80] flex flex-col bg-black/95"
          onClick={() => setFull(false)}
        >
          <div className="flex items-center justify-between px-4 py-3 text-sm sm:px-6">
            <p className="truncate font-semibold">{title}</p>
            <div className="flex items-center gap-4">
              <span className="text-muted">
                {index + 1} / {count}
              </span>
              <button type="button" aria-label="Close" className="p-2 hover:bg-white/10">
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>
          <div className="relative flex-1" onClick={(e) => e.stopPropagation()} {...swipe}>
            <Image src={photos[index]} alt={`${title}, photo ${index + 1}`} fill sizes="100vw" className="object-contain" />
            <Arrows big />
          </div>
          <div className="flex justify-center gap-2 overflow-x-auto px-4 py-4" onClick={(e) => e.stopPropagation()}>
            {photos.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                className={`relative h-12 w-20 shrink-0 overflow-hidden border-2 ${
                  i === index ? "border-brand" : "border-transparent opacity-50 hover:opacity-100"
                }`}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
