"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import Select from "@/components/ui/Select";

const TOPICS = [
  { value: "buy", label: "Buying a vehicle" },
  { value: "sell", label: "Selling my vehicle" },
  { value: "premium", label: "Premium collection" },
  { value: "other", label: "Something else" },
];

const EMPTY = { name: "", mobile: "", email: "", topic: "", message: "" };
type Form = typeof EMPTY;
type Errors = Partial<Record<keyof Form, string>>;

export default function ContactForm() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\D/g, "").slice(-10))) e.mobile = "Enter a valid 10-digit mobile number";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.topic) e.topic = "Choose a topic";
    if (!form.message.trim()) e.message = "Write a short message";
    setErrors(e);
    if (Object.keys(e).length) return;
    // TODO: send to the contact API / business email once the backend exists.
    setSent(true);
  };

  const input = (k: keyof Form) =>
    `h-12 w-full border bg-black px-4 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-brand ${
      errors[k] ? "border-brand" : "border-white/10 hover:border-white/25"
    }`;

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center border border-white/10 border-t-2 border-t-brand bg-black p-10 text-center">
        <CheckCircle2 className="h-14 w-14 text-brand" />
        <h3 className="mt-5 font-display text-2xl font-black uppercase italic">Message received</h3>
        <p className="mt-2 max-w-sm text-white/70">
          Thanks, {form.name.split(" ")[0]}. Our team will get back to you on {form.mobile} soon.
        </p>
        <button
          onClick={() => {
            setForm(EMPTY);
            setSent(false);
          }}
          className="mt-6 text-xs font-semibold uppercase tracking-wider text-brand hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="h-full space-y-4 border border-white/10 border-t-2 border-t-brand bg-black p-6 sm:p-8">
      <div>
        <h2 className="font-display text-2xl font-black uppercase italic">Send us a message</h2>
        <p className="mt-1 text-sm text-white/60">We usually reply within a few hours.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" error={errors.name}>
          <input value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" className={input("name")} />
        </Field>
        <Field label="Mobile number" error={errors.mobile}>
          <input
            value={form.mobile}
            onChange={(e) => set("mobile", e.target.value)}
            inputMode="tel"
            autoComplete="tel"
            className={input("mobile")}
          />
        </Field>
        <Field label="Email (optional)" error={errors.email}>
          <input
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            type="email"
            autoComplete="email"
            className={input("email")}
          />
        </Field>
        <Field label="Topic" error={errors.topic} as="div">
          <Select
            value={form.topic}
            onChange={(v) => set("topic", v)}
            options={TOPICS}
            placeholder="Choose a topic"
            ariaLabel="Topic"
            invalid={!!errors.topic}
          />
        </Field>
      </div>
      <Field label="Message" error={errors.message}>
        <textarea
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          rows={5}
          placeholder="How can we help?"
          className={`w-full resize-none border bg-black px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-brand ${
            errors.message ? "border-brand" : "border-white/10 hover:border-white/25"
          }`}
        />
      </Field>
      <button
        type="submit"
        className="flex h-13 w-full items-center justify-center gap-2 bg-brand py-3.5 font-display text-lg font-bold uppercase italic tracking-wider transition-colors hover:bg-brand-hover"
      >
        <Send className="h-5 w-5" /> Send Message
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  as: Tag = "label",
  children,
}: {
  label: string;
  error?: string;
  as?: "label" | "div";
  children: React.ReactNode;
}) {
  return (
    <Tag className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/60">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-brand">{error}</span>}
    </Tag>
  );
}
