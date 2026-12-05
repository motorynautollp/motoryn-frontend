import { BadgeCheck, Crown, FileSearch, Headphones, Layers, MessageCircle } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const REASONS = [
  {
    Icon: BadgeCheck,
    title: "Quality Listings",
    text: "Every vehicle is reviewed before it goes live, so you only browse machines worth your time.",
  },
  {
    Icon: Layers,
    title: "Wide Range",
    text: "Hatchbacks to SUVs, commuters to cruisers. A broad inventory of cars and bikes in one place.",
  },
  {
    Icon: Crown,
    title: "Premium Collections",
    text: "A curated line-up of luxury cars and superbikes, presented the way they deserve.",
  },
  {
    Icon: FileSearch,
    title: "Transparent Information",
    text: "Clear details on year, kilometres, ownership and registration, with no surprises later.",
  },
  {
    Icon: MessageCircle,
    title: "Easy Enquiry",
    text: "Enquire in seconds via form, WhatsApp or a direct call, whatever suits you.",
  },
  {
    Icon: Headphones,
    title: "Customer-Focused Help",
    text: "Our team guides you from first look to final paperwork, before and after the sale.",
  },
];

export default function WhyChoose() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal from="up">
        <SectionHeading
          center
          eyebrow="Why Motoryn"
          title="Why Choose"
          accent="Motoryn?"
          subtitle="A dealership experience built on trust, choice and clarity, for every kind of driver and rider."
        />
      </Reveal>

      {/* joined grid, no gaps: outer top/left border + each card's right/bottom border form the divider lines */}
      <div className="mt-14 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
        {REASONS.map(({ Icon, title, text }, i) => (
          // cards are always visible; each row grows to full size together as it is reached
          <Reveal key={title} from="grow" className="grid">
            <div className="group relative overflow-hidden border-b border-r border-line p-8">
              {/* red line that sweeps across the top on hover */}
              <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
              <span className="absolute right-6 top-6 font-display text-5xl font-black italic text-white/5 transition-all duration-500 group-hover:-translate-y-1 group-hover:text-brand/15">
                0{i + 1}
              </span>
              <div className="flex h-12 w-12 items-center justify-center border border-brand/40 bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                <Icon className="h-6 w-6 transition-transform duration-500 group-hover:rotate-[360deg] group-hover:scale-110" />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold uppercase italic transition-transform duration-500 group-hover:translate-x-1">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/70">
                {text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
