"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { ImageOff } from "lucide-react";

/**
 * Drop-in for next/image used for vehicle and content photos:
 * - dark shimmer while the photo loads, then a short fade-in
 * - if a photo fails it is retried once, then a clean placeholder is shown
 *   instead of the browser's broken-image icon and alt text
 */
export default function SafeImage({ alt, className = "", onLoad, onError, ...props }: ImageProps) {
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  // images that already run their own animation (e.g. hero ken-burns) or load first skip the fade
  const fade = !props.priority && !className.includes("animate-");

  if (failed) {
    return props.fill ? (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-2 to-black text-white/30"
      >
        <ImageOff className="h-8 w-8" />
        <span className="text-[11px] font-semibold uppercase tracking-wider">Photo coming soon</span>
      </div>
    ) : null;
  }

  return (
    <>
      {props.fill && !loaded && <span aria-hidden className="img-skeleton absolute inset-0" />}
      <Image
        key={attempt}
        {...props}
        alt={alt}
        className={`${className} ${loaded && fade ? "img-fade-in" : ""}`}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          if (attempt < 1) setTimeout(() => setAttempt((a) => a + 1), 800);
          else setFailed(true);
          onError?.(e);
        }}
      />
    </>
  );
}
