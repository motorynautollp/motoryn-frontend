"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Bike,
  Car,
  ChevronDown,
  Crown,
  Gauge,
  Gem,
  Handshake,
  Info,
  Mail,
  Menu,
  Newspaper,
  Phone,
  ShieldCheck,
  Tag,
  Wallet,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { BRANDS, CONTACT, FEATURED, formatPrice } from "@/lib/data";

/* ---------- Menu config ---------- */

type MenuItem = { label: string; desc: string; href: string; icon: LucideIcon; badge?: string };
type MenuColumn = { heading: string; items: MenuItem[] };
type Promo = { eyebrow: string; title: string; text: string; cta: string; href: string; image?: string };
type NavEntry =
  | { label: string; href: string }
  | { label: string; columns: MenuColumn[]; promo: Promo };

const featuredCar = FEATURED.find((v) => v.type === "car" && v.segment === "premium")!;
const featuredBike = FEATURED.find((v) => v.type === "bike" && v.segment === "premium")!;

const brandItems = (type: "car" | "bike", base: string, icon: LucideIcon): MenuItem[] =>
  BRANDS[type].slice(0, 4).map((b) => ({
    label: b,
    desc: `Pre-owned ${b} ${type === "car" ? "cars" : "bikes"}`,
    href: `${base}?brand=${encodeURIComponent(b)}`,
    icon,
  }));

const NAV: NavEntry[] = [
  { label: "Home", href: "/" },
  { label: "All Vehicles", href: "/vehicles" },
  {
    label: "Cars",
    columns: [
      {
        heading: "Browse Cars",
        items: [
          { label: "Used Cars", desc: "Certified pre-owned cars for every budget.", href: "/used-cars", icon: Car, badge: "120+" },
          { label: "Premium Cars", desc: "Luxury & performance, handpicked.", href: "/premium-cars", icon: Crown, badge: "Luxury" },
          { label: "Sell Your Car", desc: "Get the best price, paid fast.", href: "/sell-your-vehicle?type=car", icon: Handshake },
        ],
      },
      {
        heading: "By Budget",
        items: [
          { label: "Under ₹5 Lakh", desc: "Smart city hatchbacks & sedans.", href: "/used-cars?price=0-500000", icon: Wallet },
          { label: "₹5 – 10 Lakh", desc: "Family SUVs and premium sedans.", href: "/used-cars?price=500000-1000000", icon: Tag },
          { label: "Above ₹25 Lakh", desc: "German luxury and sports cars.", href: "/premium-cars?price=2500000-", icon: Gem },
        ],
      },
      { heading: "Popular Brands", items: brandItems("car", "/used-cars", BadgeCheck) },
    ],
    promo: {
      eyebrow: "Featured This Week",
      title: `${featuredCar.year} ${featuredCar.brand} ${featuredCar.model} ${featuredCar.variant ?? ""}`.trim(),
      text: `${featuredCar.ownership} · ${featuredCar.km.toLocaleString("en-IN")} km · ${featuredCar.location}. ${formatPrice(featuredCar.price)}`,
      cta: "View this car",
      href: `/premium-cars/${featuredCar.slug}`,
      image: featuredCar.image,
    },
  },
  {
    label: "Bikes",
    columns: [
      {
        heading: "Browse Bikes",
        items: [
          { label: "Used Bikes", desc: "Reliable pre-owned bikes, ready to ride.", href: "/used-bikes", icon: Bike, badge: "85+" },
          { label: "Premium Bikes", desc: "Superbikes & premium motorcycles.", href: "/premium-bikes", icon: Zap, badge: "Superbike" },
          { label: "Sell Your Bike", desc: "Instant valuation, doorstep pickup.", href: "/sell-your-vehicle?type=bike", icon: Handshake },
        ],
      },
      {
        heading: "By Budget",
        items: [
          { label: "Under ₹1 Lakh", desc: "Commuters and daily riders.", href: "/used-bikes?price=0-100000", icon: Wallet },
          { label: "₹1 – 5 Lakh", desc: "Cruisers, tourers and nakeds.", href: "/used-bikes?price=100000-500000", icon: Tag },
          { label: "Above ₹5 Lakh", desc: "Litre-class and track machines.", href: "/premium-bikes?price=500000-", icon: Gauge },
        ],
      },
      { heading: "Popular Brands", items: brandItems("bike", "/used-bikes", BadgeCheck) },
    ],
    promo: {
      eyebrow: "Featured This Week",
      title: `${featuredBike.year} ${featuredBike.brand} ${featuredBike.model}`,
      text: `${featuredBike.ownership} · ${featuredBike.km.toLocaleString("en-IN")} km · ${featuredBike.location}. ${formatPrice(featuredBike.price)}`,
      cta: "View this bike",
      href: `/premium-bikes/${featuredBike.slug}`,
      image: featuredBike.image,
    },
  },
  { label: "Sell Your Vehicle", href: "/sell-your-vehicle" },
  {
    label: "Company",
    columns: [
      {
        heading: "Motoryn",
        items: [
          { label: "About Us", desc: "Who we are and how we inspect every vehicle.", href: "/about", icon: Info },
          { label: "Why Motoryn", desc: "Verified papers, fair prices, no surprises.", href: "/about#why", icon: ShieldCheck },
          { label: "Blog", desc: "Buying guides, selling tips and care advice.", href: "/blog", icon: Newspaper },
        ],
      },
      {
        heading: "Get In Touch",
        items: [
          { label: "Contact Us", desc: "Visit the showroom or send a message.", href: "/contact", icon: Mail },
          { label: "Call Us", desc: CONTACT.phone, href: CONTACT.phoneHref, icon: Phone },
        ],
      },
    ],
    promo: {
      eyebrow: "Selling Your Ride?",
      title: "Get a free valuation",
      text: "Share a few details and photos. Our team calls back with an offer and handles the paperwork.",
      cta: "Sell your vehicle",
      href: "/sell-your-vehicle",
    },
  },
];

