import type { Vehicle } from "./data";

/* Listing filters, stored in the URL so results are shareable and the
   homepage search / header menu links (?brand=, ?price=, ?budget=, ?q=) work. */

export type SortKey = "newest" | "price-asc" | "price-desc" | "km-asc" | "year-desc";

export interface Filters {
  q: string;
  types: string[]; // "car" | "bike"
  segments: string[]; // "used" | "premium"
  brands: string[];
  models: string[];
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  maxKm?: number;
  ccRanges: string[];
  fuels: string[];
  transmissions: string[];
  owners: string[];
  locations: string[];
  sort: SortKey;
}

export const EMPTY_FILTERS: Filters = {
  q: "",
  types: [],
  segments: [],
  brands: [],
  models: [],
  ccRanges: [],
  fuels: [],
  transmissions: [],
  owners: [],
  locations: [],
  sort: "newest",
};

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "km-asc", label: "Kilometres: Lowest" },
  { value: "year-desc", label: "Year: Newest" },
];

/* Engine capacity buckets for bikes */
export const CC_BUCKETS = [
  { key: "0-200", label: "Up to 200cc", min: 0, max: 200 },
  { key: "201-400", label: "201 to 400cc", min: 201, max: 400 },
  { key: "401-700", label: "401 to 700cc", min: 401, max: 700 },
  { key: "701-1000", label: "701 to 1000cc", min: 701, max: 1000 },
  { key: "1001-", label: "Above 1000cc", min: 1001, max: Infinity },
  { key: "electric", label: "Electric", min: NaN, max: NaN },
] as const;

export const ccBucket = (v: Vehicle) =>
  v.type !== "bike"
    ? undefined
    : v.engineCc
      ? CC_BUCKETS.find((b) => v.engineCc! >= b.min && v.engineCc! <= b.max)?.key : v.fuel === "Electric" ? "electric" : undefined;

export const ccLabel = (key: string) => CC_BUCKETS.find((b) => b.key === key)?.label ?? key;

const list = (v: string | null) => (v ? v.split(",").map((s) => s.trim()).filter(Boolean) : []);
const num = (v: string | undefined) => (v && !Number.isNaN(Number(v)) ? Number(v) : undefined);
const range = (v: string | null): [number | undefined, number | undefined] => {
  if (!v) return [undefined, undefined];
  const [a, b] = v.split("-");
  return [num(a), num(b)];
};

export function parseFilters(sp: URLSearchParams): Filters {
  const [minPrice, maxPrice] = range(sp.get("price") ?? sp.get("budget"));
  const [minYear, maxYear] = range(sp.get("year"));
  const sort = sp.get("sort") as SortKey | null;
  return {
    q: sp.get("q") ?? "",
    types: list(sp.get("type")).filter((t) => t === "car" || t === "bike"),
    segments: list(sp.get("segment")).filter((t) => t === "used" || t === "premium"),
    brands: list(sp.get("brand")),
    models: list(sp.get("model")),
    minPrice,
    maxPrice,
    minYear,
    maxYear,
    maxKm: num(sp.get("km") ?? undefined),
    ccRanges: list(sp.get("cc")),
    fuels: list(sp.get("fuel")),
    transmissions: list(sp.get("transmission")),
    owners: list(sp.get("owner")),
    locations: list(sp.get("location")),
    sort: sort && SORT_OPTIONS.some((o) => o.value === sort) ? sort : "newest",
  };
}

