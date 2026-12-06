import Link from "next/link";
import {
  siAudi,
  siBmw,
  siChevrolet,
  siDucati,
  siFiat,
  siFord,
  siKtm,
  siLamborghini,
  siMclaren,
  siPorsche,
  siTesla,
  siToyota,
  siVolkswagen,
  siYamahamotorcorporation,
  type SimpleIcon,
} from "simple-icons";

// Brands we have stock for; each logo opens the listing filtered to that brand.
// box = the logo's real outline inside the 24x24 icon, so wide wordmarks are not tiny
const LOGOS: { brand: string; box: string; icon: SimpleIcon }[] = [
  { brand: "BMW", box: "0 0 24 24", icon: siBmw },
  { brand: "Porsche", box: "2.65 0 18.71 24", icon: siPorsche },
  { brand: "Audi", box: "0 7.85 24 8.3", icon: siAudi },
  { brand: "Lamborghini", box: "1.71 0 20.57 24", icon: siLamborghini },
  { brand: "Ducati", box: "0.77 0 22.47 24", icon: siDucati },
  { brand: "McLaren", box: "0 10.22 24 3.57", icon: siMclaren },
  { brand: "Tesla", box: "0 0 24 24", icon: siTesla },
  { brand: "Toyota", box: "0 3.85 24 16.3", icon: siToyota },
  { brand: "KTM", box: "0 8.27 24 7.47", icon: siKtm },
  { brand: "Ford", box: "0 7.5 24 9", icon: siFord },
  { brand: "Volkswagen", box: "0 0 24 24", icon: siVolkswagen },
  { brand: "Yamaha", box: "0 0 24 24", icon: siYamahamotorcorporation },
  { brand: "Chevrolet", box: "0 8.09 24 7.82", icon: siChevrolet },
  { brand: "Fiat", box: "0.03 0 23.95 24", icon: siFiat },
];

function Logo({ brand, box, icon, hidden = false }: { brand: string; box: string; icon: SimpleIcon; hidden?: boolean }) {
  return (
    <Link
      href={`/vehicles?brand=${encodeURIComponent(brand)}`}
      title={`${brand} vehicles`}
      aria-label={hidden ? undefined : `${brand} vehicles`}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className="group flex shrink-0 flex-col items-center gap-2 px-3 sm:px-5"
    >
      <svg viewBox={box} className="h-9 w-20 fill-white/45 transition-colors duration-300 group-hover:fill-white sm:h-10 sm:w-24" aria-hidden>
        <path d={icon.path} />
      </svg>
      <span className="text-[10px] font-semibold uppercase tracking-wider text-white/40 transition-colors group-hover:text-brand">
        {brand}
      </span>
    </Link>
  );
}

export default function BrandStrip() {
  return (
    <div className="w-full">
      <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted">Popular brands</p>
      {/* Endless row: the list is rendered twice and slides left by half its width */}
      <div className="group/strip relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-brand-marquee group-hover/strip:[animation-play-state:paused] motion-reduce:animate-none">
          {LOGOS.map((l) => (
            <Logo key={l.brand} {...l} />
          ))}
          {LOGOS.map((l) => (
            <Logo key={`${l.brand}-2`} {...l} hidden />
          ))}
        </div>
      </div>
    </div>
  );
}
