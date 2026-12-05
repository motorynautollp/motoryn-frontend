"use client";

import { useState } from "react";
import BlogCard from "./BlogCard";
import Reveal from "@/components/Reveal";
import type { BlogCategory, BlogPost } from "@/lib/blog";

/** Category tabs + post grid. */
export default function BlogBrowser({ posts, categories }: { posts: BlogPost[]; categories: BlogCategory[] }) {
  const [active, setActive] = useState<BlogCategory | "All">("All");
  const shown = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Blog categories">
        {(["All", ...categories] as const).map((c) => {
          const count = c === "All" ? posts.length : posts.filter((p) => p.category === c).length;
          const on = active === c;
          return (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(c)}
              className={`border px-4 py-2 text-sm font-semibold transition-colors ${
                on ? "border-brand bg-brand text-white" : "border-line text-white/70 hover:border-white/40 hover:text-white"
              }`}
            >
              {c} <span className={on ? "text-white/70" : "text-muted"}>({count})</span>
            </button>
          );
        })}
      </div>

      {shown.length ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <Reveal key={`${active}-${p.slug}`} delay={(i % 3) * 90} className="h-full">
              <BlogCard post={p} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="mt-8 border border-line p-10 text-center text-muted">No articles in this category yet.</p>
      )}
    </>
  );
}
