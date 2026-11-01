"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { PUJAS, OTHER_PUJA_ID, findPuja } from "../../lib/pujas";
import { normalizeIndianMobile } from "../../lib/phone";
import { whatsappLink } from "../../lib/site";

type Field = "name" | "phone" | "puja" | "other";
type Errors = Partial<Record<Field, string>>;

const FIELD_IDS: Record<Field, string> = {
  name: "booking-name",
  phone: "booking-phone",
  puja: "booking-puja",
  other: "booking-other-puja",
};

const inputBase =
  "w-full rounded-lg border-2 bg-white px-4 py-3 text-lg outline-none focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/30";

function inputClass(hasError: boolean) {
  return `${inputBase} ${hasError ? "border-red-600" : "border-gray-400"}`;
}

export default function BookingForm({ initialPujaId = "" }: { initialPujaId?: string }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pujaId, setPujaId] = useState(findPuja(initialPujaId) ? initialPujaId : "");
  const [otherPuja, setOtherPuja] = useState("");
  const [desc, setDesc] = useState("");
  const [website, setWebsite] = useState(""); // honeypot: real people never see or fill this
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);


  // WhatsApp usually opens as a separate app and this page stays open, or the
  // person comes back with the Back button. Make the button usable again.
  useEffect(() => {
    const reset = () => setIsSubmitting(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  const errorText: Record<Field, string> = {
    name: t.errName,
    phone: t.errPhone,
    puja: t.errPuja,
    other: t.errOther,
  };

  function validate(): Field[] {
    const invalid: Field[] = [];
    if (!name.trim()) invalid.push("name");
    if (!normalizeIndianMobile(phone)) invalid.push("phone");
    if (!findPuja(pujaId)) invalid.push("puja");
    if (pujaId === OTHER_PUJA_ID && !otherPuja.trim()) invalid.push("other");
    return invalid;
  }

  function showErrors(fields: Field[]) {
    setErrors(Object.fromEntries(fields.map((f) => [f, errorText[f]])) as Errors);
    // Move the cursor to the first field that needs fixing.
    window.setTimeout(() => document.getElementById(FIELD_IDS[fields[0]])?.focus(), 0);
  }

  function clearError(field: Field) {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;

    const invalid = validate();
    if (invalid.length) {
      showErrors(invalid);
      return;
    }
    setErrors({});

    const puja = findPuja(pujaId)!;
    const cleanName = name.trim();
    const cleanPhone = normalizeIndianMobile(phone)!;
    const cleanDesc = desc.trim();
    const pujaLabel = puja.id === OTHER_PUJA_ID ? otherPuja.trim() : puja[lang].name;

    const lines = [
      t.waHello,
      t.waIntro,
      "",
      `${t.waName}: ${cleanName}`,
      `${t.waPuja}: ${pujaLabel}`,
      `${t.waPhone}: ${cleanPhone}`,
    ];
    if (cleanDesc) lines.push(`${t.waDetails}: ${cleanDesc}`);
    const message = lines.join("\n");

    setIsSubmitting(true);

    // Save the inquiry so Pandit Ji can call back even if WhatsApp is not sent.
    // Only a validation error stops the person; any other problem (slow
    // network, server busy) still takes them to WhatsApp.
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch("/api/havan-bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          pujaId: puja.id,
          otherPuja: puja.id === OTHER_PUJA_ID ? otherPuja.trim() : "",
          description: cleanDesc,
          website,
        }),
        signal: controller.signal,
      });

      if (response.status === 400) {
        const data: { field?: string } | null = await response.json().catch(() => null);
        const field = data?.field as Field | undefined;
        if (field && field in errorText) {
          showErrors([field]);
          setIsSubmitting(false);
          return;
        }
        // Anything else the person can't fix here: still send them to WhatsApp.
      }
    } catch {
      // Network problem: continue to WhatsApp anyway.
    } finally {
      window.clearTimeout(timer);
    }

    window.location.assign(whatsappLink(message));
    // If WhatsApp opens as an app, this page stays visible: re-enable the button.
    window.setTimeout(() => setIsSubmitting(false), 4000);
  }

  const mainPujas = PUJAS.filter((p) => p.group === "main");
  const purposePujas = PUJAS.filter((p) => p.group === "purpose");
  const otherPujas = PUJAS.filter((p) => p.group === "other");
  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {hasErrors && (
        <p role="alert" className="rounded-lg border-2 border-red-600 bg-red-50 p-4 text-base font-semibold text-red-800">
          {t.errFix}
        </p>
      )}

      {/* Step 1: Name */}
      <div>
        <label htmlFor="booking-name" className="mb-2 block text-lg font-semibold">
          1. {t.formName} <span aria-hidden="true" className="text-red-700">*</span>
        </label>
        <input
          id="booking-name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          value={name}
          onChange={(e) => { setName(e.target.value); clearError("name"); }}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "booking-name-error" : undefined}
          className={inputClass(!!errors.name)}
          placeholder={t.formNamePlaceholder}
        />
        {errors.name && <p id="booking-name-error" className="mt-2 text-base font-medium text-red-700">{errors.name}</p>}
      </div>

      {/* Step 2: Phone */}
      <div>
        <label htmlFor="booking-phone" className="mb-2 block text-lg font-semibold">
          2. {t.formPhone} <span aria-hidden="true" className="text-red-700">*</span>
        </label>
        <input
          id="booking-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          maxLength={20}
          value={phone}
          onChange={(e) => { setPhone(e.target.value); clearError("phone"); }}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "booking-phone-error" : "booking-phone-hint"}
          className={inputClass(!!errors.phone)}
          placeholder={t.formPhonePlaceholder}
        />
        {errors.phone ? (
          <p id="booking-phone-error" className="mt-2 text-base font-medium text-red-700">{errors.phone}</p>
        ) : (
          <p id="booking-phone-hint" className="mt-2 text-sm text-gray-700">{t.formPhoneHint}</p>
        )}
      </div>

      {/* Step 3: Puja */}
      <div>
        <label htmlFor="booking-puja" className="mb-2 block text-lg font-semibold">
          3. {t.formPuja} <span aria-hidden="true" className="text-red-700">*</span>
        </label>
        <select
          id="booking-puja"
          required
          value={pujaId}
          onChange={(e) => { setPujaId(e.target.value); setOtherPuja(""); clearError("puja"); clearError("other"); }}
          aria-invalid={!!errors.puja}
          aria-describedby={errors.puja ? "booking-puja-error" : undefined}
          className={inputClass(!!errors.puja)}
        >
          <option value="" disabled>{t.formPujaPlaceholder}</option>
          <optgroup label={t.formPujaGroupMain}>
            {mainPujas.map((p) => <option key={p.id} value={p.id}>{p[lang].name}</option>)}
          </optgroup>
          <optgroup label={t.formPujaGroupPurpose}>
            {purposePujas.map((p) => <option key={p.id} value={p.id}>{p[lang].name}</option>)}
          </optgroup>
          <optgroup label={t.formPujaGroupOther}>
            {otherPujas.map((p) => <option key={p.id} value={p.id}>{p[lang].name}</option>)}
          </optgroup>
        </select>
        {errors.puja && <p id="booking-puja-error" className="mt-2 text-base font-medium text-red-700">{errors.puja}</p>}
      </div>

      {pujaId === OTHER_PUJA_ID && (
        <div>
          <label htmlFor="booking-other-puja" className="mb-2 block text-lg font-semibold">
            {t.formOtherLabel} <span aria-hidden="true" className="text-red-700">*</span>
          </label>
          <input
            id="booking-other-puja"
            type="text"
            required
            maxLength={150}
            value={otherPuja}
            onChange={(e) => { setOtherPuja(e.target.value); clearError("other"); }}
            aria-invalid={!!errors.other}
            aria-describedby={errors.other ? "booking-other-error" : undefined}
            className={inputClass(!!errors.other)}
            placeholder={t.formOtherPlaceholder}
          />
          {errors.other && <p id="booking-other-error" className="mt-2 text-base font-medium text-red-700">{errors.other}</p>}
        </div>
      )}

      {/* Optional details */}
      <div>
        <label htmlFor="booking-description" className="mb-2 block text-lg font-semibold">
          {t.formDesc}
        </label>
        <textarea
          id="booking-description"
          rows={3}
          maxLength={2000}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className={inputClass(false)}
          placeholder={t.formDescPlaceholder}
        />
      </div>

      {/* Honeypot field: hidden from people and screen readers; bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="booking-website">Website</label>
        <input
          id="booking-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <p className="mb-3 rounded-lg bg-green-50 p-4 text-base font-medium text-green-900">
          {t.formWhatsAppNote}
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-3 rounded-full bg-green-700 px-8 py-4 text-xl font-bold text-white shadow transition hover:bg-green-800 disabled:cursor-wait disabled:opacity-70"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.13c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.24-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.11-1.48-1.11-2.83 0-1.34.7-2 .95-2.28.25-.27.54-.34.72-.34h.52c.17 0 .39-.06.61.47.24.55.79 1.9.86 2.04.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.33Z" />
          </svg>
          {isSubmitting ? t.sending : t.sendRequest}
        </button>
      </div>
    </form>
  );
}
