"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * Photos are resized by Unsplash's own CDN instead of the Next.js image optimizer.
 * The optimizer had to download every photo first and sometimes timed out, which
 * left cards showing broken images. Unsplash serves the right size (and WebP/AVIF
 * via auto=format) directly, so there is one less thing that can fail.
 */
export default function imageLoader({ src, width, quality }: ImageLoaderProps): string {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    const p = url.searchParams;
    // keep the crop shape when the URL fixes both width and height (gallery views)
    const w0 = Number(p.get("w")), h0 = Number(p.get("h"));
    if (w0 && h0) p.set("h", String(Math.round((h0 * width) / w0)));
    p.set("w", String(width));
    p.set("q", String(quality ?? 75));
    if (!p.has("auto")) p.set("auto", "format");
    if (!p.has("fit")) p.set("fit", "crop");
    return url.toString();
  }
  // local files in /public are served as they are
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}
