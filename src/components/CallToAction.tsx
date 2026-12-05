import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "@/lib/data";
import Reveal from "./Reveal";

export default function CallToAction() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal
        from="grow"
        className="relative overflow-hidden border border-line bg-surface px-6 py-14 text-center sm:px-12 lg:py-20"
      >
        {/* slanted red streaks echoing the logo, drifting slowly (animate-streak keeps the -30deg skew) */}
        <div className="animate-streak pointer-events-none absolute -left-20 top-0 h-full w-40 bg-brand/80" />
        <div
          className="animate-streak pointer-events-none absolute -left-2 top-0 h-full w-6 bg-brand/40"
          style={{ "--d": "600ms" } as React.CSSProperties}
        />
        <div
          className="animate-streak pointer-events-none absolute -right-20 top-0 h-full w-40 bg-white/5 [animation-direction:reverse]"
          style={{ "--d": "1200ms" } as React.CSSProperties}
        />

        <Reveal from="up" delay={200} className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-black uppercase italic leading-tight sm:text-5xl">
            Your Next Machine <span className="text-gradient-brand pr-1">Is Waiting</span>
          </h2>
          <p className="mt-5 text-white/70">
            Browse our latest inventory, send an enquiry, or talk to our team directly. We&apos;re here to help you find
            the right drive or ride.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/vehicles"
              className="btn-shine group inline-flex w-full items-center justify-center gap-2 bg-brand px-7 py-4 font-display font-bold uppercase italic tracking-wider text-white transition-colors hover:bg-brand-hover sm:w-auto"
            >
              Browse Vehicles <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine group inline-flex w-full items-center justify-center gap-2 border-2 border-white px-7 py-3.5 font-display font-bold uppercase italic tracking-wider transition-colors hover:bg-white hover:text-black sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" />{" "}
              Enquire Now
            </a>
            <a
              href={CONTACT.phoneHref}
              className="btn-shine group inline-flex w-full items-center justify-center gap-2 border-2 border-line px-7 py-3.5 font-display font-bold uppercase italic tracking-wider text-white/80 transition-colors hover:border-white hover:text-white sm:w-auto"
            >
              <Phone className="icon-ring h-4 w-4" /> Contact Our Team
            </a>
          </div>
        </Reveal>
      </Reveal>
    </section>
  );
}
