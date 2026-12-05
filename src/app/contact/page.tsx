import type { Metadata } from "next";
import { ChevronDown, Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { CONTACT, mapsEmbedUrl, mapsUrl } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us | Motoryn",
  description:
    "Get in touch with Motoryn by phone, WhatsApp or email, or visit our showroom. We help you buy and sell used and premium cars and bikes.",
};

const CHANNELS = [
  { Icon: Phone, title: "Call us", value: CONTACT.phone, href: CONTACT.phoneHref, cta: "Call now" },
  { Icon: MessageCircle, title: "WhatsApp", value: "Chat with our team", href: CONTACT.whatsapp, cta: "Open chat", external: true },
  { Icon: Mail, title: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, cta: "Send email" },
  { Icon: MapPin, title: "Showroom", value: CONTACT.address, href: mapsUrl(), cta: "Get directions", external: true },
];

const FAQS = [
  {
    q: "Can I see a vehicle in person before buying?",
    a: "Yes. Send an enquiry or call us and we will arrange a time for you to inspect the vehicle and take a test drive.",
  },
  {
    q: "How do I sell my car or bike through Motoryn?",
    a: "Fill in the Sell Your Vehicle form with your vehicle details and photos. Our team reviews it and calls you back.",
  },
  {
    q: "Do you help with paperwork and RC transfer?",
    a: "Yes. Our team guides you through the documents and the ownership transfer for every vehicle we sell.",
  },
  {
    q: "Is the price on a listing negotiable?",
    a: "Talk to our team about the vehicle you like. We will share everything we know and help you reach a fair deal.",
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-18">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          {/* Heading */}
          <Reveal className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand">Contact Motoryn</p>
            <h1 className="font-display text-4xl font-black uppercase italic leading-none sm:text-5xl">
              Let&apos;s <span className="text-brand">Talk</span>
            </h1>
            <div className="speed-line mt-5" />
            <p className="mt-5 text-white/70">
              Questions about a vehicle, selling your own, or anything else? Reach us the way that suits you.
            </p>
          </Reveal>

          {/* Quick channels */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
            {CHANNELS.map(({ Icon, title, value, href, cta, external }, i) => (
              <Reveal key={title} delay={i * 90}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full flex-col border border-white/10 bg-black p-4 transition-colors hover:border-brand sm:p-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center bg-brand/15 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-white/50 sm:mt-5">{title}</p>
                  <p className="mt-1 flex-1 break-words text-sm font-semibold sm:text-base">{value}</p>
                  <span className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-brand group-hover:text-white sm:mt-4 sm:text-xs">
                    {cta} →
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Form + visit info */}
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <Reveal from="left" className="h-full">
              <ContactForm />
            </Reveal>

            <Reveal from="right" className="grid h-full gap-6 md:grid-cols-2 lg:flex lg:flex-col">
              <div className="border border-white/10 bg-black p-6">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold uppercase italic">
                  <Clock className="h-5 w-5 text-brand" /> Showroom hours
                </h2>
                <dl className="mt-4 divide-y divide-white/10 text-sm">
                  {CONTACT.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4 py-3">
                      <dt className="text-white/60">{h.days}</dt>
                      <dd className="font-medium">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="group relative flex min-h-64 flex-1 flex-col overflow-hidden border border-white/10 bg-black p-6 transition-colors hover:border-brand">
                {/* Live Google Map as the card background, darkened to match the theme */}
                <iframe
                  title={`Map of ${CONTACT.address}`}
                  src={mapsEmbedUrl()}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  tabIndex={-1}
                  aria-hidden
                  className="pointer-events-none absolute inset-0 h-full w-full border-0 opacity-70 [filter:invert(92%)_hue-rotate(180deg)_grayscale(35%)_contrast(90%)]"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/30 to-black/85" />

                <div className="relative flex flex-1 flex-col">
                  <MapPin className="h-8 w-8 text-brand drop-shadow" />
                  <h2 className="mt-4 font-display text-lg font-bold uppercase italic">Visit the showroom</h2>
                  <p className="mt-1 text-sm text-white/80">{CONTACT.address}</p>
                  <a
                    href={mapsUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex w-fit items-center gap-2 bg-brand px-4 py-2.5 text-sm font-semibold shadow-lg shadow-black/60 transition-colors hover:bg-brand-hover"
                  >
                    <Navigation className="h-4 w-4" /> Open in Google Maps
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* FAQ */}
          <section className="mt-16">
            <h2 className="font-display text-2xl font-extrabold uppercase italic sm:text-3xl">
              Common <span className="text-brand">Questions</span>
            </h2>
            <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {FAQS.map((f) => (
                <details key={f.q} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pb-5 pr-10 text-sm leading-relaxed text-white/65">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
