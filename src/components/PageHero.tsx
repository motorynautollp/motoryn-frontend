import Image from "@/components/ui/SafeImage";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHero({
  eyebrow,
  title,
  accent,
  subtitle,
  image,
  crumbs,
  stats,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle: string;
  image: string;
  crumbs: { label: string; href?: string }[];
  stats?: { value: string; label: string }[];
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line pb-14 pt-32 lg:pb-20 lg:pt-40">
      <div className="absolute inset-0 -z-10">
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover object-center opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-white/60">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5" />}
              {c.href ? (
                <Link href={c.href} className="hover:text-white">
                  {c.label}
                </Link>
              ) : (
                <span className="text-white">{c.label}</span>
              )}
            </span>
          ))}
        </nav>

        <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
          <span className="h-px w-10 bg-brand" /> {eyebrow}
        </p>
        <h1 className="font-display text-4xl font-black uppercase italic leading-none tracking-tight sm:text-6xl">
          {title} {accent && <span className="text-brand">{accent}</span>}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">{subtitle}</p>

        {stats && (
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse border-l-2 border-brand pl-4">
                <dt className="text-xs uppercase tracking-wider text-muted">{s.label}</dt>
                <dd className="font-display text-2xl font-extrabold italic">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
