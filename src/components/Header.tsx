"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { CONTACT, NAV_LINKS } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line bg-black/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Motoryn home" className="shrink-0">
          <Image
            src="/motoryn-logo-crop.png"
            alt="Motoryn"
            width={810}
            height={262}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative px-3 py-2 text-[13px] font-medium uppercase tracking-wide transition-colors hover:text-white ${
                i === 0 ? "text-white" : "text-white/70"
              } after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-brand after:transition-transform ${
                i === 0 ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={CONTACT.phoneHref}
            className="skew-btn hidden bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:inline-flex"
          >
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> Call Now
            </span>
          </a>
          <button
            onClick={() => setOpen(true)}
            className="rounded-md p-2 text-white hover:bg-white/10 xl:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 bg-black/70 transition-opacity xl:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-dvh w-80 max-w-[85vw] flex-col border-l border-line bg-surface p-6 transition-transform duration-300 xl:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <Image src="/motoryn-logo-crop.png" alt="Motoryn" width={810} height={262} className="h-9 w-auto" />
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-md p-2 hover:bg-white/10">
            <X className="h-6 w-6" />
          </button>
        </div>
        <nav className="flex flex-col">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-3.5 font-display text-lg font-semibold uppercase italic tracking-wide text-white/85 hover:text-brand"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <a
          href={CONTACT.phoneHref}
          className="mt-auto flex items-center justify-center gap-2 bg-brand py-3 font-semibold hover:bg-brand-hover"
        >
          <Phone className="h-4 w-4" /> {CONTACT.phone}
        </a>
      </aside>
    </header>
  );
}
