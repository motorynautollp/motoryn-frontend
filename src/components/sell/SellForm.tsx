"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Bike, Car, CheckCircle2, ImagePlus, Send, X } from "lucide-react";
import { BRANDS, CONTACT, formatPrice } from "@/lib/data";
import Select from "@/components/ui/Select";

type VType = "car" | "bike";
type Photo = { id: string; file: File; url: string };

const MAX_PHOTOS = 15;
const MAX_MB = 10;
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 26 }, (_, i) => CURRENT_YEAR - i);

const EMPTY = {
  name: "",
  mobile: "",
  email: "",
  brand: "",
  otherBrand: "",
  model: "",
  year: "",
  km: "",
  price: "",
  location: "",
  info: "",
};
type Form = typeof EMPTY;
type Errors = Partial<Record<keyof Form | "photos", string>>;

export default function SellForm() {
  const params = useSearchParams();
  const [type, setType] = useState<VType>(params.get("type") === "bike" ? "bike" : "car");
  const [form, setForm] = useState<Form>(EMPTY);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [photoNote, setPhotoNote] = useState("");
  const [dragging, setDragging] = useState(false);
  const [sent, setSent] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  // Follow ?type= when arriving from the header menu
  const typeParam = params.get("type");
  useEffect(() => {
    if (typeParam === "car" || typeParam === "bike") setType(typeParam);
  }, [typeParam]);

  // Release preview URLs when photos are removed or the page closes
  const photosRef = useRef(photos);
  photosRef.current = photos;
  useEffect(() => () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.url)), []);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const pick = (k: keyof Form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const room = MAX_PHOTOS - photos.length;
    const images = [...list].filter((f) => f.type.startsWith("image/"));
    const okSize = images.filter((f) => f.size <= MAX_MB * 1024 * 1024);
    const accepted = okSize.slice(0, Math.max(room, 0));
    const notes: string[] = [];
    if (images.length < list.length) notes.push("Only image files can be added.");
    if (okSize.length < images.length) notes.push(`Photos must be under ${MAX_MB} MB each.`);
    if (okSize.length > accepted.length) notes.push(`You can add up to ${MAX_PHOTOS} photos.`);
    setPhotoNote(notes.join(" "));
    setPhotos((p) => [
      ...p,
      ...accepted.map((file) => ({ id: `${file.name}-${file.size}-${Math.random()}`, file, url: URL.createObjectURL(file) })),
    ]);
    if (accepted.length) setErrors((er) => ({ ...er, photos: undefined }));
  };

  const removePhoto = (id: string) =>
    setPhotos((p) => {
      const gone = p.find((x) => x.id === id);
      if (gone) URL.revokeObjectURL(gone.url);
      return p.filter((x) => x.id !== id);
    });

  const validate = () => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\D/g, "").slice(-10))) e.mobile = "Enter a valid 10-digit mobile number";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.brand) e.brand = "Select a brand";
    if (form.brand === "Other" && !form.otherBrand.trim()) e.otherBrand = "Enter the brand";
    if (!form.model.trim()) e.model = "Enter the model";
    if (!form.year) e.year = "Select the year";
    if (!form.km || Number(form.km) < 0) e.km = "Enter kilometres driven";
    if (!form.price || Number(form.price) <= 0) e.price = "Enter your expected price";
    if (!form.location.trim()) e.location = "Enter your city";
    if (!photos.length) e.photos = "Add at least one photo";
    setErrors(e);
    return e;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`sell-${first}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    // TODO: upload photos and send the submission to the admin dashboard / business email once the backend exists.
    setSent(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reset = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos([]);
    setForm(EMPTY);
    setErrors({});
    setSent(false);
  };

  if (sent) {
    const brand = form.brand === "Other" ? form.otherBrand : form.brand;
    return (
      <div className="border border-white/10 border-t-2 border-t-brand bg-black p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto h-14 w-14 text-brand" />
        <h2 className="mt-5 font-display text-2xl font-black uppercase italic sm:text-3xl">Thanks, {form.name.split(" ")[0]}!</h2>
        <p className="mx-auto mt-3 max-w-md text-white/70">
          We&apos;ve received the details of your {form.year} {brand} {form.model}. Our team will call you on{" "}
          <span className="text-white">{form.mobile}</span> shortly.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={`${CONTACT.whatsapp}?text=${encodeURIComponent(
              `Hi Motoryn, I just submitted my ${form.year} ${brand} ${form.model} for sale.`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
          >
            Chat on WhatsApp
          </a>
          <button onClick={reset} className="border border-line px-6 py-3 text-sm font-semibold hover:border-white/40">
            Sell another vehicle
          </button>
        </div>
      </div>
    );
  }

  const input = (k: keyof Errors) =>
    `h-12 w-full border bg-black px-4 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-brand ${
      errors[k] ? "border-brand" : "border-white/10 hover:border-white/25"
    }`;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8 border border-white/10 border-t-2 border-t-brand bg-black p-5 sm:p-8">
      {/* Vehicle type */}
      <fieldset>
        <Legend n={1}>What are you selling?</Legend>
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { key: "car", label: "Car", Icon: Car },
              { key: "bike", label: "Bike", Icon: Bike },
            ] as const
          ).map(({ key, label, Icon }) => (
            <button
              key={key}
              type="button"
              aria-pressed={type === key}
              onClick={() => {
                setType(key);
                setForm((f) => ({ ...f, brand: "", otherBrand: "" }));
              }}
              className={`flex h-14 items-center justify-center gap-2 border font-display font-bold uppercase italic tracking-wider transition-colors ${
                type === key ? "border-brand bg-brand text-white" : "border-white/10 text-white/70 hover:border-brand/60 hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" /> {label}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Vehicle details */}
      <fieldset>
        <Legend n={2}>Vehicle details</Legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="sell-brand" label="Brand" error={errors.brand} as="div">
            <Select
              value={form.brand}
              onChange={(v) => pick("brand", v)}
              options={[...BRANDS[type], "Other"].map((b) => ({ value: b, label: b }))}
              placeholder="Select brand"
              ariaLabel="Brand"
              invalid={!!errors.brand}
            />
          </Field>
          {form.brand === "Other" ? (
            <Field id="sell-otherBrand" label="Brand name" error={errors.otherBrand}>
              <input value={form.otherBrand} onChange={set("otherBrand")} placeholder="e.g. Skoda" className={input("otherBrand")} />
            </Field>
          ) : (
            <Field id="sell-model" label="Model" error={errors.model}>
              <input
                value={form.model}
                onChange={set("model")}
                placeholder={type === "car" ? "e.g. City ZX" : "e.g. Classic 350"}
                className={input("model")}
              />
            </Field>
          )}
          {form.brand === "Other" && (
            <Field id="sell-model" label="Model" error={errors.model}>
              <input value={form.model} onChange={set("model")} placeholder="e.g. Octavia" className={input("model")} />
            </Field>
          )}
          <Field id="sell-year" label="Manufacturing year" error={errors.year} as="div">
            <Select
              value={form.year}
              onChange={(v) => pick("year", v)}
              options={YEARS.map((y) => ({ value: String(y), label: String(y) }))}
              placeholder="Select year"
              ariaLabel="Manufacturing year"
              invalid={!!errors.year}
            />
          </Field>
          <Field id="sell-km" label="Kilometres driven" error={errors.km}>
            <input
              value={form.km}
              onChange={set("km")}
              inputMode="numeric"
              type="number"
              min={0}
              placeholder="e.g. 35000"
              className={input("km")}
            />
          </Field>
          <Field
            id="sell-price"
            label="Expected price (₹)"
            error={errors.price}
            hint={Number(form.price) > 0 ? formatPrice(Number(form.price)) : undefined}
          >
            <input
              value={form.price}
              onChange={set("price")}
              inputMode="numeric"
              type="number"
              min={0}
              placeholder="e.g. 650000"
              className={input("price")}
            />
          </Field>
          <Field id="sell-location" label="City" error={errors.location}>
            <input value={form.location} onChange={set("location")} placeholder="e.g. Pune" autoComplete="address-level2" className={input("location")} />
          </Field>
        </div>
      </fieldset>

      {/* Photos */}
      <fieldset id="sell-photos">
        <Legend n={3}>Photos</Legend>
        <p className="-mt-2 mb-4 text-sm text-muted">
          Add up to {MAX_PHOTOS} photos: front, back, sides, interior and odometer work best.
        </p>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            addFiles(e.dataTransfer.files);
          }}
          className={`grid grid-cols-3 gap-3 border border-dashed p-3 transition-colors sm:grid-cols-5 ${
            dragging ? "border-brand bg-brand/5" : errors.photos ? "border-brand" : "border-brand/30"
          }`}
        >
          {photos.map((p, i) => (
            <div key={p.id} className="group relative aspect-square overflow-hidden border border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element -- local preview of an unsaved file */}
              <img src={p.url} alt={`Upload ${i + 1}`} className="h-full w-full object-cover" />
              {i === 0 && (
                <span className="absolute bottom-0 left-0 bg-brand px-1.5 py-0.5 text-[10px] font-bold uppercase">Cover</span>
              )}
              <button
                type="button"
                onClick={() => removePhoto(p.id)}
                aria-label={`Remove photo ${i + 1}`}
                className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center bg-black/75 hover:bg-brand"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
          {photos.length < MAX_PHOTOS && (
            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="flex aspect-square flex-col items-center justify-center gap-1.5 border border-white/10 bg-black text-xs text-white/60 transition-colors hover:border-brand hover:text-white"
            >
              <ImagePlus className="h-6 w-6 text-brand" />
              Add photos
            </button>
          )}
        </div>
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <div className="mt-2 flex justify-between gap-4 text-xs">
          <span className="text-brand">{errors.photos ?? photoNote}</span>
          <span className="shrink-0 text-muted">
            {photos.length} / {MAX_PHOTOS}
          </span>
        </div>
      </fieldset>

      {/* Contact */}
      <fieldset>
        <Legend n={4}>Your details</Legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="sell-name" label="Full name" error={errors.name}>
            <input value={form.name} onChange={set("name")} autoComplete="name" className={input("name")} />
          </Field>
          <Field id="sell-mobile" label="Mobile number" error={errors.mobile}>
            <input value={form.mobile} onChange={set("mobile")} inputMode="tel" autoComplete="tel" className={input("mobile")} />
          </Field>
          <Field id="sell-email" label="Email (optional)" error={errors.email} className="sm:col-span-2">
            <input value={form.email} onChange={set("email")} type="email" autoComplete="email" className={input("email")} />
          </Field>
          <Field id="sell-info" label="Anything else? (optional)" className="sm:col-span-2">
            <textarea
              value={form.info}
              onChange={set("info")}
              rows={3}
              placeholder="Service history, accessories, insurance, any damage…"
              className="w-full resize-none border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/35 hover:border-white/25 focus:border-brand"
            />
          </Field>
        </div>
      </fieldset>

      <button
        type="submit"
        className="flex h-14 w-full items-center justify-center gap-2 bg-brand font-display text-lg font-bold uppercase italic tracking-wider transition-colors hover:bg-brand-hover"
      >
        <Send className="h-5 w-5" /> Submit for Valuation
      </button>
    </form>
  );
}

function Legend({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <legend className="mb-4 flex items-center gap-3 font-display text-lg font-bold uppercase italic">
      <span className="flex h-7 w-7 items-center justify-center bg-brand text-sm not-italic">{n}</span>
      {children}
    </legend>
  );
}

function Field({
  id,
  label,
  error,
  hint,
  className = "",
  as: Tag = "label",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  as?: "label" | "div";
  children: React.ReactElement;
}) {
  return (
    <Tag id={id} className={`block ${className}`}>
      <span className="mb-1.5 flex justify-between text-xs font-semibold uppercase tracking-wider text-white/60">
        {label}
        {hint && <span className="normal-case tracking-normal text-brand">{hint}</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-brand">{error}</span>}
    </Tag>
  );
}
