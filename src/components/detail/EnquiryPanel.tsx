"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Phone, Send } from "lucide-react";
import { CONTACT } from "@/lib/data";

type Errors = Partial<Record<"name" | "mobile" | "email", string>>;

export default function EnquiryPanel({ vehicle, price }: { vehicle: string; price: string }) {
  const [form, setForm] = useState({ name: "", mobile: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const whatsappHref = () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = `Hi Motoryn, I'm interested in the ${vehicle} (${price}). ${url}`.trim();
    return `${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  const validate = () => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\D/g, "").slice(-10))) e.mobile = "Enter a valid 10-digit mobile number";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // TODO: send to the enquiry API / admin dashboard once the backend exists.
    setSent(true);
  };

  const field =
    "h-11 w-full border bg-black px-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-brand";

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={CONTACT.phoneHref}
          className="flex h-12 items-center justify-center gap-2 bg-brand text-sm font-semibold transition-colors hover:bg-brand-hover"
        >
          <Phone className="h-4 w-4" /> Call Now
        </a>
        <a
          href={CONTACT.whatsapp}
          onClick={(e) => (e.currentTarget.href = whatsappHref())}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2 bg-[#25D366] text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
      </div>

      <div className="border border-line bg-surface p-5">
        {sent ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-brand" />
            <p className="mt-3 font-display text-lg font-bold uppercase italic">Enquiry received</p>
            <p className="mt-1 text-sm text-muted">Our team will call you shortly about this vehicle.</p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setForm({ name: "", mobile: "", email: "", message: "" });
              }}
              className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand hover:text-white"
            >
              Send another
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="space-y-3">
            <p className="font-display text-lg font-bold uppercase italic">Enquire Now</p>
            <Field error={errors.name}>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Full name *"
                aria-label="Full name"
                autoComplete="name"
                className={`${field} ${errors.name ? "border-brand" : "border-line"}`}
              />
            </Field>
            <Field error={errors.mobile}>
              <input
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="Mobile number *"
                aria-label="Mobile number"
                inputMode="tel"
                autoComplete="tel"
                className={`${field} ${errors.mobile ? "border-brand" : "border-line"}`}
              />
            </Field>
            <Field error={errors.email}>
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email (optional)"
                aria-label="Email"
                type="email"
                autoComplete="email"
                className={`${field} ${errors.email ? "border-brand" : "border-line"}`}
              />
            </Field>
            <input
              value={vehicle}
              readOnly
              aria-label="Interested vehicle"
              className={`${field} border-line text-white/60`}
            />
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Message (optional)"
              aria-label="Message"
              rows={3}
              className="w-full resize-none border border-line bg-black px-3.5 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-brand"
            />
            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center gap-2 border-2 border-white font-display font-bold uppercase italic tracking-wider transition-colors hover:bg-white hover:text-black"
            >
              <Send className="h-4 w-4" /> Send Enquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({ error, children }: { error?: string; children: React.ReactNode }) {
  return (
    <div>
      {children}
      {error && <p className="mt-1 text-xs text-brand">{error}</p>}
    </div>
  );
}
