"use client";

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

export default function TermsAndConditionsPage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-[var(--color-maroon)] md:text-4xl">
          {isHi ? "नियम एवं शर्तें" : "Terms & Conditions"}
        </h1>
        <p className="mt-2 text-sm text-[var(--color-maroon)]/80">
          {isHi ? "अंतिम संशोधन: नवंबर 2026" : "Last Updated: November 2026"}
        </p>
      </div>

      <div className="space-y-6">
        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "1. स्वीकृति एवं नियम (Acceptance of Terms)" : "1. Acceptance of Terms"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "माँ बगलामुखी सिद्धि (आचार्य आशुतोष जोशी, नलखेड़ा सिद्ध पीठ) की वेबसाइट का उपयोग करने अथवा हवन, पूजा या ज्योतिष परामर्श सेवा बुक करने पर आप इन नियमों एवं शर्तों से बंधे होने की सहमति देते हैं। कृपया सेवाओं का लाभ लेने से पूर्व इन्हें ध्यानपूर्वक पढ़ें।"
              : "By accessing this website, requesting a consultation, or booking a Hawan/Puja ceremony performed by Pandit Aashutosh Joshi at Maa Baglamukhi Siddhi Peeth, Nalkheda, you acknowledge and agree to abide by these Terms and Conditions."}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "2. वैदिक अनुष्ठान एवं संकल्प (Vedic Rituals & Sankalpa)" : "2. Vedic Rituals & Sankalpa"}
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            <li>
              {isHi
                ? "सभी हवन, जप और अनुष्ठान नलखेड़ा स्थित माँ बगलामुखी सिद्ध पीठ में वैदिक एवं शास्त्रीय मर्यादाओं के अनुसार योग्य आचार्यों द्वारा संपन्न कराए जाते हैं।"
                : "All Hawan, Japa, and Anushthan rituals are conducted at the sacred Maa Baglamukhi Siddha Peeth in Nalkheda strictly adhering to Sanatan Dharma shastras and Vedic traditions."}
            </li>
            <li>
              {isHi
                ? "यजमान को अपने संकल्प हेतु सही नाम, गोत्र, जन्म विवरण एवं उद्देश्य उपलब्ध कराना अनिवार्य है ताकि संकल्प विधि पूर्ण रूप से सही हो।"
                : "Devotees are responsible for providing accurate personal details (Name, Gotra, date/time/place of birth, and intention) to ensure authentic Sankalpa."}
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "3. ऑनलाइन लाइव संकल्प (Live Video Sankalp)" : "3. Live Video Sankalp & Attendance"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "जो भक्त नलखेड़ा स्वयं नहीं आ पाते, उनके लिए निर्धारित समय पर व्हाट्सएप वीडियो कॉल के माध्यम से लाइव संकल्प कराया जाता है। भक्तों से अनुरोध है कि वे संकल्प के समय शांत एवं पवित्र वातावरण में उपस्थित रहें।"
              : "For devotees unable to attend in person at Nalkheda, a live video Sankalp is conducted via WhatsApp or video call. Devotees are requested to be present on time in a serene and devotional environment during the scheduled call."}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "4. प्रसाद वितरण नीति (Prasad Delivery Policy)" : "4. Prasad Delivery Policy"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "हवन अनुष्ठान की समाप्ति पर अभिमंत्रित प्रसाद (भस्म, रक्षा सूत्र, सूखा मेवा आदि) डाक अथवा कूरियर द्वारा भेजा जाता है। डाक विभाग अथवा कूरियर की स्थानीय परिस्थितियों के आधार पर डिलीवरी में 5 से 10 कार्यदिवस लग सकते हैं। पार्सल प्रेषित होने पर ट्रैकिंग विवरण साझा किया जाता है।"
              : "Energized prasad (sacred ash, holy thread, dry fruits, and blessings) is dispatched via India Post or reputed couriers following completion of the rituals. Standard delivery generally takes 5 to 10 business days depending on location. Tracking details are provided upon dispatch."}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "5. पूजा सामग्री एवं समय पुनर्निर्धारण (Rescheduling & Samagri)" : "5. Rescheduling & Puja Samagri"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "प्रत्येक हवन के लिए शुद्ध हवन सामग्री, जड़ी-बूटियां, गाय का घी एवं पुष्प पहले से विशेष रूप से एकत्रित किए जाते हैं। किसी आकस्मिक कारणवश यदि समय बदलना हो, तो कृपया कम से कम 24 घंटे पूर्व सूचित करें ताकि समय को पुनः निर्धारित किया जा सके।"
              : "Dedicated Vedic puja samagri (pure cow ghee, sacred herbs, samidha, and flowers) is procured specifically for each scheduled hawan. If a devotee requires rescheduling, please provide at least 24 hours prior notice to accommodate a new auspicious muhurat."}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "6. आध्यात्मिक एवं धार्मिक प्रकटीकरण (Spiritual Nature & Faith)" : "6. Spiritual Faith & Astrological Disclaimer"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "हवन, पूजा एवं ज्योतिषीय परामर्श पूर्णतः सनातन हिंदू धर्म की प्राचीन परंपराओं, आस्था एवं शास्त्रों पर आधारित हैं। आध्यात्मिक फल देवी कृपा, व्यक्तिगत श्रद्धा और कर्मों पर निर्भर करते हैं; किसी भी प्रकार के चमत्कार या अवास्तविक परिणाम का दावा नहीं किया जाता।"
              : "Vedic Hawan ceremonies, prayers, and Jyotish consultations are spiritual practices rooted in ancient Hindu tradition and individual faith. Spiritual benefits and outcomes are subject to divine grace, individual karma, and devotion; no superstitious or guaranteed claims are made."}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "7. क्षेत्राधिकार (Governing Law & Jurisdiction)" : "7. Governing Law & Jurisdiction"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "ये नियम एवं शर्तें भारत के कानूनों के अधीन हैं। किसी भी विवाद की स्थिति में न्यायिक क्षेत्राधिकार आगर मालवा / उज्जैन (मध्य प्रदेश) न्यायालय होगा।"
              : "These Terms and Conditions are governed by the laws of India. Any legal dispute or claim arising out of services shall be subject to the exclusive jurisdiction of the competent courts in Agar Malwa / Ujjain, Madhya Pradesh."}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "8. संपर्क सूत्र (Contact Information)" : "8. Contact Information"}
          </h2>
          <div className="rounded-lg bg-[var(--color-cream)] p-4 text-sm text-[var(--color-maroon)]">
            <p className="font-semibold">Pandit Aashutosh Joshi (Maa Baglamukhi Siddhi)</p>
            <p>Chapiheda Road, Nalkheda, Agar Malwa, Madhya Pradesh — 465445</p>
            <p className="mt-1">
              <strong>Phone / WhatsApp:</strong> +91 8109875171
            </p>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-[var(--color-gold)] px-8 py-3 text-sm font-semibold text-white shadow transition hover:bg-[var(--color-gold-light)]"
          >
            {isHi ? "हवन या परामर्श बुक करें" : "Book Hawan or Consultation"}
          </Link>
        </div>
      </div>
    </div>
  );
}

