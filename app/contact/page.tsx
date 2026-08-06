"use client";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

export default function Contact() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-maroon)] mb-4 text-center">{t.contactTitle}</h1>
      <p className="text-center text-sm opacity-80 mb-12 max-w-xl mx-auto">{t.contactSubtitle}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
        <a href="https://wa.me/918109875171" className="bg-green-600 text-white rounded-lg p-6 text-center font-semibold hover:bg-green-700 transition">{t.whatsappUs}</a>
        <a href="tel:+918109875171" className="bg-[var(--color-maroon)] text-white rounded-lg p-6 text-center font-semibold hover:bg-[var(--color-maroon-dark)] transition">{t.callNow}</a>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-[var(--color-gold)]/20 p-8 mb-8">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-6">{t.formTitle}</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">{t.formName}</label>
            <input type="text" className="w-full border border-gray-300 rounded-md px-4 py-2" placeholder={t.formNamePlaceholder} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{t.formPhone}</label>
            <input type="tel" className="w-full border border-gray-300 rounded-md px-4 py-2" placeholder={t.formPhonePlaceholder} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{t.formPuja}</label>
            <input type="text" className="w-full border border-gray-300 rounded-md px-4 py-2" placeholder={t.formPujaPlaceholder} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">{t.formDesc}</label>
            <textarea className="w-full border border-gray-300 rounded-md px-4 py-2" rows={4} placeholder={t.formDescPlaceholder}></textarea>
          </div>
          <button type="submit" className="bg-[var(--color-maroon)] text-white px-8 py-3 rounded-full font-semibold hover:bg-[var(--color-maroon-dark)] transition">{t.sendRequest}</button>
        </form>
      </div>

      <div className="bg-[var(--color-cream)] rounded-lg border border-[var(--color-gold)]/30 p-6 text-center text-sm">
        <p className="font-semibold text-[var(--color-maroon)] mb-1">{t.templeName}</p>
        <p className="opacity-80">{t.templeAddress}</p>
      </div>
    </div>
  );
}