import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroSearch from "./HeroSearch";
import { img } from "@/lib/data";

const STATS = [
  { value: "250+", label: "Vehicles Listed" },
  { value: "1,200+", label: "Happy Customers" },
  { value: "40+", label: "Premium Brands" },
];

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden pb-16 pt-28">
      {/* Background imagery: premium car + bike */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={img("1503376780353-7e6692767b70", 2000)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
        {/* red diagonal glow */}
        <div className="absolute -right-40 top-1/4 h-[480px] w-[480px] rotate-12 bg-brand/20 blur-[140px]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            <span className="h-px w-10 bg-brand" /> Cars · Bikes · Premium Collection
          </p>
          <h1 className="font-display text-4xl font-black uppercase italic leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Find Your Perfect <span className="text-brand">Drive.</span>
            <br />
            Discover Your Perfect <span className="text-brand">Ride.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            Motoryn is your destination for quality pre-owned cars and bikes, plus a handpicked collection of premium
            and luxury machines — with transparent details and a team that helps you every step of the way.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/used-cars"
              className="skew-btn group inline-flex bg-brand px-8 py-4 font-display font-bold uppercase italic tracking-wider text-white transition-colors hover:bg-brand-hover"
            >
              <span className="flex items-center gap-2">
                Explore Cars <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            <Link
              href="/used-bikes"
              className="skew-btn group inline-flex border-2 border-white px-8 py-4 font-display font-bold uppercase italic tracking-wider text-white transition-colors hover:bg-white hover:text-black"
            >
              <span className="flex items-center gap-2">
                Explore Bikes <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-12">
          <HeroSearch />
        </div>

        <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-8">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs uppercase tracking-wider text-muted">{s.label}</dt>
              <dd className="font-display text-2xl font-extrabold italic sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
