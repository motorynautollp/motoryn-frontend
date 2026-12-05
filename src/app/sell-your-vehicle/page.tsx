import type { Metadata } from "next";
import { Suspense } from "react";
import { BadgeCheck, Banknote, ClipboardList, FileCheck2, PhoneCall, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import SellForm from "@/components/sell/SellForm";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sell Your Car or Bike | Motoryn",
  description:
    "Sell your used car or bike with Motoryn. Share your vehicle details and photos, get a call from our team and sell with fair pricing and easy paperwork.",
};

const STEPS = [
  { Icon: ClipboardList, title: "Share details", text: "Fill in the form and add a few photos." },
  { Icon: PhoneCall, title: "Get a call", text: "Our team reviews it and calls you back." },
  { Icon: Banknote, title: "Get paid", text: "Agree on a fair price and we handle the rest." },
];

const PERKS = [
  { Icon: BadgeCheck, text: "Fair, transparent pricing" },
  { Icon: FileCheck2, text: "Paperwork and RC transfer handled" },
  { Icon: Banknote, text: "Quick, secure payment" },
];

export default function SellYourVehiclePage() {
  return (
    <>
      <Header />
      <main className="pt-18">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-14 lg:px-8 lg:py-16">
          {/* Intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand">Sell with Motoryn</p>
            <h1 className="font-display text-4xl font-black uppercase italic leading-none sm:text-5xl">
              Sell Your <span className="text-brand">Vehicle</span>
            </h1>
            <div className="speed-line mt-5" />
            <p className="mt-5 max-w-md text-white/70">
              Selling a car or bike? Tell us about it and our team will get back to you with an offer.
            </p>

            <ol className="mt-8 space-y-5">
              {STEPS.map(({ Icon, title, text }, i) => (
                <li key={title} className="flex gap-4">
                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center bg-brand">
                    <Icon className="h-5 w-5" />
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center bg-white text-[10px] font-bold text-black">
                      {i + 1}
                    </span>
                  </div>
                  <div>
                    <p className="font-display font-bold uppercase italic">{title}</p>
                    <p className="text-sm text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <ul className="mt-8 space-y-2.5 border-t border-line pt-6">
              {PERKS.map(({ Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-sm text-white/80">
                  <Icon className="h-4 w-4 text-brand" /> {text}
                </li>
              ))}
            </ul>

            <a
              href={CONTACT.phoneHref}
              className="mt-8 inline-flex items-center gap-3 border border-line px-5 py-3 text-sm transition-colors hover:border-brand"
            >
              <Phone className="h-4 w-4 text-brand" />
              <span>
                Prefer to talk? <span className="font-semibold">{CONTACT.phone}</span>
              </span>
            </a>
          </div>

          {/* Form */}
          <Suspense fallback={<div className="h-[80vh] border border-white/10 bg-black" />}>
            <SellForm />
          </Suspense>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
