import Image from "@/components/ui/SafeImage";
import Link from "next/link";
import { ArrowRight, Banknote, ClipboardList, PhoneCall } from "lucide-react";
import { img } from "@/lib/data";
import Reveal from "./Reveal";
import SellNetwork from "./SellNetwork";

const STEPS = [
  { Icon: ClipboardList, title: "Share Details", text: "Tell us about your car or bike and upload a few photos." },
  { Icon: PhoneCall, title: "Get a Call", text: "Our team reviews it and gets in touch quickly." },
  { Icon: Banknote, title: "Sell with Confidence", text: "Fair pricing, verified buyers and hassle-free paperwork." },
];

export default function SellSection() {
  return (
    <section className="relative isolate overflow-hidden border-y border-line">
      <div className="absolute inset-0 -z-10">
        <Image
          src={img("1580273916550-e323be2ae537", 1800)}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black via-black/90 to-black/40" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
        <Reveal from="left" className="order-last flex items-center px-12 sm:px-16 lg:order-none lg:px-0">
          <SellNetwork />
        </Reveal>
        <Reveal from="right">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand">Sell your vehicle</p>
          <h2 className="font-display text-3xl font-extrabold uppercase italic leading-tight sm:text-4xl lg:text-5xl">
            Ready to Sell Your <span className="text-gradient-brand pr-1">Car or Bike?</span>
          </h2>
          <div className="speed-line mt-5" />
          <p className="mt-5 max-w-lg text-white/70">
            List your vehicle with Motoryn and reach serious buyers. Share a few details and our team will take it from
            there.
          </p>

          <ol className="mt-10 space-y-6">
            {STEPS.map(({ Icon, title, text }, i) => (
              <Reveal
                as="li"
                key={title}
                from="right"
                delay={250 + i * 150}
                className="group flex cursor-default gap-5"
              >
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center bg-brand text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3">
                  <Icon className="h-5 w-5 transition-transform duration-500 group-hover:scale-110" />
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center bg-white text-[10px] font-bold text-black">
                    {i + 1}
                  </span>
                </div>
                <div className="transition-transform duration-300 group-hover:translate-x-1">
                  <h3 className="font-display text-lg font-bold uppercase italic transition-colors group-hover:text-brand">
                    {title}
                  </h3>
                  <p className="text-sm text-muted transition-colors group-hover:text-white/70">{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Link
            href="/sell-your-vehicle"
            className="skew-btn btn-shine group mt-10 inline-flex bg-brand px-8 py-4 font-display font-bold uppercase italic tracking-wider text-white transition-colors hover:bg-brand-hover"
          >
            <span className="flex items-center gap-2">
              List Your Vehicle <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
