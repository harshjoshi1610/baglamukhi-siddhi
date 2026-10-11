
"use client";

import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { useState } from "react";
import type { FormEvent } from "react";

export default function Contact() {
  const { lang } = useLanguage();
  const t = translations[lang];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [puja, setPuja] = useState("");
  const [desc, setDesc] = useState("");
  const [otherPuja, setOtherPuja] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isHindi = lang === "hi";
  const isOtherSelected = puja === t.formPujaOther;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!name.trim() || !phone.trim() || !puja) {
      alert(
        isHindi
          ? "कृपया अपना नाम, फ़ोन नंबर और पूजा चुनें।"
          : "Please enter your name and phone number and select a puja."
      );
      return;
    }

    // Allow a 10-digit Indian mobile number, optionally prefixed with +91.
    const normalizedPhone = phone.replace(/[\s-]/g, "");
    const indianMobile = /^(?:\+91)?[6-9]\d{9}$/;

    if (!indianMobile.test(normalizedPhone)) {
      alert(
        isHindi
          ? "कृपया सही मोबाइल नंबर दर्ज करें।"
          : "Please enter a valid mobile number."
      );
      return;
    }

    if (isOtherSelected && !otherPuja.trim()) {
      alert(
        isHindi
          ? "कृपया अपनी पूजा या आवश्यकता बताएं।"
          : "Please describe your puja or requirement."
      );
      return;
    }

    const selectedPuja = isOtherSelected
      ? otherPuja.trim()
      : puja;

    const message = isHindi
      ? `नमस्ते पंडित जी, मेरा नाम ${name.trim()} है।
मुझे ${selectedPuja} के लिए बुकिंग करनी है।
मेरा फ़ोन नंबर: ${phone.trim()}
मेरी आवश्यकता: ${desc.trim() || "अभी कोई अतिरिक्त जानकारी नहीं"}`
      : `Namaste Pandit Ji, my name is ${name.trim()}.
I would like to book ${selectedPuja}.
My phone number: ${phone.trim()}
My requirement: ${desc.trim() || "No additional details provided."}`;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/havan-bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          pujaType: selectedPuja,
          description: desc.trim(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        console.error("Booking API failed:", errorData);

        alert(
          isHindi
            ? "आपकी inquiry database में save नहीं हुई। कृपया दोबारा कोशिश करें।"
            : "Your inquiry could not be saved. Please try again."
        );
        return;
      }

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl =
        `https://wa.me/918109875171?text=${encodedMessage}`;

      window.location.assign(whatsappUrl);
    } catch (error) {
      console.error("Booking submission failed:", error);

      alert(
        isHindi
          ? "कुछ समस्या आई। कृपया दोबारा कोशिश करें।"
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="mb-4 text-center text-3xl font-bold text-[var(--color-maroon)] md:text-4xl">
        {t.contactTitle}
      </h1>

      <p className="mx-auto mb-12 max-w-xl text-center text-sm opacity-80">
        {t.contactSubtitle}
      </p>

      {/* Contact Options */}
      <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-2">
        <a
          href="https://wa.me/918109875171"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-green-600 p-6 text-center font-semibold text-white transition hover:bg-green-700"
        >
          {t.whatsappUs}
        </a>

        <a
          href="tel:+918109875171"
          className="rounded-lg bg-[var(--color-maroon)] p-6 text-center font-semibold text-white transition hover:bg-[var(--color-maroon-dark)]"
        >
          {t.callNow}
        </a>
      </div>

      {/* Booking Form */}
      <div className="mb-8 rounded-lg border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="mb-6 text-xl font-bold text-[var(--color-maroon)]">
          {t.formTitle}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label
              htmlFor="booking-name"
              className="mb-1 block text-sm font-medium"
            >
              {t.formName} *
            </label>

            <input
              id="booking-name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-[var(--color-gold)]"
              placeholder={t.formNamePlaceholder}
            />
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="booking-phone"
              className="mb-1 block text-sm font-medium"
            >
              {t.formPhone} *
            </label>

            <input
              id="booking-phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={13}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-[var(--color-gold)]"
              placeholder={t.formPhonePlaceholder}
            />
          </div>

          {/* Puja Dropdown */}
          <div>
            <label
              htmlFor="booking-puja"
              className="mb-1 block text-sm font-medium"
            >
              {t.formPuja} *
            </label>

            <select
              id="booking-puja"
              required
              value={puja}
              onChange={(e) => {
                setPuja(e.target.value);
                setOtherPuja("");
              }}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[var(--color-gold)]"
            >
              <option value="" disabled>
                {t.formPujaPlaceholder}
              </option>

              {t.formPujaOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Other Requirement */}
          {isOtherSelected && (
            <div>
              <label
                htmlFor="booking-other-puja"
                className="mb-1 block text-sm font-medium"
              >
                {isHindi
                  ? "अपनी पूजा या आवश्यकता बताएं *"
                  : "Describe your puja or requirement *"}
              </label>

              <input
                id="booking-other-puja"
                type="text"
                required
                maxLength={200}
                value={otherPuja}
                onChange={(e) => setOtherPuja(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-[var(--color-gold)]"
                placeholder={
                  isHindi
                    ? "अपनी आवश्यकता लिखें"
                    : "Enter your requirement"
                }
              />
            </div>
          )}

          {/* Additional Details */}
          <div>
            <label
              htmlFor="booking-description"
              className="mb-1 block text-sm font-medium"
            >
              {t.formDesc}
            </label>

            <textarea
              id="booking-description"
              rows={4}
              maxLength={2000}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-[var(--color-gold)]"
              placeholder={t.formDescPlaceholder}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full bg-[var(--color-maroon)] px-8 py-3 font-semibold text-white transition hover:bg-[var(--color-maroon-dark)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting
              ? isHindi
                ? "कृपया प्रतीक्षा करें..."
                : "Please wait..."
              : t.sendRequest}
          </button>
        </form>
      </div>

      {/* Temple Address */}
      <div className="rounded-lg border border-[var(--color-gold)]/30 bg-[var(--color-cream)] p-6 text-center text-sm">
        <p className="mb-1 font-semibold text-[var(--color-maroon)]">
          {t.templeName}
        </p>

        <p className="opacity-80">{t.templeAddress}</p>
      </div>
    </div>
  );
}
