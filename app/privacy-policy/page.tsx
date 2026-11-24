"use client";

import Link from "next/link";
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
            {isHi ? "1. प्रस्तावना (Introduction)" : "1. Introduction"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "माँ बगलामुखी सिद्धि (पंडित आशुतोष जोशी, नलखेड़ा सिद्ध पीठ) में हम अपने सभी भक्तों और यजमानों की व्यक्तिगत एवं आध्यात्मिक गोपनीयता का पूर्ण सम्मान करते हैं। यह नीति स्पष्ट करती है कि जब आप हमारी वेबसाइट, व्हाट्सएप अथवा फ़ोन के माध्यम से हवन, पूजा अथवा ज्योतिष परामर्श की सेवा लेते हैं, तो आपकी जानकारी किस प्रकार सुरक्षित रखी जाती है।"
              : "At Maa Baglamukhi Siddhi (Pandit Aashutosh Joshi, Nalkheda Siddha Peeth), we are deeply committed to safeguarding the privacy and sanctity of our devotees' personal and spiritual details. This Privacy Policy outlines our transparent practices regarding the collection, handling, and protection of information provided when booking Hawan, Puja, or Vedic astrology consultations."}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "2. एकत्रित की जाने वाली जानकारी (Information We Collect)" : "2. Information We Collect"}
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            <p>
              {isHi
                ? "वैदिक अनुष्ठान और संकल्प की प्रामाणिकता हेतु हम केवल आवश्यक विवरण एकत्र करते हैं:"
                : "To ensure the authenticity and spiritual efficacy of Vedic rituals and Sankalpa, we collect only the necessary details:"}
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>{isHi ? "संकल्प विवरण:" : "Sankalpa & Spiritual Details:"}</strong>{" "}
                {isHi
                  ? "यजमान का पूरा नाम, पिता अथवा पति का नाम, गोत्र, जन्म विवरण (तिथि, समय व स्थान) तथा पूजा का विशिष्ट संकल्प/उद्देश्य।"
                  : "Full name, father's or husband's name, Gotra, birth details (date, time, birthplace), and specific intention (sankalpa) for the hawan."}
              </li>
              <li>
                <strong>{isHi ? "संपर्क विवरण:" : "Contact Information:"}</strong>{" "}
                {isHi
                  ? "मोबाइल नंबर, व्हाट्सएप नंबर एवं ईमेल पता (लाइव संकल्प वीडियो कॉल और समय निर्धारण हेतु)।"
                  : "Mobile phone number, WhatsApp number, and email address (for scheduling live video sankalp and coordination)."}
              </li>
              <li>
                <strong>{isHi ? "प्रसाद वितरण पता:" : "Prasad Delivery Address:"}</strong>{" "}
                {isHi
                  ? "हवन संपन्न होने के उपरांत अभिमंत्रित प्रसाद, भस्म व रक्षा सूत्र भेजने हेतु डाक पता एवं पिन कोड।"
                  : "Postal shipping address and pincode for dispatching the energized Hawan prasad, sacred bhasma, and Raksha Sutra."}
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "3. जानकारी का उपयोग (How We Use Your Information)" : "3. How We Use Your Information"}
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            <li>
              {isHi
                ? "नलखेड़ा सिद्ध पीठ में आपके नाम और गोत्र से प्रामाणिक वैदिक हवन और आहुतियां संपन्न करना।"
                : "Performing authentic Vedic rituals, Ahutis, and live Sankalpa in your name and Gotra at Nalkheda Siddha Peeth."}
            </li>
            <li>
              {isHi
                ? "पंडित जी द्वारा आपकी जन्म कुंडली का सूक्ष्म विश्लेषण कर उचित उपाय व समाधान का मार्गदर्शन देना।"
                : "Personalized astrological Kundali analysis and remedy recommendation by Pandit Aashutosh Joshi."}
            </li>
            <li>
              {isHi
                ? "हवन का अभिमंत्रित प्रसाद स्पीड पोस्ट अथवा कूरियर द्वारा आपके घर तक पहुंचाना।"
                : "Packing and dispatching consecrated Prasad securely to your residential address."}
            </li>
            <li>
              {isHi
                ? "व्हाट्सएप अथवा कॉल द्वारा पूजा की समय सारिणी, वीडियो लिंक एवं पावती साझा करना।"
                : "Sharing puja schedule, live video call links, and service updates via WhatsApp or phone call."}
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "4. गोपनीयता एवं डेटा सुरक्षा (Data Confidentiality)" : "4. Data Confidentiality & Security"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "आपकी पारिवारिक, व्यक्तिगत और कुंडली संबंधी जानकारी अत्यंत पवित्र और गोपनीय रखी जाती है। हम किसी भी तीसरे पक्ष के विपणक या विज्ञापनदाताओं को आपका डेटा न तो बेचते हैं और न ही किराए पर देते हैं। आपकी जानकारी केवल मंदिर के आचार्य और अधिकृत सेवा दल तक ही सीमित रहती है।"
              : "Your family, personal, and astrological information is treated with highest spiritual sanctity and strict confidentiality. We never sell, rent, trade, or distribute your personal details to any third-party advertisers or marketing agencies. Access is restricted strictly to Pandit Aashutosh Joshi and authorized temple assistants."}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "5. डाक एवं कूरियर साझेदार (Postal & Courier Services)" : "5. Postal & Delivery Partners"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "हवन का प्रसाद भेजने के लिए केवल आवश्यक विवरण (नाम, पता व फ़ोन नंबर) भारतीय डाक (India Post) अथवा प्रतिष्ठित कूरियर सेवा को प्रदान किया जाता है ताकि पार्सल सुरक्षित रूप से आपके पास पहुंचे।"
              : "To ensure safe dispatch of energized prasad, only the necessary delivery details (name, postal address, and contact number) are shared with India Post or authorized courier partners exclusively for shipment fulfillment."}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-gold)]/20 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-[var(--color-maroon)]">
            {isHi ? "6. संपर्क एवं शिकायत निवारण (Contact & Grievances)" : "6. Contact & Grievances"}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text)] opacity-90">
            {isHi
              ? "यदि आपकी गोपनीयता अथवा डेटा के संबंध में कोई प्रश्न या अनुरोध है, तो आप सीधे संपर्क कर सकते हैं:"
              : "If you have any questions, clarifications, or requests concerning this Privacy Policy, please contact us directly:"}
          </p>
          <div className="mt-4 rounded-lg bg-[var(--color-cream)] p-4 text-sm text-[var(--color-maroon)]">
            <p className="font-semibold">Pandit Aashutosh Joshi (Maa Baglamukhi Siddhi)</p>
            <p>Chapiheda Road, Nalkheda, Agar Malwa District, Madhya Pradesh — 465445</p>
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
            {isHi ? "पूजा या परामर्श हेतु संपर्क करें" : "Contact for Puja or Consultation"}
          </Link>
        </div>
      </div>
    </div>
  );
}