export function serializeFilters(f: Filters): string {
  const sp = new URLSearchParams();
  if (f.types.length) sp.set("type", f.types.join(","));
  if (f.segments.length) sp.set("segment", f.segments.join(","));
  if (f.q.trim()) sp.set("q", f.q.trim());
  if (f.brands.length) sp.set("brand", f.brands.join(","));
  if (f.models.length) sp.set("model", f.models.join(","));
  if (f.minPrice != null || f.maxPrice != null) sp.set("price", `${f.minPrice ?? ""}-${f.maxPrice ?? ""}`);
  if (f.minYear != null || f.maxYear != null) sp.set("year", `${f.minYear ?? ""}-${f.maxYear ?? ""}`);
  if (f.maxKm != null) sp.set("km", String(f.maxKm));
  if (f.ccRanges.length) sp.set("cc", f.ccRanges.join(","));
  if (f.fuels.length) sp.set("fuel", f.fuels.join(","));
  if (f.transmissions.length) sp.set("transmission", f.transmissions.join(","));
  if (f.owners.length) sp.set("owner", f.owners.join(","));
  if (f.locations.length) sp.set("location", f.locations.join(","));
  if (f.sort !== "newest") sp.set("sort", f.sort);
  return sp.toString();
}

/** Applies every filter except `skip`, so facet counts can ignore their own selection. */
export function applyFilters(items: Vehicle[], f: Filters, skip?: keyof Filters): Vehicle[] {
  const q = f.q.trim().toLowerCase();
  const out = items.filter((v) => {
    if (skip !== "q" && q) {
      const hay = `${v.brand} ${v.model} ${v.variant ?? ""} ${v.location} ${v.year}`.toLowerCase();
      if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    if (skip !== "types" && f.types.length && !f.types.includes(v.type)) return false;
    if (skip !== "segments" && f.segments.length && !f.segments.includes(v.segment)) return false;
    if (skip !== "brands" && f.brands.length && !f.brands.includes(v.brand)) return false;
    if (skip !== "models" && f.models.length && !f.models.includes(v.model)) return false;
    if (f.minPrice != null && v.price < f.minPrice) return false;
    if (f.maxPrice != null && v.price > f.maxPrice) return false;
    if (f.minYear != null && v.year < f.minYear) return false;
    if (f.maxYear != null && v.year > f.maxYear) return false;
    if (f.maxKm != null && v.km > f.maxKm) return false;
    if (skip !== "ccRanges" && f.ccRanges.length && !f.ccRanges.includes(ccBucket(v) ?? "")) return false;
    if (skip !== "fuels" && f.fuels.length && !(v.fuel && f.fuels.includes(v.fuel))) return false;
    if (skip !== "transmissions" && f.transmissions.length && !(v.transmission && f.transmissions.includes(v.transmission)))
      return false;
    if (skip !== "owners" && f.owners.length && !f.owners.includes(v.ownership)) return false;
    if (skip !== "locations" && f.locations.length && !f.locations.includes(v.location)) return false;
    return true;
  });

  const sorters: Record<SortKey, (a: Vehicle, b: Vehicle) => number> = {
    newest: (a, b) => (b.listedAt ?? "").localeCompare(a.listedAt ?? ""),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    "km-asc": (a, b) => a.km - b.km,
    "year-desc": (a, b) => b.year - a.year,
  };
  return out.sort(sorters[f.sort]);
}

/** Distinct values with counts, sorted alphabetically. */
export function facet(items: Vehicle[], key: (v: Vehicle) => string | undefined) {
  const m = new Map<string, number>();
  items.forEach((v) => {
    const k = key(v);
    if (k) m.set(k, (m.get(k) ?? 0) + 1);
  });
  return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([value, count]) => ({ value, count }));
}

export const countActive = (f: Filters) =>
  f.types.length +
  f.segments.length +
  f.brands.length +
  f.models.length +
  f.ccRanges.length +
  f.fuels.length +
  f.transmissions.length +
  f.owners.length +
  f.locations.length +
  (f.minPrice != null || f.maxPrice != null ? 1 : 0) +
  (f.minYear != null || f.maxYear != null ? 1 : 0) +
  (f.maxKm != null ? 1 : 0) +
  (f.q.trim() ? 1 : 0);

export const TYPE_LABEL: Record<string, string> = { car: "Cars", bike: "Bikes" };
export const SEGMENT_LABEL: Record<string, string> = { used: "Used", premium: "Premium" };
