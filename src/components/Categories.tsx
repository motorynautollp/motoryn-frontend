import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Crown } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { CATEGORIES } from "@/lib/data";

export default function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal from="up">
          <SectionHeading eyebrow="Browse by category" title="Choose Your" accent="Machine" />
        </Reveal>
        <Reveal from="right" delay={150}>
          <p className="max-w-sm text-muted">
            From everyday commuters to head-turning supercars, explore four collections built around how you drive.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((c, i) => (
          <Reveal key={c.title} from="up" delay={i * 120}>
            <Link
              href={c.href}
              className="card-lift corner-accent group relative flex aspect-[3/4] flex-col justify-end overflow-hidden border border-line bg-surface hover:border-white/25"
            >
              <Image
                src={c.image}
                alt={c.title}
                fill
                sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                className="object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-500 group-hover:opacity-80" />
              <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />

              {c.premium && (
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-black/70 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                  <Crown className="h-3.5 w-3.5 text-brand" /> Premium
                </span>
              )}
              <span className="absolute right-4 top-4 font-display text-sm font-bold italic text-white/80 transition-transform duration-500 group-hover:-translate-x-1">
                {c.count}
              </span>

              <div className="relative p-6 transition-transform duration-500 group-hover:-translate-y-2">
                <h3 className="font-display text-2xl font-extrabold uppercase italic">{c.title}</h3>
                <p className="mt-1 text-sm text-white/70">{c.tagline}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand transition-all duration-300 group-hover:gap-3 group-hover:text-white">
                  Explore Listings
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
