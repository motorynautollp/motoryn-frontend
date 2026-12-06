"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import VehicleCard from "./VehicleCard";
import Reveal from "./Reveal";
import { FEATURED } from "@/lib/data";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "car", label: "Cars" },
  { key: "bike", label: "Bikes" },
  { key: "premium", label: "Premium" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

export default function FeaturedVehicles() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const list = FEATURED.filter((v) =>
    filter === "all" ? true : filter === "premium" ? v.segment === "premium" : v.type === filter,
  );

  return (
    <section className="border-y border-line bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal from="up">
            <SectionHeading eyebrow="Fresh arrivals" title="Featured" accent="Vehicles" />
          </Reveal>
          <Reveal from="right" delay={150}>
            <div className="grid grid-cols-4 gap-2 sm:flex sm:flex-wrap" role="tablist">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  role="tab"
                  aria-selected={filter === f.key}
                  onClick={() => setFilter(f.key)}
                  className={`btn-shine border px-2 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 sm:px-5 sm:text-sm ${
                    filter === f.key
                      ? "border-brand bg-brand text-white"
                      : "border-line text-white/70 hover:-translate-y-0.5 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Keyed by filter so cards animate in again on every tab change.
              Wrappers are `grid` so the card fills the cell exactly as before. */}
          {list.map((v) => (
            <Reveal key={`${filter}-${v.id}`} from="up" className="grid">
              <div className="card-lift grid">
                <VehicleCard v={v} eager />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal from="up" className="mt-12 flex justify-center">
          <Link
            href="/used-cars"
            className="btn-shine group inline-flex items-center gap-2 border-2 border-white px-8 py-3.5 font-display font-bold uppercase italic tracking-wider transition-colors hover:bg-white hover:text-black"
          >
            View All Vehicles <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
