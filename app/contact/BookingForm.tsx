"use client";

import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { OTHER_PUJA_ID, PUJA_MODES, findPuja, findMode, type Puja, type PujaModeId } from "../../lib/pujas";
import { normalizePhoneNumber } from "../../lib/phone";
import { MAX_BOOKING_DAYS_AHEAD, isIsoDate, todayInIndia } from "../../lib/dates";

function isValidPreferredDate(value: string): boolean {
  return isIsoDate(value) && value >= todayInIndia() && value <= todayInIndia(MAX_BOOKING_DAYS_AHEAD);
}
import { whatsappLink } from "../../lib/site";
import WhatsAppIcon from "../components/WhatsAppIcon";
import Link from "../components/LocaleLink";

type Field = "name" | "phone" | "puja" | "other" | "date";
type Errors = Partial<Record<Field, string>>;

const FIELD_IDS: Record<Field, string> = {
  name: "booking-name",
  phone: "booking-phone",
  puja: "booking-puja",
  other: "booking-other-puja",
  date: "booking-date",
};

const inputBase =
  "w-full rounded-xl border-2 bg-white px-4 py-3.5 text-lg text-ink outline-none transition-colors placeholder:text-ink-soft/60 focus:border-kumkum";

function inputClass(hasError: boolean) {
  return `${inputBase} ${hasError ? "border-red-700 bg-red-50" : "border-ink-soft/50"}`;
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return <p id={id} className="mt-2 text-base font-semibold text-red-800">{children}</p>;
}

function Choice({ name, value, checked, onChange, children }: { name: string; value: string; checked: boolean; onChange: () => void; children: ReactNode }) {
  return (
    <label className="choice block cursor-pointer">
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span className="flex min-h-14 items-center gap-3 rounded-xl border-2 border-ink-soft/40 bg-white/70 px-4 py-3 text-lg">
        <span className="dot" aria-hidden="true" />
        {children}
      </span>
    </label>
  );
}