/* ---------- Component ---------- */

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setActive(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const openMenu = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActive(label);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActive(null), 150);
  };

  const pathname = usePathname();
  // Exactly one item is highlighted: a plain link when its page is open, otherwise the menu
  // whose own section is open. Shortcuts inside a menu to a page that has its own top-level
  // link (e.g. "Sell Your Car" -> /sell-your-vehicle) do not highlight that menu.
  const topLevelPaths = NAV.filter((n) => !("columns" in n)).map((n) => (n as { href: string }).href);
  const isCurrent = (n: NavEntry) =>
    "columns" in n
      ? !topLevelPaths.includes(pathname) &&
        n.columns.some((c) =>
          c.items.some((it) => {
            const p = it.href.split(/[?#]/)[0];
            return p !== "/" && p.startsWith("/") && !topLevelPaths.includes(p) && (pathname === p || pathname.startsWith(p + "/"));
          }),
        )
      : pathname === n.href;

  const activeEntry = NAV.find((n) => n.label === active && "columns" in n) as
    | Extract<NavEntry, { columns: MenuColumn[] }>
    | undefined;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-300 ${
        scrolled || active ? "bg-black/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div ref={navRef} onMouseLeave={scheduleClose}>
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Motoryn home" className="shrink-0">
            <Image
              src="/motoryn-logo-transparent.png"
              alt="Motoryn"
              width={810}
              height={262}
              priority
              className="h-10 w-auto sm:h-11"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) =>
              "columns" in n ? (
                <button
                  key={n.label}
                  type="button"
                  onMouseEnter={() => openMenu(n.label)}
                  onClick={() => setActive(active === n.label ? null : n.label)}
                  aria-expanded={active === n.label}
                  aria-haspopup="true"
                  className={`flex items-center gap-1 whitespace-nowrap rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                    active === n.label || isCurrent(n) ? "bg-brand/15 text-brand" : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {n.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${active === n.label ? "rotate-180" : ""}`}
                  />
                </button>
              ) : (
                <Link
                  key={n.href}
                  href={n.href}
                  onMouseEnter={scheduleClose}
                  className={`whitespace-nowrap rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                    isCurrent(n) ? "bg-brand/15 text-brand" : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {n.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={CONTACT.phoneHref}
              className="skew-btn hidden items-center gap-2 whitespace-nowrap bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:inline-flex"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <button
              onClick={() => setOpen(true)}
              className="rounded-md p-2 text-white hover:bg-white/10 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Desktop mega menu */}
        <div
          className={`absolute inset-x-0 top-full hidden px-4 pt-2 transition-all duration-200 lg:block ${
            activeEntry ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
          }`}
          onMouseEnter={() => activeEntry && openMenu(activeEntry.label)}
        >
          {activeEntry && (
            <div className="mx-auto grid max-w-7xl grid-cols-[1fr_300px] gap-8 rounded-2xl border border-line bg-surface p-8 text-white shadow-2xl shadow-black/80">
              <div
                className="grid gap-8"
                style={{ gridTemplateColumns: `repeat(${activeEntry.columns.length}, minmax(0, 1fr))` }}
              >
                {activeEntry.columns.map((col) => (
                  <div key={col.heading}>
                    <p className="mb-4 font-display text-xs font-bold uppercase tracking-[0.15em] text-brand">
                      {col.heading}
                    </p>
                    <ul className="space-y-1">
                      {col.items.map((item) => (
                        <li key={item.label}>
                          <Link
                            href={item.href}
                            onClick={() => setActive(null)}
                            className="group flex gap-3 rounded-lg p-2 -mx-2 transition-colors hover:bg-white/5"
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand/15 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                              <item.icon className="h-4 w-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="flex items-center gap-2 text-sm font-semibold">
                                {item.label}
                                {item.badge && (
                                  <span className="rounded bg-brand/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand">
                                    {item.badge}
                                  </span>
                                )}
                              </span>
                              <span className="mt-0.5 block text-xs text-muted">{item.desc}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <Link
                href={activeEntry.promo.href}
                onClick={() => setActive(null)}
                className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface-2 transition-colors hover:border-brand/50"
              >
                {activeEntry.promo.image && (
                  <div className="relative h-36 w-full overflow-hidden">
                    <Image
                      src={activeEntry.promo.image}
                      alt={activeEntry.promo.title}
                      fill
                      sizes="300px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.15em] text-brand">
                    {activeEntry.promo.eyebrow}
                  </p>
                  <p className="mt-2 font-display text-lg font-bold leading-tight">{activeEntry.promo.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{activeEntry.promo.text}</p>
                  <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-brand">
                    {activeEntry.promo.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 bg-black/70 transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-dvh w-80 max-w-[85vw] flex-col border-l border-line bg-surface p-6 transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <Image src="/motoryn-logo-transparent.png" alt="Motoryn" width={810} height={262} className="h-9 w-auto" />
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-md p-2 hover:bg-white/10">
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="-mx-2 flex flex-1 flex-col overflow-y-auto">
          {NAV.map((n) =>
            "columns" in n ? (
              <div key={n.label} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setMobileGroup(mobileGroup === n.label ? null : n.label)}
                  className={`flex w-full items-center justify-between px-2 py-3.5 text-base font-semibold ${
                    isCurrent(n) ? "text-brand" : "text-white/85"
                  }`}
                >
                  {n.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${mobileGroup === n.label ? "rotate-180 text-brand" : ""}`}
                  />
                </button>
                {mobileGroup === n.label && (
                  <div className="space-y-4 pb-4">
                    {n.columns.map((col) => (
                      <div key={col.heading}>
                        <p className="px-2 pb-1 text-[11px] font-bold uppercase tracking-[0.15em] text-brand">
                          {col.heading}
                        </p>
                        {col.items.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 rounded-md px-2 py-2 text-sm text-white/75 hover:bg-white/5 hover:text-white"
                          >
                            <item.icon className="h-4 w-4 text-brand" />
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`border-b border-line px-2 py-3.5 text-base font-semibold hover:text-brand ${
                  isCurrent(n) ? "text-brand" : "text-white/85"
                }`}
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>
        <a
          href={CONTACT.phoneHref}
          className="mt-6 flex items-center justify-center gap-2 bg-brand py-3 font-semibold hover:bg-brand-hover"
        >
          <Phone className="h-4 w-4" /> {CONTACT.phone}
        </a>
      </aside>
    </header>
  );
}
