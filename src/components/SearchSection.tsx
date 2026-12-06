import HeroSearch from "./HeroSearch";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import BrandStrip from "./BrandStrip";

const STATS = [
  { value: "250+", label: "Vehicles Listed" },
  { value: "1,200+", label: "Happy Customers" },
  { value: "40+", label: "Premium Brands" },
];

export default function SearchSection() {
  return (
    <section id="search" className="relative isolate overflow-x-clip border-y border-line bg-surface/40">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal from="up">
          <SectionHeading
            center
          eyebrow="Quick search"
          title="Find Your Next"
          accent="Vehicle"
            subtitle="Pick cars or bikes, choose used or premium, and narrow it down by brand and budget."
          />
        </Reveal>

        <Reveal from="zoom" delay={150} className="mt-12 flex w-full justify-center">
          <HeroSearch />
        </Reveal>

        <Reveal from="up" delay={200} className="mt-14 w-full max-w-5xl">
          <BrandStrip />
        </Reveal>

        <dl className="mt-14 grid w-full max-w-3xl grid-cols-3 gap-6 border-t border-line pt-10 text-center">
          {STATS.map((s) => (
            <Reveal key={s.label} from="up" delay={250} className="group flex flex-col-reverse">
              <dt className="mt-1 text-xs uppercase tracking-wider text-muted transition-colors group-hover:text-white">
                {s.label}
              </dt>
              <dd className="font-display text-3xl font-extrabold italic transition-colors duration-300 group-hover:text-brand sm:text-4xl">
                <CountUp value={s.value} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
