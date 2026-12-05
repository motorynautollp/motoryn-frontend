export default function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  center = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand">{eyebrow}</p>
      <h2 className="font-display text-3xl font-extrabold uppercase italic leading-tight tracking-tight sm:text-4xl lg:text-5xl">
        {title} {accent && <span className="text-brand">{accent}</span>}
      </h2>
      <div className={`speed-line mt-5 ${center ? "mx-auto" : ""}`} />
      {subtitle && <p className="mt-5 text-base leading-relaxed text-muted">{subtitle}</p>}
    </div>
  );
}