export default function BookingForm({ pujas, initialPujaId = "" }: { pujas: Puja[]; initialPujaId?: string }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pujaId, setPujaId] = useState(findPuja(initialPujaId, pujas) ? initialPujaId : "");
  const [otherPuja, setOtherPuja] = useState("");
  const [whenMode, setWhenMode] = useState<"suggest" | "date">("suggest");
  const [preferredDate, setPreferredDate] = useState("");
  const [mode, setMode] = useState<PujaModeId | "">("");
  const [city, setCity] = useState("");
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
    date: t.errDate,
  };

  function validate(): Field[] {
    const invalid: Field[] = [];
    if (!name.trim()) invalid.push("name");
    if (!normalizePhoneNumber(phone)) invalid.push("phone");
    if (!findPuja(pujaId, pujas)) invalid.push("puja");
    if (pujaId === OTHER_PUJA_ID && !otherPuja.trim()) invalid.push("other");
    if (whenMode === "date" && !isValidPreferredDate(preferredDate)) invalid.push("date");
    return invalid;
  }

  function showErrors(fields: Field[]) {
    setErrors(Object.fromEntries(fields.map((f) => [f, errorText[f]])) as Errors);
    // Move the cursor to the first field that needs fixing.
    window.setTimeout(() => {
      const el = document.getElementById(FIELD_IDS[fields[0]]);
      el?.focus();
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 0);
  }

  function clearError(field: Field) {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function formatDate(value: string) {
    return new Date(`${value}T12:00:00`).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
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

    const puja = findPuja(pujaId, pujas)!;
    const cleanName = name.trim();
    const cleanPhone = normalizePhoneNumber(phone)!;
    const cleanCity = city.trim();
    const cleanDesc = desc.trim();
    const dateValue = whenMode === "date" ? preferredDate : "";
    const pujaLabel = puja.id === OTHER_PUJA_ID ? otherPuja.trim() : puja[lang].name;

    const lines = [
      t.waHello,
      t.waIntro,
      "",
      `${t.waName}: ${cleanName}`,
      `${t.waPuja}: ${pujaLabel}`,
      `${t.waPhone}: ${cleanPhone}`,
      `${t.waDate}: ${dateValue ? formatDate(dateValue) : t.waMuhurat}`,
    ];
    const chosenMode = findMode(mode);
    if (chosenMode) lines.push(`${t.waMode}: ${chosenMode[lang]}`);
    if (cleanCity) lines.push(`${t.waCity}: ${cleanCity}`);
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
          preferredDate: dateValue,
          mode,
          city: cleanCity,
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

  const groups = [
    { label: t.formPujaGroupMain, items: pujas.filter((p) => p.group === "main") },
    { label: t.formPujaGroupPurpose, items: pujas.filter((p) => p.group === "purpose") },
    { label: t.formPujaGroupOther, items: pujas.filter((p) => p.group === "other") },
  ];
  const hasErrors = Object.values(errors).some(Boolean);
  const stepBadge = "mr-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-kumkum font-display text-xl text-haldi align-middle";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      {hasErrors && (
        <p role="alert" className="rounded-xl border-2 border-red-700 bg-red-50 p-4 text-lg font-semibold text-red-800">
          {t.errFix}
        </p>
      )}

      {/* 1. Name */}
      <div>
        <label htmlFor="booking-name" className="mb-2 block text-xl font-semibold">
          <span className={stepBadge} aria-hidden="true">1</span>
          {t.formName}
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
        <ErrorText id="booking-name-error">{errors.name}</ErrorText>
      </div>

      {/* 2. Phone */}
      <div>
        <label htmlFor="booking-phone" className="mb-2 block text-xl font-semibold">
          <span className={stepBadge} aria-hidden="true">2</span>
          {t.formPhone}
        </label>
        <input
          id="booking-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          maxLength={25}
          value={phone}
          onChange={(e) => { setPhone(e.target.value); clearError("phone"); }}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "booking-phone-error" : "booking-phone-hint"}
          className={inputClass(!!errors.phone)}
          placeholder={t.formPhonePlaceholder}
        />
        {errors.phone ? (
          <ErrorText id="booking-phone-error">{errors.phone}</ErrorText>
        ) : (
          <p id="booking-phone-hint" className="mt-2 text-base text-ink-soft">{t.formPhoneHint}</p>
        )}
      </div>

      {/* 3. Puja */}
      <div>
        <label htmlFor="booking-puja" className="mb-2 block text-xl font-semibold">
          <span className={stepBadge} aria-hidden="true">3</span>
          {t.formPuja}
        </label>
        <select
          id="booking-puja"
          required
          value={pujaId}
          onChange={(e) => { setPujaId(e.target.value); setOtherPuja(""); clearError("puja"); clearError("other"); }}
          aria-invalid={!!errors.puja}
          aria-describedby={errors.puja ? "booking-puja-error" : undefined}
          className={`${inputClass(!!errors.puja)} select-arrow`}
        >
          <option value="" disabled>{t.formPujaPlaceholder}</option>
          {groups.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.items.map((p) => <option key={p.id} value={p.id}>{p[lang].name}</option>)}
            </optgroup>
          ))}
        </select>
        <ErrorText id="booking-puja-error">{errors.puja}</ErrorText>
      </div>

      {pujaId === OTHER_PUJA_ID && (
        <div>
          <label htmlFor="booking-other-puja" className="mb-2 block text-xl font-semibold">{t.formOtherLabel}</label>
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
          <ErrorText id="booking-other-error">{errors.other}</ErrorText>
        </div>
      )}

      {/* Optional details */}
      <fieldset className="space-y-6 rounded-2xl border-2 border-dashed border-haldi-deep/60 bg-haldi-soft/60 p-5 sm:p-6">
        <legend className="px-2 font-display text-2xl text-kumkum">{t.formOptionalTitle}</legend>
        <p className="-mt-2 text-base text-ink-soft">{t.formOptionalHint}</p>

        <div role="radiogroup" aria-labelledby="booking-when-label">
          <p id="booking-when-label" className="mb-3 text-lg font-semibold">{t.formWhen}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Choice name="when" value="suggest" checked={whenMode === "suggest"} onChange={() => { setWhenMode("suggest"); clearError("date"); }}>
              {t.formWhenSuggest}
            </Choice>
            <Choice name="when" value="date" checked={whenMode === "date"} onChange={() => setWhenMode("date")}>
              {t.formWhenDate}
            </Choice>
          </div>
          {whenMode === "date" && (
            <div className="mt-4">
              <label htmlFor="booking-date" className="mb-2 block text-lg font-semibold">{t.formDateLabel}</label>
              <input
                id="booking-date"
                type="date"
                value={preferredDate}
                // Set the earliest date only in the browser, so the page's
                // pre-built HTML never carries a stale date.
                onFocus={(e) => { e.currentTarget.min = todayInIndia(); }}
                onChange={(e) => { setPreferredDate(e.target.value); clearError("date"); }}
                aria-invalid={!!errors.date}
                aria-describedby={errors.date ? "booking-date-error" : undefined}
                className={`${inputClass(!!errors.date)} sm:max-w-xs`}
              />
              <ErrorText id="booking-date-error">{errors.date}</ErrorText>
            </div>
          )}
        </div>

        <div role="radiogroup" aria-labelledby="booking-mode-label">
          <p id="booking-mode-label" className="mb-3 text-lg font-semibold">{t.formMode}</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {PUJA_MODES.map((option) => (
              <Choice key={option.id} name="mode" value={option.id} checked={mode === option.id} onChange={() => setMode(option.id)}>
                {option[lang]}
              </Choice>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="booking-city" className="mb-2 block text-lg font-semibold">{t.formCity}</label>
          <input
            id="booking-city"
            type="text"
            autoComplete="address-level2"
            maxLength={80}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={`${inputClass(false)} sm:max-w-sm`}
            placeholder={t.formCityPlaceholder}
          />
        </div>

        <div>
          <label htmlFor="booking-description" className="mb-2 block text-lg font-semibold">{t.formDesc}</label>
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
      </fieldset>

      {/* Honeypot field: hidden from people and screen readers; bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="booking-website">Website</label>
        <input id="booking-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <p className="text-center text-sm text-ink-soft">
        <Link href="/privacy-policy" className="font-semibold text-kumkum underline underline-offset-4 hover:text-kumkum-deep">
          {t.privacyPolicyLink}
        </Link>
      </p>

      <div>
        <p className="mb-4 flex items-start gap-3 rounded-xl bg-leaf/10 p-4 text-lg font-medium text-leaf-deep">
          <WhatsAppIcon size={26} className="mt-0.5 shrink-0" />
          {t.formWhatsAppNote}
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-leaf px-8 text-2xl font-bold text-page shadow-[0_4px_0_var(--color-leaf-deep)] transition-transform hover:bg-leaf-deep active:translate-y-1 active:shadow-none disabled:cursor-wait disabled:opacity-70"
        >
          <WhatsAppIcon size={30} />
          {isSubmitting ? t.sending : t.sendRequest}
        </button>
      </div>
    </form>
  );
}