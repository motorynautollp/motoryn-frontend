"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpDown, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import FilterPanel from "./FilterPanel";
import VehicleCard from "@/components/VehicleCard";
import type { Vehicle } from "@/lib/data";
import {
  applyFilters,
  countActive,
  EMPTY_FILTERS,
  parseFilters,
  serializeFilters,
  SORT_OPTIONS,
  ccLabel,
  SEGMENT_LABEL,
  TYPE_LABEL,
  type Filters,
  type SortKey,
} from "@/lib/filters";

const PAGE_SIZE = 9;

const QUICK_TABS = [
  { label: "All", types: [], segments: [] },
  { label: "Used Cars", types: ["car"], segments: ["used"] },
  { label: "Used Bikes", types: ["bike"], segments: ["used"] },
  { label: "Premium Cars", types: ["car"], segments: ["premium"] },
  { label: "Premium Bikes", types: ["bike"], segments: ["premium"] },
];
const same = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));

export default function ListingBrowser({ items, noun }: { items: Vehicle[]; noun: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo(() => parseFilters(new URLSearchParams(searchParams.toString())), [searchParams]);
  const qs = serializeFilters(filters);
  const results = useMemo(() => applyFilters(items, filters), [items, filters]);
  const active = countActive(filters);

  // Latest filters, so the debounced search never writes back stale values
  const filtersRef = useRef(filters);
  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);

  const update = (patch: Partial<Filters>) => {
    const next = serializeFilters({ ...filtersRef.current, ...patch });
    router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
  };
  const clearAll = () => {
    setQuery("");
    lastPushed.current = "";
    update({ ...EMPTY_FILTERS, sort: filters.sort });
  };

  /* Search box: local state, debounced into the URL */
  const [query, setQuery] = useState(filters.q);
  const lastPushed = useRef(filters.q);
  useEffect(() => {
    if (filters.q !== lastPushed.current) {
      lastPushed.current = filters.q;
      setQuery(filters.q);
    }
  }, [filters.q]);
  useEffect(() => {
    if (query === lastPushed.current) return;
    const t = setTimeout(() => {
      lastPushed.current = query;
      update({ q: query });
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  /* "Load more" resets whenever the filters change */
  const [paging, setPaging] = useState({ key: qs, shown: PAGE_SIZE });
  const shown = paging.key === qs ? paging.shown : PAGE_SIZE;

  /* Mobile drawer */
  const [drawer, setDrawer] = useState(false);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const chips = buildChips(filters, update);

  /* Quick tabs: one click sets vehicle type + category and resets filters that may not apply */
  const mixedStock = new Set(items.map((v) => `${v.type}-${v.segment}`)).size > 1;
  const tabCount = (types: string[], segments: string[]) =>
    items.filter((v) => (!types.length || types.includes(v.type)) && (!segments.length || segments.includes(v.segment)))
      .length;
  const pickTab = (types: string[], segments: string[]) =>
    update({ types, segments, brands: [], models: [], ccRanges: [], fuels: [], transmissions: [] });

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto border border-line bg-surface px-5 [scrollbar-width:thin]">
            <div className="flex items-center justify-between border-b border-line py-4">
              <p className="flex items-center gap-2 font-display font-bold uppercase italic tracking-wider">
                <SlidersHorizontal className="h-4 w-4 text-brand" /> Filters
                {active > 0 && <span className="bg-brand px-1.5 text-xs not-italic">{active}</span>}
              </p>
              {active > 0 && (
                <button onClick={clearAll} className="text-xs font-semibold uppercase tracking-wider text-brand hover:text-white">
                  Clear all
                </button>
              )}
            </div>
            <FilterPanel items={items} filters={filters} update={update} />
          </div>
        </aside>

        <div className="min-w-0">
          {mixedStock && (
            <div className="-mx-4 mb-5 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0">
              <div role="tablist" aria-label="Vehicle category" className="flex min-w-max gap-2 sm:min-w-0">
                {QUICK_TABS.map((t) => {
                  const on = same(filters.types, t.types) && same(filters.segments, t.segments);
                  return (
                    <button
                      key={t.label}
                      role="tab"
                      aria-selected={on}
                      onClick={() => pickTab(t.types, t.segments)}
                      className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap border px-4 py-2.5 text-sm font-semibold uppercase tracking-wider transition-colors ${
                        on ? "border-brand bg-brand text-white" : "border-line bg-surface text-white/70 hover:border-white/40 hover:text-white"
                      }`}
                    >
                      {t.label}
                      <span className={`text-xs ${on ? "text-white/80" : "text-muted"}`}>{tabCount(t.types, t.segments)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Toolbar */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${noun} by brand, model, variant or city…`}
                aria-label={`Search ${noun}`}
                className="h-12 w-full border border-line bg-surface pl-11 pr-10 text-sm text-white outline-none placeholder:text-white/40 focus:border-brand"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setDrawer(true)}
                className="flex h-12 flex-1 items-center justify-center gap-2 border border-line bg-surface px-4 text-sm font-semibold lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4 text-brand" /> Filters
                {active > 0 && <span className="bg-brand px-1.5 text-xs">{active}</span>}
              </button>
              <label className="relative flex-1 sm:w-56 sm:flex-none">
                <span className="sr-only">Sort by</span>
                <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand" />
                <select
                  value={filters.sort}
                  onChange={(e) => update({ sort: e.target.value as SortKey })}
                  className="h-12 w-full border border-line bg-surface pl-10 pr-8 text-sm text-white outline-none focus:border-brand"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* Result count + active chips */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <p className="mr-2 text-sm text-muted">
              <span className="font-semibold text-white">{results.length}</span> {noun} found
            </p>
            {chips.map((c) => (
              <button
                key={c.label}
                onClick={c.remove}
                className="flex items-center gap-1.5 border border-brand/40 bg-brand/10 px-2.5 py-1 text-xs font-medium text-white hover:border-brand"
              >
                {c.label} <X className="h-3 w-3 text-brand" />
              </button>
            ))}
            {chips.length > 1 && (
              <button onClick={clearAll} className="px-1 text-xs font-semibold uppercase tracking-wider text-brand hover:text-white">
                Clear all
              </button>
            )}
          </div>

          {/* Results */}
          {results.length ? (
            <>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {results.slice(0, shown).map((v) => (
                  <VehicleCard key={v.id} v={v} detailed />
                ))}
              </div>
              {shown < results.length && (
                <div className="mt-10 flex flex-col items-center gap-3">
                  <p className="text-xs text-muted">
                    Showing {shown} of {results.length}
                  </p>
                  <button
                    onClick={() => setPaging({ key: qs, shown: shown + PAGE_SIZE })}
                    className="border-2 border-white px-8 py-3 font-display font-bold uppercase italic tracking-wider transition-colors hover:bg-white hover:text-black"
                  >
                    Load More
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="mt-6 flex flex-col items-center border border-dashed border-line px-6 py-20 text-center">
              <SearchX className="h-10 w-10 text-brand" />
              <h3 className="mt-4 font-display text-xl font-bold uppercase italic">No {noun} match your filters</h3>
              <p className="mt-2 max-w-sm text-sm text-muted">
                Try widening your price range or removing a filter. New vehicles are added every week.
              </p>
              <button
                onClick={clearAll}
                className="mt-6 bg-brand px-6 py-3 text-sm font-semibold transition-colors hover:bg-brand-hover"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div
        className={`fixed inset-0 z-[60] bg-black/70 transition-opacity lg:hidden ${
          drawer ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setDrawer(false)}
      />
      <div
        role="dialog"
        aria-label="Filters"
        className={`fixed inset-y-0 left-0 z-[60] flex w-[360px] max-w-[90vw] flex-col border-r border-line bg-surface transition-transform duration-300 lg:hidden ${
          drawer ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <p className="flex items-center gap-2 font-display font-bold uppercase italic tracking-wider">
            <SlidersHorizontal className="h-4 w-4 text-brand" /> Filters
          </p>
          <button onClick={() => setDrawer(false)} aria-label="Close filters" className="p-1.5 hover:bg-white/10">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5">
          <FilterPanel items={items} filters={filters} update={update} />
        </div>
        <div className="grid grid-cols-2 gap-3 border-t border-line p-4">
          <button onClick={clearAll} className="border border-line py-3 text-sm font-semibold hover:border-white/40">
            Clear all
          </button>
          <button
            onClick={() => setDrawer(false)}
            className="bg-brand py-3 text-sm font-semibold transition-colors hover:bg-brand-hover"
          >
            Show {results.length} {noun}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Active filter chips ---------- */

const money = (n: number) =>
  n >= 10000000 ? `₹${+(n / 10000000).toFixed(2)} Cr` : n >= 100000 ? `₹${+(n / 100000).toFixed(2)} L` : `₹${n.toLocaleString("en-IN")}`;

function buildChips(f: Filters, update: (p: Partial<Filters>) => void) {
  const chips: { label: string; remove: () => void }[] = [];
  const multi = (key: "brands" | "models" | "fuels" | "transmissions" | "owners" | "locations") =>
    f[key].forEach((v) => chips.push({ label: v, remove: () => update({ [key]: f[key].filter((x) => x !== v) }) }));

  f.types.forEach((t) =>
    chips.push({ label: TYPE_LABEL[t] ?? t, remove: () => update({ types: f.types.filter((x) => x !== t) }) }),
  );
  f.segments.forEach((t) =>
    chips.push({ label: SEGMENT_LABEL[t] ?? t, remove: () => update({ segments: f.segments.filter((x) => x !== t) }) }),
  );
  if (f.q.trim()) chips.push({ label: `“${f.q.trim()}”`, remove: () => update({ q: "" }) });
  multi("brands");
  multi("models");
  if (f.minPrice != null || f.maxPrice != null) {
    const label =
      f.minPrice != null && f.maxPrice != null
        ? `${money(f.minPrice)} to ${money(f.maxPrice)}`
        : f.minPrice != null
          ? `Above ${money(f.minPrice)}`
          : `Under ${money(f.maxPrice!)}`;
    chips.push({ label, remove: () => update({ minPrice: undefined, maxPrice: undefined }) });
  }
  if (f.minYear != null || f.maxYear != null) {
    const label =
      f.minYear != null && f.maxYear != null
        ? `${f.minYear} to ${f.maxYear}`
        : f.minYear != null
          ? `${f.minYear} & newer`
          : `${f.maxYear} & older`;
    chips.push({ label, remove: () => update({ minYear: undefined, maxYear: undefined }) });
  }
  if (f.maxKm != null)
    chips.push({ label: `Under ${f.maxKm.toLocaleString("en-IN")} km`, remove: () => update({ maxKm: undefined }) });
  f.ccRanges.forEach((c) =>
    chips.push({ label: ccLabel(c), remove: () => update({ ccRanges: f.ccRanges.filter((x) => x !== c) }) }),
  );
  multi("fuels");
  multi("transmissions");
  multi("owners");
  multi("locations");
  return chips;
}
