import HeroSearch from "./HeroSearch";
import SectionHeading from "./SectionHeading";

const STATS = [
  { value: "250+", label: "Vehicles Listed" },
  { value: "1,200+", label: "Happy Customers" },
  { value: "40+", label: "Premium Brands" },
];

export default function SearchSection() {
  return (
    <section id="search" className="relative border-y border-line bg-surface/40">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          center
          eyebrow="Quick search"
          title="Find Your Next"
          accent="Vehicle"
          subtitle="Pick cars or bikes, choose used or premium, and narrow it down by brand and budget."
        />

        <div className="mt-12 flex w-full justify-center">
          <HeroSearch />
        </div>

        <dl className="mt-14 grid w-full max-w-3xl grid-cols-3 gap-6 border-t border-line pt-10 text-center">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs uppercase tracking-wider text-muted">{s.label}</dt>
              <dd className="font-display text-3xl font-extrabold italic sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
