"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import type { Vehicle } from "@/lib/data";
import { applyFilters, CC_BUCKETS, ccBucket, facet, type Filters } from "@/lib/filters";

/* Simple, preset-based filters. Vehicle type and category live in the tabs above the results. */

type Range = { label: string; min?: number; max?: number };

const BUDGETS: Record<"car" | "bike" | "all", Range[]> = {
  all: [
    { label: "Under ₹5 Lakh", max: 500000 },
    { label: "₹5 to 20 Lakh", min: 500000, max: 2000000 },
    { label: "₹20 to 50 Lakh", min: 2000000, max: 5000000 },
    { label: "₹50 Lakh to 1 Cr", min: 5000000, max: 10000000 },
    { label: "Above ₹1 Cr", min: 10000000 },
  ],
  car: [
    { label: "Under ₹10 Lakh", max: 1000000 },
    { label: "₹10 to 30 Lakh", min: 1000000, max: 3000000 },
    { label: "₹30 to 50 Lakh", min: 3000000, max: 5000000 },
    { label: "₹50 Lakh to 1 Cr", min: 5000000, max: 10000000 },
    { label: "Above ₹1 Cr", min: 10000000 },
  ],
  bike: [
    { label: "Under ₹1 Lakh", max: 100000 },
    { label: "₹1 to 5 Lakh", min: 100000, max: 500000 },
    { label: "₹5 to 10 Lakh", min: 500000, max: 1000000 },
    { label: "Above ₹10 Lakh", min: 1000000 },
  ],
};

const YEARS: Range[] = [
  { label: "2022 & newer", min: 2022 },
  { label: "2020 & newer", min: 2020 },
  { label: "2018 & newer", min: 2018 },
];

const KMS: Range[] = [
  { label: "Under 10,000 km", max: 10000 },
  { label: "Under 25,000 km", max: 25000 },
  { label: "Under 50,000 km", max: 50000 },
];

type ListKey = "brands" | "ccRanges";

export default function FilterPanel({
  items,
  filters,
  update,
}: {
  items: Vehicle[];
  filters: Filters;
  update: (patch: Partial<Filters>) => void;
}) {
  const only = filters.types.length === 1 ? (filters.types[0] as "car" | "bike") : null; // decides budget presets + Engine

  const toggle = (key: ListKey, value: string) => {
    const cur = filters[key];
    const next = cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value];
    const patch: Partial<Filters> = { [key]: next };
    update(patch);
  };

  // Options that currently have results, plus anything already selected
  const options = (skip: keyof Filters, key: (v: Vehicle) => string | undefined, selected: string[]) => {
    const vals = facet(applyFilters(items, filters, skip), key).map((o) => o.value);
    return [...vals, ...selected.filter((s) => !vals.includes(s))];
  };

  const brands = options("brands", (v) => v.brand, filters.brands);
  const ccAvailable = options("ccRanges", ccBucket, filters.ccRanges);
  const cities = facet(items, (v) => v.location).map((o) => o.value);

  return (
    <div className="divide-y divide-line">
      <Group title="Brand">
        <CheckList options={brands} selected={filters.brands} onToggle={(v) => toggle("brands", v)} />
      </Group>

      <Group title="Budget">
        <RadioList
          options={BUDGETS[only ?? "all"]}
          isActive={(r) => filters.minPrice === r.min && filters.maxPrice === r.max}
          anyActive={filters.minPrice == null && filters.maxPrice == null}
          onPick={(r) => update({ minPrice: r?.min, maxPrice: r?.max })}
        />
      </Group>

      <Group title="Year">
        <RadioList
          options={YEARS}
          isActive={(r) => filters.minYear === r.min && filters.maxYear == null}
          anyActive={filters.minYear == null && filters.maxYear == null}
          onPick={(r) => update({ minYear: r?.min, maxYear: undefined })}
        />
      </Group>

      <Group title="Kilometres">
        <RadioList
          options={KMS}
          isActive={(r) => filters.maxKm === r.max}
          anyActive={filters.maxKm == null}
          onPick={(r) => update({ maxKm: r?.max })}
        />
      </Group>

      {only === "bike" && (
        <Group title="Engine">
          <Pills
            options={CC_BUCKETS.map((b) => b.key as string).filter((k) => ccAvailable.includes(k))}
            labelOf={(k) => CC_BUCKETS.find((b) => b.key === k)?.label ?? k}
            selected={filters.ccRanges}
            onToggle={(v) => toggle("ccRanges", v)}
          />
        </Group>
      )}

      <Group title="City">
        <select
          value={filters.locations.length === 1 ? filters.locations[0] : ""}
          onChange={(e) => update({ locations: e.target.value ? [e.target.value] : [] })}
          aria-label="City"
          className="h-10 w-full border border-line bg-black px-3 text-sm text-white outline-none focus:border-brand"
        >
          <option value="">All cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Group>
    </div>
  );
}

/* ---------- Building blocks ---------- */

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="py-4">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between font-display text-sm font-bold uppercase italic tracking-wider"
      >
        {title}
        <ChevronDown className={`h-4 w-4 text-muted transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

function CheckList({
  options,
  selected,
  onToggle,
}: {
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  const [showAll, setShowAll] = useState(false);
  const LIMIT = 5;
  const visible = showAll ? options : options.slice(0, LIMIT);
  return (
    <div>
      <ul className="space-y-0.5">
        {visible.map((o) => {
          const checked = selected.includes(o);
          return (
            <li key={o}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => onToggle(o)}
                className="group flex w-full items-center gap-3 py-1.5 text-left text-sm text-white/80 hover:text-white"
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
                    checked ? "border-brand bg-brand" : "border-white/30 group-hover:border-white/60"
                  }`}
                >
                  {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                </span>
                {o}
              </button>
            </li>
          );
        })}
      </ul>
      {options.length > LIMIT && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="mt-2 text-xs font-semibold text-brand hover:text-white"
        >
          {showAll ? "Show less" : "Show more"}
        </button>
      )}
    </div>
  );
}

function RadioList({
  options,
  isActive,
  anyActive,
  onPick,
}: {
  options: Range[];
  isActive: (r: Range) => boolean;
  anyActive: boolean;
  onPick: (r: Range | null) => void;
}) {
  const rows = [
    { label: "Any", active: anyActive, pick: () => onPick(null) },
    ...options.map((r) => ({ label: r.label, active: isActive(r), pick: () => onPick(r) })),
  ];
  return (
    <div className="space-y-0.5">
      {rows.map((r) => (
        <button
          key={r.label}
          type="button"
          role="radio"
          aria-checked={r.active}
          onClick={r.pick}
          className="flex w-full items-center gap-3 py-1.5 text-left text-sm text-white/80 hover:text-white"
        >
          <span
            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
              r.active ? "border-brand" : "border-white/30"
            }`}
          >
            {r.active && <span className="h-2 w-2 rounded-full bg-brand" />}
          </span>
          {r.label}
        </button>
      ))}
    </div>
  );
}

function Pills({
  options,
  selected,
  onToggle,
  labelOf = (v) => v,
}: {
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
  labelOf?: (v: string) => string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = selected.includes(o);
        return (
          <button
            key={o}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(o)}
            className={`border px-3 py-1.5 text-xs font-semibold transition-colors ${
              active ? "border-brand bg-brand text-white" : "border-line text-white/75 hover:border-white/40 hover:text-white"
            }`}
          >
            {labelOf(o)}
          </button>
        );
      })}
    </div>
  );
}
