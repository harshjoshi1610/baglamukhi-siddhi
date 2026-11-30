"use client";

import { useLanguage } from "../context/LanguageContext";

interface FAQItem {
  q: string;
  a: string;
}

const FAQ_DATA: Record<"en" | "hi", { title: string; subtitle: string; items: FAQItem[] }> = {
  en: {
    title: "Frequently Asked Questions",
    subtitle: "Practical answers for planning a Hawan enquiry in Nalkheda.",
    items: [
      {
        q: "What is Maa Baglamukhi Hawan performed for?",
        a: "It is a devotional fire offering to Maa Baglamukhi. Devotees may bring a sankalp, or devotional intention, such as gratitude or a prayer for strength.",
      },
      {
        q: "Can I participate in the Hawan online if I cannot visit Nalkheda?",
        a: "You can ask about remote participation. Confirm availability and which parts of the ceremony you can join with the Acharya.",
      },
      {
        q: "How will I receive the sacred Hawan Prasad?",
        a: "Ask whether prasad can be collected or sent to your location and confirm any delivery arrangements before booking.",
      },
      {
        q: "What information is required to book a Hawan?",
        a: "Start with your name, mobile number and preferred puja. The Acharya can explain which details are needed for your sankalp after you make contact.",
      },
      {
        q: "How long does the Hawan ritual take?",
        a: "Ask how much time to allow for the specific ritual, arrival and preparation when agreeing on the schedule.",
      },
      {
        q: "How can I consult with Pandit Aashutosh Joshi before booking?",
        a: "Use the contact page or speak directly with Acharya Aashutosh Joshi by phone or WhatsApp to discuss the ritual and arrangements.",
      },
    ],
  },
  hi: {
    title: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
    subtitle: "नलखेड़ा में हवन की पूछताछ और तैयारी से जुड़े जवाब।",
    items: [
      {
        q: "माँ बगलामुखी हवन किस प्रयोजन के लिए किया जाता है?",
        a: "यह माँ बगलामुखी की उपासना के लिए अग्नि में आहुति देने का अनुष्ठान है। भक्त कृतज्ञता या कठिन समय में धैर्य की प्रार्थना के साथ संकल्प ले सकते हैं।",
      },
      {
        q: "यदि मैं नलखेड़ा नहीं आ सकता, तो क्या ऑनलाइन हवन में भाग ले सकता हूँ?",
        a: "दूर से भाग लेने के बारे में पूछ सकते हैं। उपलब्धता और अनुष्ठान के किन भागों में जुड़ सकेंगे, इसकी पुष्टि आचार्य से करें।",
      },
      {
        q: "हवन का पवित्र प्रसाद मुझे कैसे प्राप्त होगा?",
        a: "बुकिंग की पुष्टि से पहले पूछें कि प्रसाद कहाँ से लिया जा सकता है या आपके स्थान तक भेजने की व्यवस्था है या नहीं।",
      },
      {
        q: "हवन बुक करने के लिए कौन-सी जानकारी आवश्यक है?",
        a: "पूछताछ के लिए नाम, मोबाइल नंबर और पसंद की पूजा बताएं। संपर्क होने पर आचार्य समझाएंगे कि संकल्प के लिए कौन सी जानकारी चाहिए।",
      },
      {
        q: "हवन अनुष्ठान में कितना समय लगता है?",
        a: "समय तय करते समय पूछें कि अपने अनुष्ठान के लिए आगमन और तैयारी सहित कितना समय रखना चाहिए।",
      },
      {
        q: "पूजा से पूर्व पंडित आशुतोष जोशी जी से परामर्श कैसे लें?",
        a: "संपर्क पेज का फॉर्म भरें या आचार्य आशुतोष जोशी से सीधे फोन या व्हाट्सऐप पर अनुष्ठान और व्यवस्थाओं के बारे में बात करें।",
      },
    ],
  },
};

export default function FaqSection() {
  const { lang } = useLanguage();
  const content = FAQ_DATA[lang] || FAQ_DATA.en;

  return (
    <section className="bg-haldi-soft">
      <div className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="text-center text-3xl sm:text-4xl">{content.title}</h2>
        <div className="toran mx-auto mt-4 w-40" aria-hidden="true" />
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-ink-soft">{content.subtitle}</p>

        <div className="mt-10 space-y-3">
          {content.items.map((faq) => (
            <details key={faq.q} className="group rounded-2xl border-2 border-haldi-deep/40 bg-white open:border-kumkum/40">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-xl font-semibold text-kumkum [&::-webkit-details-marker]:hidden">
                <span>{faq.q}</span>
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-haldi-soft text-kumkum transition-transform group-open:rotate-180">⌄</span>
              </summary>
              <p className="px-5 pb-5 text-lg leading-[1.8]">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}