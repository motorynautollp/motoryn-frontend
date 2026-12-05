import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, ClipboardCheck, Cog, Fuel, Gauge, MapPin, MessageCircle, Phone, User, Zap } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import VehicleCard from "@/components/VehicleCard";
import Gallery from "@/components/detail/Gallery";
import EnquiryPanel from "@/components/detail/EnquiryPanel";
import {
  ALL_VEHICLES,
  CONTACT,
  categoryPath,
  findVehicle,
  formatKm,
  formatPrice,
  similarVehicles,
  vehiclePhotos,
  vehicleTitle,
} from "@/lib/data";

type Params = { category: string; slug: string };

// Only real vehicles get a page; anything else is a 404
export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  return ALL_VEHICLES.map((v) => ({ category: categoryPath(v), slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category, slug } = await params;
  const v = findVehicle(category, slug);
  if (!v) return {};
  const title = vehicleTitle(v);
  return {
    title: `${title} for Sale in ${v.location} | Motoryn`,
    description: `${title}, ${formatKm(v.km)}, ${v.ownership}, ${formatPrice(v.price)}. ${v.description ?? ""}`.trim(),
    openGraph: { images: [v.image] },
  };
}

export default async function VehicleDetailPage({ params }: { params: Promise<Params> }) {
  const { category, slug } = await params;
  const v = findVehicle(category, slug);
  if (!v) notFound();

  const title = vehicleTitle(v);
  const price = formatPrice(v.price);
  const photos = vehiclePhotos(v);
  const similar = similarVehicles(v);
  const isCar = v.type === "car";

  const highlights = [
    { Icon: Calendar, label: "Year", value: String(v.year) },
    { Icon: Gauge, label: "Kilometres", value: formatKm(v.km) },
    ...(isCar
      ? [
          { Icon: Fuel, label: "Fuel", value: v.fuel ?? "-" },
          { Icon: Cog, label: "Transmission", value: v.transmission ?? "-" },
        ]
      : [{ Icon: Zap, label: "Engine", value: v.engineCc ? `${v.engineCc} cc` : "Electric" }]),
    { Icon: User, label: "Ownership", value: v.ownership },
    { Icon: MapPin, label: "Location", value: v.location },
  ];

  const specs: [string, string][] = [
    ["Brand", v.brand],
    ["Model", v.model],
    ...(v.variant ? ([["Variant", v.variant]] as [string, string][]) : []),
    ["Manufacturing Year", String(v.year)],
    ["Kilometres Driven", formatKm(v.km)],
    ...(isCar
      ? ([
          ["Fuel Type", v.fuel ?? "-"],
          ["Transmission", v.transmission ?? "-"],
        ] as [string, string][])
      : ([["Engine Capacity", v.engineCc ? `${v.engineCc} cc` : "Electric motor"]] as [string, string][])),
    ["Category", `${v.segment === "premium" ? "Premium" : "Pre-Owned"} ${isCar ? "Car" : "Bike"}`],
  ];

  const registration: [string, string][] = [
    ["Registration Year", v.regYear ? String(v.regYear) : "Available on request"],
    ["Ownership", v.ownership],
    ["Vehicle Location", v.location],
    ...(v.listedAt
      ? ([
          [
            "Listed On",
            new Date(v.listedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
          ],
        ] as [string, string][])
      : []),
  ];

  return (
    <>
      <Header />
      <main className="pt-18">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-10">
            {/* Left: gallery + details */}
            <div className="min-w-0 space-y-10">
              <Gallery photos={photos} title={title} />

              {/* Title block (mobile shows price here; desktop has the side panel) */}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      v.segment === "premium" ? "bg-brand text-white" : "bg-white text-black"
                    }`}
                  >
                    {v.segment === "premium" ? "Premium" : "Pre-Owned"}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-white/70">
                    <MapPin className="h-4 w-4 text-brand" /> {v.location}
                  </span>
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">{v.brand}</p>
                <h1 className="mt-1 font-display text-3xl font-black uppercase italic leading-tight sm:text-4xl">
                  {v.model} {v.variant && <span className="text-white/60">{v.variant}</span>}
                </h1>
                <p className="mt-3 font-display text-3xl font-extrabold italic text-brand lg:hidden">{price}</p>
              </div>

              {/* Highlights */}
              <section>
                <h2 className="mb-4 font-display text-xl font-bold uppercase italic">Overview</h2>
                <dl className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3">
                  {highlights.map(({ Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-3 bg-surface p-4">
                      <Icon className="h-5 w-5 shrink-0 text-brand" />
                      <div className="min-w-0">
                        <dt className="text-[11px] uppercase tracking-wider text-muted">{label}</dt>
                        <dd className="truncate text-sm font-semibold">{value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
                {v.description && <p className="mt-5 leading-relaxed text-white/75">{v.description}</p>}
              </section>

              <SpecTable title="Technical Specifications" rows={specs} />
              <SpecTable title="Registration & Ownership" rows={registration} icon />
            </div>

            {/* Right: price + enquiry (sticky on desktop) */}
            <aside id="enquire" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
              <div className="mb-5 hidden border border-line bg-surface p-5 lg:block">
                <p className="text-[11px] uppercase tracking-wider text-muted">Asking Price</p>
                <p className="font-display text-4xl font-black italic">{price}</p>
                <p className="mt-2 text-sm text-white/65">{title}</p>
              </div>
              <EnquiryPanel vehicle={title} price={price} />
            </aside>
          </div>
        </div>

        {/* Similar vehicles */}
        {similar.length > 0 && (
          <section className="border-t border-line bg-surface/40">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
              <div className="mb-8 flex items-end justify-between gap-4">
                <h2 className="font-display text-2xl font-extrabold uppercase italic sm:text-3xl">
                  Similar <span className="text-brand">{isCar ? "Cars" : "Bikes"}</span>
                </h2>
                <Link href={`/${category}`} className="text-sm font-semibold text-brand hover:text-white">
                  View all
                </Link>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {similar.map((s) => (
                  <VehicleCard key={s.id} v={s} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      {/* keeps the footer clear of the bottom bar on phones */}
      <div aria-hidden className="h-[68px] lg:hidden" />
      {/* Phones: price + quick actions always within reach */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-white/10 bg-black/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] uppercase tracking-wider text-white/50">{v.brand} {v.model}</p>
          <p className="font-display text-lg font-extrabold italic leading-tight">{price}</p>
        </div>
        <a href={CONTACT.phoneHref} aria-label="Call now" className="flex h-11 w-11 items-center justify-center bg-brand">
          <Phone className="h-5 w-5" />
        </a>
        <a
          href={`${CONTACT.whatsapp}?text=${encodeURIComponent(`Hi Motoryn, I'm interested in the ${title} (${price}).`)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="flex h-11 w-11 items-center justify-center bg-[#25D366]"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <a href="#enquire" className="flex h-11 items-center border-2 border-white px-4 text-sm font-semibold">
          Enquire
        </a>
      </div>
      <WhatsAppFab hideOnMobile />
    </>
  );
}

function SpecTable({ title, rows, icon = false }: { title: string; rows: [string, string][]; icon?: boolean }) {
  return (
    <section>
      <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-bold uppercase italic">
        {icon && <ClipboardCheck className="h-5 w-5 text-brand" />}
        {title}
      </h2>
      <dl className="divide-y divide-line border border-line">
        {rows.map(([k, val]) => (
          <div key={k} className="grid grid-cols-2 gap-4 px-4 py-3 text-sm odd:bg-surface">
            <dt className="text-muted">{k}</dt>
            <dd className="font-medium">{val}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
