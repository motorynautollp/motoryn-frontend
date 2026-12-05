import { BadgeCheck, Crown, FileSearch, Headphones, Layers, MessageCircle } from "lucide-react";
import SectionHeading from "./SectionHeading";

const REASONS = [
  { Icon: BadgeCheck, title: "Quality Listings", text: "Every vehicle is reviewed before it goes live, so you only browse machines worth your time." },
  { Icon: Layers, title: "Wide Range", text: "Hatchbacks to SUVs, commuters to cruisers. A broad inventory of cars and bikes in one place." },
  { Icon: Crown, title: "Premium Collections", text: "A curated line-up of luxury cars and superbikes, presented the way they deserve." },
  { Icon: FileSearch, title: "Transparent Information", text: "Clear details on year, kilometres, ownership and registration, with no surprises later." },
  { Icon: MessageCircle, title: "Easy Enquiry", text: "Enquire in seconds via form, WhatsApp or a direct call, whatever suits you." },
  { Icon: Headphones, title: "Customer-Focused Help", text: "Our team guides you from first look to final paperwork, before and after the sale." },
];

export default function WhyChoose() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <SectionHeading
        center
        eyebrow="Why Motoryn"
        title="Why Choose"
        accent="Motoryn?"
        subtitle="A dealership experience built on trust, choice and clarity, for every kind of driver and rider."
      />

      <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {REASONS.map(({ Icon, title, text }, i) => (
          <div key={title} className="group relative bg-black p-8 transition-colors hover:bg-surface">
            <span className="absolute right-6 top-6 font-display text-5xl font-black italic text-white/5 transition-colors group-hover:text-brand/15">
              0{i + 1}
            </span>
            <div className="flex h-12 w-12 items-center justify-center border border-brand/40 bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-6 font-display text-xl font-bold uppercase italic">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
