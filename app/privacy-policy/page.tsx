"use client";

import Link from "../components/LocaleLink";
import { PHONE_DISPLAY, PHONE_TEL } from "../../lib/site";
import { useLanguage } from "../context/LanguageContext";

export default function PrivacyPolicyPage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-[var(--color-maroon)] md:text-4xl">
          {isHi ? "गोपनीयता नीति" : "Privacy Policy"}
        </h1>
        <p className="mt-2 text-sm text-[var(--color-maroon)]/80">
          {isHi ? "अंतिम संशोधन: नवंबर 2026" : "Last Updated: November 2026"}
        </p>
      </div>

      <div className="space-y-6">
        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "1. प्रस्तावना" : "1. Introduction"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "यह नीति बताती है कि नलखेड़ा में आचार्य आशुतोष जोशी की स्वतंत्र सेवा पूछताछ की जानकारी का उपयोग कैसे करती है और वेबसाइट पर आने वालों के बारे में कौन सी जानकारी दर्ज होती है।"
              : "This policy explains how Acharya Aashutosh Joshi’s independent practice in Nalkheda uses enquiry information and how this website measures visits."}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "2. पूछताछ में दी गई जानकारी" : "2. Enquiry Information"}
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            <p>
              {isHi
                ? "पूछताछ फॉर्म में आपका नाम, मोबाइल नंबर और पूजा का विकल्प लिया जाता है। आप चाहें तो तारीख, भागीदारी का तरीका, शहर और अन्य विवरण भी दे सकते हैं।"
                : "The enquiry form asks for your name, mobile number and choice of puja. You may also provide a preferred date, how you wish to participate, your city and any other details you choose to share."}
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                {isHi
                  ? "फॉर्म भेजने पर वेबसाइट पूछताछ दर्ज करने की कोशिश करती है ताकि आचार्य आपसे संपर्क कर सकें। इसके बाद WhatsApp में इन्हीं विवरणों के साथ एक संदेश खुलता है, जिसे आप देखकर भेज सकते हैं।"
                  : "On submission, the site attempts to save the enquiry so the practice can follow up. It then opens WhatsApp with an enquiry message for you to review and send."}
              </li>
              <li>
                {isHi
                  ? "संकल्प, ज्योतिष परामर्श या प्रसाद भेजने की व्यवस्था के लिए आचार्य आपसे अलग से संबंधित विवरण पूछ सकते हैं।"
                  : "The practice may ask separately for details relevant to a sankalp, Jyotish consultation or agreed prasad delivery."}
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "3. पूछताछ की जानकारी का उपयोग" : "3. How Enquiry Information Is Used"}
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            <li>
              {isHi
                ? "आपकी पूछताछ का उत्तर देना और सहमत हवन तथा संकल्प की व्यवस्था करना।"
                : "Responding to your enquiry and arranging the agreed Hawan and sankalp."}
            </li>
            <li>
              {isHi
                ? "आपके अनुरोध के अनुसार ज्योतिष परामर्श या प्रसाद वितरण की सहमत व्यवस्था करना।"
                : "Arranging a requested Jyotish consultation or agreed delivery of prasad."}
            </li>
            <li>
              {isHi
                ? "फोन या WhatsApp पर पूजा का समय और भागीदारी की व्यवस्था बताना।"
                : "Discussing the puja schedule and participation arrangements by phone or WhatsApp."}
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "4. Google Analytics और कुकीज़" : "4. Google Analytics and Cookies"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "वेबसाइट उपयोग को समझने के लिए Google Analytics का टैग लोड करती है। Google देखे गए पृष्ठों के पते और शीर्षक, आपको यहाँ लाने वाले पृष्ठ का पता, भाषा और ब्राउज़र या डिवाइस की जानकारी दर्ज कर सकता है। अलग-अलग ब्राउज़र और विज़िट की पहचान के लिए Google Analytics कुकीज़ का उपयोग कर सकता है।"
              : "The site loads a Google Analytics tag to understand how people use the website. Google may collect the URLs and titles of pages viewed, referring URLs, language, and browser or device information. Google Analytics may use cookies to distinguish browsers and visits."}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "पूछताछ फॉर्म का कोड आपके नाम, फोन नंबर या फॉर्म के अन्य विवरण Google Analytics को नहीं भेजता।"
              : "The enquiry form does not pass your name, phone number or other form fields to the Google Analytics tag."}
          </p>
          <a href="https://support.google.com/analytics/answer/11593727" className="mt-3 inline-block text-sm font-semibold text-kumkum underline">
            {isHi ? "Google Analytics कौन सी जानकारी एकत्र करता है" : "What Google Analytics collects"}
          </a>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "5. गोपनीयता संबंधी संपर्क" : "5. Privacy Contact"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "यदि आपकी गोपनीयता अथवा डेटा के संबंध में कोई प्रश्न या अनुरोध है, तो आप सीधे संपर्क कर सकते हैं:"
              : "If you have any questions, clarifications, or requests concerning this Privacy Policy, please contact us directly:"}
          </p>
          <div className="mt-4 rounded-lg bg-[var(--color-cream)] p-4 text-sm text-[var(--color-maroon)]">
            <p className="font-semibold">{isHi ? "आचार्य आशुतोष जोशी" : "Acharya Aashutosh Joshi"}</p>
            <p>{isHi ? "नलखेड़ा, आगर मालवा, मध्य प्रदेश" : "Nalkheda, Agar Malwa, Madhya Pradesh"}</p>
            <p className="mt-1">
              <strong>{isHi ? "फोन / WhatsApp" : "Phone / WhatsApp"}</strong>{" "}
              <a href={`tel:${PHONE_TEL}`} className="underline">{PHONE_DISPLAY}</a>
            </p>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-[var(--color-gold)] px-8 py-3 text-sm font-semibold text-white shadow transition hover:bg-[var(--color-gold-light)]"
          >
            {isHi ? "पूजा या परामर्श हेतु संपर्क करें" : "Contact for Puja or Consultation"}
          </Link>
        </div>
      </div>
    </div>
  );
}

