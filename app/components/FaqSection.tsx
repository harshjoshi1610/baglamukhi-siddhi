"use client";

import { useLanguage } from "../context/LanguageContext";

interface FAQItem {
  q: string;
  a: string;
}

const FAQ_DATA: Record<"en" | "hi", { title: string; subtitle: string; items: FAQItem[] }> = {
  en: {
    title: "Frequently Asked Questions",
    subtitle: "Everything you need to know about Maa Baglamukhi Hawan, online rituals, and booking at Nalkheda Siddha Peeth.",
    items: [
      {
        q: "What is Maa Baglamukhi Hawan performed for?",
        a: "Maa Baglamukhi Hawan is an authentic Vedic fire ritual performed for victory over adversaries, resolution of prolonged legal cases and court disputes, nullification of negative energies and evil eye, overcoming career or business hurdles, and attaining overall protection and peace of mind.",
      },
      {
        q: "Can I participate in the Hawan online if I cannot visit Nalkheda?",
        a: "Yes. For devotees who cannot travel to the Nalkheda Siddha Peeth in person, Pandit Aashutosh Joshi conducts a live video Sankalp via WhatsApp or video call. All Hawan rituals and offerings are then performed strictly in your name and Gotra.",
      },
      {
        q: "How will I receive the sacred Hawan Prasad?",
        a: "Once the Hawan is completed, the energized prasad—including holy ash (bhasma/vibhuti), energized Raksha Sutra, dry fruits, and a blessed souvenir—is carefully packed and dispatched to your postal address via tracked speed post or courier worldwide.",
      },
      {
        q: "What information is required to book a Hawan?",
        a: "To perform the ritual and Sankalp accurately, you need to provide the devotee's full name, father's/husband's name, Gotra, birth details (date, time, and birthplace), and the specific intention or problem for which the hawan is requested.",
      },
      {
        q: "How long does the Hawan ritual take?",
        a: "Depending on the selected puja (such as standard Hawan, Shatru Vinashak Hawan, or complete Anushthan), the ceremony typically takes between 2 to 4 hours, strictly adhering to Vedic and Tantric traditions.",
      },
      {
        q: "How can I consult with Pandit Aashutosh Joshi before booking?",
        a: "You can submit an inquiry through our Contact page or connect directly via WhatsApp or phone. Acharya Aashutosh Joshi personally analyzes your horoscope and recommends the most appropriate rituals and remedies.",
      },
    ],
  },
  hi: {
    title: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
    subtitle: "माँ बगलामुखी हवन, ऑनलाइन अनुष्ठान और नलखेड़ा सिद्ध पीठ बुकिंग से जुड़ी संपूर्ण जानकारी।",
    items: [
      {
        q: "माँ बगलामुखी हवन किस प्रयोजन के लिए किया जाता है?",
        a: "माँ बगलामुखी हवन एक प्रामाणिक वैदिक अनुष्ठान है जो शत्रुओं पर विजय, कोर्ट केस व कानूनी मामलों में सफलता, नकारात्मक ऊर्जा व नजर दोष निवारण, व्यापार-करियर की बाधाएं दूर करने और जीवन में सुख-शांति व सुरक्षा की प्राप्ति के लिए किया जाता है।",
      },
      {
        q: "यदि मैं नलखेड़ा नहीं आ सकता, तो क्या ऑनलाइन हवन में भाग ले सकता हूँ?",
        a: "हाँ, जो भक्त स्वयं नलखेड़ा सिद्ध पीठ नहीं आ सकते, उनके लिए पंडित आशुतोष जोशी जी द्वारा वीडियो कॉल या व्हाट्सएप पर लाइव संकल्प कराया जाता है। इसके उपरांत आपके नाम और गोत्र से संपूर्ण विधि-विधान पूर्वक हवन संपन्न होता है।",
      },
      {
        q: "हवन का पवित्र प्रसाद मुझे कैसे प्राप्त होगा?",
        a: "हवन संपन्न होने के पश्चात अभिमंत्रित प्रसाद—जिसमें पवित्र भस्म (विभूति), रक्षा सूत्र, सूखा मेवा और माँ का आशीर्वाद स्वरूप रक्षा प्रतीक शामिल होता है—सुरक्षित रूप से आपके पते पर स्पीड पोस्ट या कूरियर द्वारा भेजा जाता है।",
      },
      {
        q: "हवन बुक करने के लिए कौन-सी जानकारी आवश्यक है?",
        a: "हवन संकल्प के लिए मुख्य यजमान का पूरा नाम, पिता या पति का नाम, गोत्र, जन्म विवरण (तिथि, समय व स्थान), तथा जिस विशेष समस्या या मनोकामना के लिए हवन कराया जा रहा है, वह विवरण आवश्यक होता है।",
      },
      {
        q: "हवन अनुष्ठान में कितना समय लगता है?",
        a: "चयनित पूजा के अनुसार (जैसे सामान्य हवन, शत्रु विनाशक हवन, अथवा विशेष अनुष्ठान), यह अनुष्ठान सामान्यतः 2 से 4 घंटे का समय लेता है, जो शास्त्रीय वैदिक एवं तांत्रिक पद्धतियों के अनुसार संपन्न होता है।",
      },
      {
        q: "पूजा से पूर्व पंडित आशुतोष जोशी जी से परामर्श कैसे लें?",
        a: "आप हमारे संपर्क पेज के माध्यम से फॉर्म भर सकते हैं या सीधे व्हाट्सएप व फोन पर संपर्क कर सकते हैं। आचार्य आशुतोष जोशी जी आपकी कुंडली और स्थिति का विश्लेषण कर उचित पूजा व निवारण का मार्गदर्शन करते हैं।",
      },
    ],
  },
};

export default function FaqSection() {
  const { lang } = useLanguage();
  const content = FAQ_DATA[lang] || FAQ_DATA.en;

  return (
    <section className="border-t border-[var(--color-gold)]/20 bg-[var(--color-cream)] px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-[var(--color-maroon)] md:text-3xl">
            {content.title}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-maroon)]/80 md:text-base">
            {content.subtitle}
          </p>
        </div>

        <div className="space-y-4">
          {content.items.map((faq, index) => (
            <details
              key={index}
              className="group rounded-xl border border-[var(--color-gold)]/25 bg-white p-5 shadow-sm transition hover:border-[var(--color-gold)]/50 hover:shadow-md"
            >
              <summary className="flex cursor-pointer items-center justify-between text-left text-base font-semibold text-[var(--color-maroon)] select-none list-none md:text-lg [&::-webkit-details-marker]:hidden">
                <span>{faq.q}</span>
                <span
                  className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-cream)] text-[var(--color-maroon)] transition-transform duration-300 group-open:rotate-180 group-open:bg-[var(--color-gold)] group-open:text-white"
                  aria-hidden="true"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </summary>
              <div className="mt-3 border-t border-[var(--color-gold)]/15 pt-3 text-sm leading-relaxed text-[var(--color-text)] opacity-90 md:text-base">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

