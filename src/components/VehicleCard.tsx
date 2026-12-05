import Image from "next/image";
import Link from "next/link";
import { Calendar, Cog, Fuel, Gauge, MapPin, User, Zap } from "lucide-react";
import { formatKm, formatPrice, type Vehicle } from "@/lib/data";

export default function VehicleCard({ v }: { v: Vehicle }) {
  const href = `/${v.segment}-${v.type === "car" ? "cars" : "bikes"}/${v.slug}`;
  const specs =
    v.type === "car"
      ? [
          { Icon: Calendar, label: String(v.year) },
          { Icon: Gauge, label: formatKm(v.km) },
          { Icon: Fuel, label: v.fuel },
          { Icon: Cog, label: v.transmission },
        ]
      : [
          { Icon: Calendar, label: String(v.year) },
          { Icon: Gauge, label: formatKm(v.km) },
          { Icon: Zap, label: `${v.engineCc} cc` },
          { Icon: User, label: v.ownership },
        ];

  return (
    <article className="group flex flex-col overflow-hidden border border-line bg-surface transition-colors hover:border-brand/60">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={v.image}
          alt={`${v.year} ${v.brand} ${v.model}`}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute left-0 top-4 flex gap-2">
          <span
            className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
              v.segment === "premium" ? "bg-brand text-white" : "bg-white text-black"
            }`}
          >
            {v.segment === "premium" ? "Premium" : "Pre-Owned"}
          </span>
        </div>
        <span className="absolute bottom-3 left-4 flex items-center gap-1.5 text-xs text-white/85">
          <MapPin className="h-3.5 w-3.5 text-brand" /> {v.location}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{v.brand}</p>
        <h3 className="mt-1 font-display text-xl font-bold italic leading-tight">
          {v.model} {v.variant && <span className="font-semibold text-white/60">{v.variant}</span>}
        </h3>

        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-line py-4 text-sm text-white/75">
          {specs.map(({ Icon, label }, i) => (
            <li key={i} className="flex items-center gap-2">
              <Icon className="h-4 w-4 shrink-0 text-brand" /> {label}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted">Asking Price</p>
            <p className="font-display text-2xl font-extrabold italic">{formatPrice(v.price)}</p>
          </div>
          <Link
            href={href}
            className="bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
