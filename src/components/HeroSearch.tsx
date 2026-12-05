"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Bike, Car, Search } from "lucide-react";
import { BRANDS, BUDGETS } from "@/lib/data";

type Tab = "car" | "bike";

export default function HeroSearch() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("car");
  const [segment, setSegment] = useState<"used" | "premium">("used");
  const [brand, setBrand] = useState("");
  const [budget, setBudget] = useState("");
  const [query, setQuery] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const base = `/${segment}-${tab === "car" ? "cars" : "bikes"}`;
    const params = new URLSearchParams();
    if (brand) params.set("brand", brand);
    if (budget) params.set("price", budget);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    router.push(qs ? `${base}?${qs}` : base);
  };

  const fieldCls =
    "field-glow h-12 w-full rounded-none border border-line bg-black/60 px-4 text-sm text-white outline-none placeholder:text-white/40";

  return (
    <div className="w-full max-w-4xl border border-line bg-surface/80 backdrop-blur-md">
      <div className="flex border-b border-line">
        {(
          [
            { key: "car", label: "Cars", Icon: Car },
            { key: "bike", label: "Bikes", Icon: Bike },
          ] as const
        ).map(({ key, label, Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setTab(key);
              setBrand("");
            }}
            className={`group flex flex-1 items-center justify-center gap-2 py-3.5 font-display text-sm font-bold uppercase italic tracking-wider transition-all duration-300 sm:flex-none sm:px-8 ${
              tab === key ? "bg-brand text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
            }`}
            aria-pressed={tab === key}
          >
            <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" /> {label}
          </button>
        ))}
        <div className="ml-auto hidden items-center gap-1 pr-3 sm:flex">
          {(["used", "premium"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSegment(s)}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                segment === s ? "text-white" : "text-white/45 hover:text-white/80"
              }`}
            >
              <span className="relative pb-1">
                {s}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-brand transition-transform duration-300 ${
                    segment === s ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </span>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={onSubmit} className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
        <div className="group/search relative sm:col-span-2 lg:col-span-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40 transition-colors group-focus-within/search:text-brand" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tab === "car" ? "Search brand, model or variant…" : "Search bike brand or model…"}
            className={`${fieldCls} pl-11`}
            aria-label="Search"
          />
        </div>
        <select value={brand} onChange={(e) => setBrand(e.target.value)} className={fieldCls} aria-label="Brand">
          <option value="">All Brands</option>
          {BRANDS[tab].map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
        <select value={budget} onChange={(e) => setBudget(e.target.value)} className={fieldCls} aria-label="Budget">
          <option value="">Any Budget</option>
          {BUDGETS.map((b) => (
            <option key={b.value} value={b.value}>
              {b.label}
            </option>
          ))}
        </select>
        <select
          value={segment}
          onChange={(e) => setSegment(e.target.value as "used" | "premium")}
          className={`${fieldCls} sm:hidden`}
          aria-label="Segment"
        >
          <option value="used">Used</option>
          <option value="premium">Premium</option>
        </select>
        <button
          type="submit"
          className="btn-shine btn-glow group flex h-12 items-center justify-center gap-2 bg-brand px-8 font-display font-bold uppercase italic tracking-wider text-white hover:bg-brand-hover sm:col-span-2 lg:col-span-1"
        >
          <Search className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" /> Search
        </button>
      </form>
    </div>
  );
}
