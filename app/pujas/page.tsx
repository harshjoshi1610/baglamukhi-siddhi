
"use client";

import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

export default function Pujas() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const isHindi = lang === "hi";

  const descriptions = isHindi
    ? [
        "माँ बगलामुखी की कृपा प्राप्त करने के लिए पारंपरिक हवन। पूजा की विधि और उपलब्धता के लिए संपर्क करें।",
        "माँ बगलामुखी की पारंपरिक पूजा एवं आराधना।",
        "संकल्प और निर्धारित विधि के अनुसार किया जाने वाला धार्मिक अनुष्ठान।",
        "दुर्गा सप्तशती के पाठ से संबंधित धार्मिक पाठ सेवा।",
        "नवचंडी पाठ से संबंधित धार्मिक अनुष्ठान।",
        "अपनी आवश्यकता के अनुसार उपयुक्त पूजा की जानकारी प्राप्त करें।",
        "जीवन की चुनौतियों के लिए आध्यात्मिक मार्गदर्शन हेतु संपर्क करें।",
        "राजनीतिक क्षेत्र से संबंधित अपनी पूजा संबंधी आवश्यकता पर चर्चा करें।",
        "व्यापार में उन्नति की कामना के लिए पूजा संबंधी जानकारी लें।",
        "व्यापार से संबंधित आध्यात्मिक अनुष्ठान की जानकारी प्राप्त करें।",
        "न्यायालय के मामले से संबंधित अपनी पूजा की आवश्यकता पर चर्चा करें।",
        "विवाह में आने वाली बाधाओं के लिए पूजा संबंधी जानकारी लें।",
        "प्रेम विवाह से संबंधित अपनी धार्मिक आवश्यकता पर चर्चा करें।",
        "संतान प्राप्ति की कामना के लिए पूजा संबंधी जानकारी लें।",
        "परिवार में शांति और सौहार्द के लिए पूजा संबंधी जानकारी प्राप्त करें।",
        "ऋण से जुड़ी चिंताओं के लिए धार्मिक अनुष्ठान की जानकारी लें।",
        "स्वास्थ्य संबंधी कठिनाइयों के समय आध्यात्मिक अनुष्ठान की जानकारी लें।",
        "तांत्रिक बाधाओं से संबंधित अपनी चिंता पर चर्चा करें।",
        "अपनी मनोकामना के अनुसार अनुष्ठान की जानकारी प्राप्त करें।",
        "अपनी विशेष आवश्यकता बताएं, ताकि उचित मार्गदर्शन दिया जा सके।",
      ]
    : [
        "A traditional Hawan dedicated to Maa Baglamukhi. Contact us to discuss the ritual and availability.",
        "Traditional worship and prayers dedicated to Maa Baglamukhi.",
        "A religious ritual performed according to the agreed sankalp and procedure.",
        "A devotional recitation service associated with Durga Saptashati.",
        "A religious ritual associated with Navchandi Path.",
        "Ask about a puja suited to your particular requirement.",
        "Discuss your spiritual requirements related to life's challenges.",
        "Discuss your puja-related requirements concerning political aspirations.",
        "Ask about worship services associated with business growth.",
        "Enquire about religious rituals related to business protection.",
        "Discuss your puja-related requirements concerning a court case.",
        "Ask about worship services related to marriage obstacles.",
        "Discuss your religious requirements concerning love marriage.",
        "Ask about worship services for those seeking blessings for a child.",
        "Enquire about prayers for peace and harmony within the family.",
        "Discuss religious rituals related to concerns about debt.",
        "Enquire about spiritual rituals when facing health-related difficulties.",
        "Discuss your concerns regarding perceived tantric obstacles.",
        "Ask about a ritual according to your personal wish or intention.",
        "Tell us your specific requirement so we can guide you further.",
      ];

  const pujas = [
    { name: t.puja1Name, desc: t.puja1Desc },
    { name: t.puja2Name, desc: t.puja2Desc },
    { name: t.puja3Name, desc: t.puja3Desc },
    { name: t.puja4Name, desc: t.puja4Desc },
    ...t.formPujaOptions
      .filter((name, index) => index !== 2)
      .map((name, index) => ({
        name,
        desc: descriptions[index + 3],
      })),
  ];

  const uniquePujas = pujas.filter(
    (puja, index, array) =>
      array.findIndex(
        (item) => item.name.toLowerCase() === puja.name.toLowerCase()
      ) === index
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-maroon)] mb-4 text-center">
        {t.pujasTitle}
      </h1>

      <p className="text-center text-sm opacity-80 mb-12 max-w-xl mx-auto">
        {t.pujasSubtitle}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {uniquePujas.map((puja, index) => (
          <div
            key={`${puja.name}-${index}`}
            className="bg-white rounded-lg shadow-sm border border-[var(--color-gold)]/20 p-6 flex flex-col"
          >
            <h3 className="text-lg font-bold text-[var(--color-maroon)] mb-3">
              {puja.name}
            </h3>

            <p className="text-sm opacity-80 mb-5 flex-grow">
              {puja.desc}
            </p>

            <a
              href="/contact"
              className="text-sm font-semibold text-[var(--color-gold)] hover:text-[var(--color-gold-light)]"
            >
              {t.bookThisPuja}
            </a>
          </div>
        ))}
      </div>

      <div className="text-center mt-12 bg-[var(--color-cream)] rounded-lg p-8 border border-[var(--color-gold)]/30">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-3">
          {t.notSureTitle}
        </h2>

        <p className="text-sm opacity-80 mb-4">{t.notSureDesc}</p>

        <a
          href="/contact"
          className="inline-block bg-[var(--color-maroon)] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[var(--color-maroon-dark)] transition"
        >
          {t.contactUs}
        </a>
      </div>
    </div>
  );
}
