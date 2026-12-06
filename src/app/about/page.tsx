import type { Metadata } from "next";
import Image from "@/components/ui/SafeImage";
import Link from "next/link";
import { ArrowUpRight, Bike, Car, Crown, Eye, HeartHandshake, KeyRound, MessageCircle, Search, ShieldCheck, Zap } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import SectionHeading from "@/components/SectionHeading";
import WhyChoose from "@/components/WhyChoose";
import CallToAction from "@/components/CallToAction";
import Reveal from "@/components/Reveal";
import { img } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us | Motoryn",
  description:
    "Motoryn is an automobile marketplace for used cars, used bikes and premium luxury vehicles, built on transparent information and customer-focused help.",
};

const OFFER = [
  { Icon: Car, title: "Used Cars", text: "Reliable pre-owned cars for every budget.", href: "/used-cars" },
  { Icon: Bike, title: "Used Bikes", text: "Commuters to cruisers, ready to ride.", href: "/used-bikes" },
  { Icon: Crown, title: "Premium Cars", text: "Luxury and performance, handpicked.", href: "/premium-cars" },
  { Icon: Zap, title: "Premium Bikes", text: "Superbikes and premium motorcycles.", href: "/premium-bikes" },
];

const VALUES = [
  { Icon: Eye, title: "Transparency", text: "Year, kilometres, ownership and registration shown upfront on every listing." },
  { Icon: ShieldCheck, title: "Quality", text: "Vehicles are reviewed before they are listed, so you browse with confidence." },
  { Icon: HeartHandshake, title: "Customer First", text: "Honest advice and real help, whether you are buying or selling." },
];

const PROCESS = [
  { Icon: Search, title: "Browse", text: "Filter by type, brand, budget and city to find your match." },
  { Icon: MessageCircle, title: "Enquire", text: "Send an enquiry, WhatsApp us or call. We respond quickly." },
  { Icon: Eye, title: "Inspect", text: "See the vehicle in person and take it for a test drive." },
  { Icon: KeyRound, title: "Drive Home", text: "We help with paperwork and transfer so you ride away easy." },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-18">
        {/* Intro */}
        <section className="mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-7xl content-center items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <Reveal from="left">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand">About Motoryn</p>
            <h1 className="font-display text-4xl font-black uppercase italic leading-[1.02] sm:text-5xl lg:text-6xl">
              Driven by <span className="text-brand">Passion.</span>
              <br />
              Built on <span className="text-brand">Trust.</span>
            </h1>
            <div className="speed-line mt-6" />
            <p className="mt-6 max-w-xl leading-relaxed text-white/75">
              Motoryn is an automobile marketplace where you can explore, enquire about and buy quality pre-owned cars
              and bikes, along with a handpicked collection of premium and luxury machines.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-white/75">
              We believe buying or selling a vehicle should feel simple and honest. That is why every listing shows the
              details that matter, and why our team is a call or a WhatsApp message away.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/vehicles"
                className="bg-brand px-7 py-3.5 font-display font-bold uppercase italic tracking-wider transition-colors hover:bg-brand-hover"
              >
                Browse Vehicles
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white px-7 py-3 font-display font-bold uppercase italic tracking-wider transition-colors hover:bg-white hover:text-black"
              >
                Contact Us
              </Link>
            </div>
          </Reveal>

          <Reveal from="right" className="relative">
            <div className="grid grid-cols-5 gap-3">
              <div className="relative col-span-3 aspect-[3/4] overflow-hidden border border-white/10">
                <Image
                  src={img("1555215695-3004980ad54e", 900)}
                  alt="Pre-owned BMW sedan on the road"
                  fill
                  priority
                  sizes="(min-width:1024px) 30vw, 60vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-2 flex flex-col gap-3">
                <div className="relative flex-1 overflow-hidden border border-white/10">
                  <Image
                    src={img("1615172282427-9a57ef2d142e", 600)}
                    alt="Red Ducati superbike"
                    fill
                    sizes="(min-width:1024px) 20vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center border-t-2 border-brand bg-black p-5">
                  <p className="font-display text-3xl font-black italic text-brand">4</p>
                  <p className="text-xs uppercase tracking-wider text-white/60">Collections, one place</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-3 -left-3 -z-10 h-24 w-24 border-b-2 border-l-2 border-brand" />
          </Reveal>
        </section>

        {/* What we offer */}
        <section className="border-y border-white/10">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <SectionHeading eyebrow="What we offer" title="Four Collections," accent="One Destination" />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {OFFER.map(({ Icon, title, text, href }, i) => (
                <Reveal key={title} delay={i * 90}>
                  <Link
                    href={href}
                    className="group flex h-full flex-col border border-white/10 bg-black p-6 transition-colors hover:border-brand"
                  >
                    <Icon className="h-7 w-7 text-brand" />
                    <h3 className="mt-5 font-display text-xl font-bold uppercase italic">{title}</h3>
                    <p className="mt-1 flex-1 text-sm text-white/60">{text}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand group-hover:text-white">
                      Explore <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionHeading center eyebrow="Our values" title="What We" accent="Stand For" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {VALUES.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 120} className="border-t-2 border-brand bg-black p-7 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center bg-brand">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold uppercase italic">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* How buying works */}
        <section className="border-y border-white/10">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <SectionHeading eyebrow="How it works" title="From Browse to" accent="Drive Home" />
            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map(({ Icon, title, text }, i) => (
                <Reveal as="li" key={title} delay={i * 120} className="relative">
                  {i < PROCESS.length - 1 && (
                    <span aria-hidden className="absolute left-14 right-0 top-6 hidden h-px bg-gradient-to-r from-brand to-transparent lg:block" />
                  )}
                  <div className="relative flex h-12 w-12 items-center justify-center border border-brand bg-black text-brand">
                    <Icon className="h-5 w-5" />
                    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center bg-brand text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold uppercase italic">{title}</h3>
                  <p className="mt-1 text-sm text-white/60">{text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Why Motoryn (header links to /about#why) */}
        <div id="why" className="scroll-mt-20">
          <WhyChoose />
        </div>

        <CallToAction />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
