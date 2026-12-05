import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { img } from "@/lib/data";

/** Stagger helper: sets the --d delay used by the animate-* classes. */
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden pb-16 pt-28">
      {/* Background imagery: premium car + bike */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src={img("1503376780353-7e6692767b70", 2000)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-ken-burns object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
        {/* red diagonal glow, slowly breathing */}
        <div className="animate-glow-pulse absolute -right-40 top-1/4 h-[480px] w-[480px] bg-brand/20 blur-[140px]" />
        {/* speed streaks */}
        <div className="animate-streak absolute -right-16 bottom-28 hidden h-1 w-72 bg-brand/70 lg:block" />
        <div className="animate-streak absolute -right-6 bottom-36 hidden h-px w-96 bg-white/30 lg:block" style={d(1200)} />
        <div className="animate-streak absolute right-24 bottom-20 hidden h-px w-40 bg-brand/50 lg:block" style={d(2400)} />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p
            className="animate-slide-right mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70"
            style={d(100)}
          >
            <span className="animate-line-grow h-px w-10 bg-brand" style={d(300)} /> Cars · Bikes · Premium Collection
          </p>
          <h1 className="font-display text-4xl font-black uppercase italic leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="animate-fade-up block" style={d(200)}>
              Find Your Perfect <span className="text-gradient-brand pr-2">Drive.</span>
            </span>
            <span className="animate-fade-up block" style={d(350)}>
              Discover Your Perfect <span className="text-gradient-brand pr-2">Ride.</span>
            </span>
          </h1>
          <p
            className="animate-fade-up mt-6 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-justify sm:text-base sm:[text-align-last:left]"
            style={d(500)}
          >
            Motoryn is your destination for quality pre-owned cars and bikes, plus a handpicked collection of premium
            and luxury machines, with transparent details and a team that helps you every step of the way.
          </p>

          <div className="animate-fade-up mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap" style={d(650)}>
            <Link
              href="/used-cars"
              className="skew-btn btn-shine btn-glow group flex w-full justify-center bg-brand px-8 py-4 font-display font-bold uppercase italic tracking-wider text-white hover:bg-brand-hover sm:inline-flex sm:w-auto"
            >
              <span className="flex items-center gap-2">
                Explore Cars <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            <Link
              href="/used-bikes"
              className="skew-btn btn-shine group flex w-full justify-center border-2 border-white px-8 py-4 font-display font-bold uppercase italic tracking-wider text-white transition-colors hover:bg-white hover:text-black sm:inline-flex sm:w-auto"
            >
              <span className="flex items-center gap-2">
                Explore Bikes <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
