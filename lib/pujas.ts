// One list of pujas, used by both the Pujas page and the booking form.
// Each puja keeps its own name and description together, so they can never
// get out of step. The id is used in links like /contact?puja=hawan.

export type PujaText = { name: string; desc: string };
export type Puja = {
  id: string;
  group: "main" | "purpose" | "other";
  en: PujaText;
  hi: PujaText;
};

export const OTHER_PUJA_ID = "other";

export const PUJAS: Puja[] = [
  {
    id: "hawan",
    group: "main",
    en: { name: "Maa Baglamukhi Hawan", desc: "Authentic fire ritual invoking Maa Baglamukhi's blessings for protection, victory, and removal of obstacles." },
    hi: { name: "माँ बगलामुखी हवन", desc: "सुरक्षा, विजय एवं बाधाओं को दूर करने के लिए माँ बगलामुखी का आशीर्वाद लेने हेतु प्रामाणिक हवन।" },
  },
  {
    id: "puja",
    group: "main",
    en: { name: "Maa Baglamukhi Puja", desc: "Traditional worship performed at the sanctum, seeking divine grace and inner strength." },
    hi: { name: "माँ बगलामुखी पूजा", desc: "गर्भ गृह में की जाने वाली पारंपरिक पूजा, दिव्य कृपा एवं आंतरिक शक्ति की प्राप्ति हेतु।" },
  },
  {
    id: "anushthan",
    group: "main",
    en: { name: "Maa Baglamukhi Anushthan", desc: "Comprehensive multi-day ritual for deeper spiritual protection and prosperity." },
    hi: { name: "माँ बगलामुखी अनुष्ठान", desc: "गहन आध्यात्मिक सुरक्षा एवं समृद्धि हेतु व्यापक बहु-दिवसीय अनुष्ठान।" },
  },
  {
    id: "jyotish",
    group: "main",
    en: { name: "Jyotish Consultation", desc: "Personalized astrology guidance to understand your challenges and choose the right remedy." },
    hi: { name: "ज्योतिष परामर्श", desc: "आपकी समस्याओं को समझने एवं सही उपाय चुनने के लिए व्यक्तिगत ज्योतिष मार्गदर्शन।" },
  },
  {
    id: "saptashati",
    group: "main",
    en: { name: "Saptashati Path", desc: "A devotional recitation service associated with Durga Saptashati." },
    hi: { name: "सप्तशती पाठ", desc: "दुर्गा सप्तशती के पाठ से संबंधित धार्मिक पाठ सेवा।" },
  },
  {
    id: "navchandi",
    group: "main",
    en: { name: "Navchandi Path", desc: "A religious ritual associated with Navchandi Path." },
    hi: { name: "नवचंडी पाठ", desc: "नवचंडी पाठ से संबंधित धार्मिक अनुष्ठान।" },
  },
  {
    id: "shatru-vijay",
    group: "purpose",
    en: { name: "Victory Over Enemies", desc: "Ask about the Baglamukhi ritual traditionally performed for victory over enemies and opposition." },
    hi: { name: "शत्रु पर विजय", desc: "शत्रु एवं विरोधियों पर विजय हेतु माँ बगलामुखी अनुष्ठान की जानकारी लें।" },
  },
  {
    id: "rajnitik-vijay",
    group: "purpose",
    en: { name: "Political Victory", desc: "Discuss your puja-related requirements concerning political aspirations." },
    hi: { name: "राजनीतिक विजय प्राप्ति", desc: "राजनीतिक क्षेत्र से संबंधित अपनी पूजा संबंधी आवश्यकता पर चर्चा करें।" },
  },
  {
    id: "lakshmi",
    group: "purpose",
    en: { name: "Wealth and Prosperity", desc: "Ask about puja for wealth, prosperity, and the blessings of Maa Lakshmi." },
    hi: { name: "लक्ष्मी प्राप्ति", desc: "धन, समृद्धि एवं माँ लक्ष्मी की कृपा हेतु पूजा की जानकारी लें।" },
  },
  {
    id: "vyapar-vriddhi",
    group: "purpose",
    en: { name: "Business Growth", desc: "Ask about worship services associated with business growth." },
    hi: { name: "व्यापार वृद्धि एवं उन्नति", desc: "व्यापार में उन्नति की कामना के लिए पूजा संबंधी जानकारी लें।" },
  },
  {
    id: "vyapar-suraksha",
    group: "purpose",
    en: { name: "Business Protection", desc: "Enquire about religious rituals related to business protection." },
    hi: { name: "व्यापार सुरक्षा", desc: "व्यापार से संबंधित आध्यात्मिक अनुष्ठान की जानकारी प्राप्त करें।" },
  },
  {
    id: "court-case",
    group: "purpose",
    en: { name: "Court Case Victory", desc: "Discuss your puja-related requirements concerning a court case." },
    hi: { name: "कोर्ट केस में विजय", desc: "न्यायालय के मामले से संबंधित अपनी पूजा की आवश्यकता पर चर्चा करें।" },
  },
  {
    id: "vivah-badha",
    group: "purpose",
    en: { name: "Marriage Obstacles Removal", desc: "Ask about worship services related to marriage obstacles." },
    hi: { name: "विवाह बाधा निवारण", desc: "विवाह में आने वाली बाधाओं के लिए पूजा संबंधी जानकारी लें।" },
  },
  {
    id: "prem-vivah",
    group: "purpose",
    en: { name: "Love Marriage", desc: "Discuss your religious requirements concerning love marriage." },
    hi: { name: "प्रेम विवाह", desc: "प्रेम विवाह से संबंधित अपनी धार्मिक आवश्यकता पर चर्चा करें।" },
  },
  {
    id: "santan",
    group: "purpose",
    en: { name: "Blessing for a Child", desc: "Ask about worship services for those seeking blessings for a child." },
    hi: { name: "संतान प्राप्ति", desc: "संतान प्राप्ति की कामना के लिए पूजा संबंधी जानकारी लें।" },
  },
  {
    id: "griha-shanti",
    group: "purpose",
    en: { name: "Family Peace", desc: "Enquire about prayers for peace and harmony within the family." },
    hi: { name: "ग्रहक्लेश शांति", desc: "परिवार में शांति और सौहार्द के लिए पूजा संबंधी जानकारी प्राप्त करें।" },
  },
  {
    id: "rin-mukti",
    group: "purpose",
    en: { name: "Debt Relief", desc: "Discuss religious rituals related to concerns about debt." },
    hi: { name: "ऋण-कर्ज मुक्ति", desc: "ऋण से जुड़ी चिंताओं के लिए धार्मिक अनुष्ठान की जानकारी लें।" },
  },
  {
    id: "rog-badha",
    group: "purpose",
    en: { name: "Relief from Illness-Related Obstacles", desc: "Enquire about spiritual rituals when facing health-related difficulties." },
    hi: { name: "रोग बाधा निवारण", desc: "स्वास्थ्य संबंधी कठिनाइयों के समय आध्यात्मिक अनुष्ठान की जानकारी लें।" },
  },
  {
    id: "tantra-badha",
    group: "purpose",
    en: { name: "Relief from Tantrik Obstacles", desc: "Discuss your concerns regarding perceived tantric obstacles." },
    hi: { name: "तंत्र बाधा से मुक्ति", desc: "तांत्रिक बाधाओं से संबंधित अपनी चिंता पर चर्चा करें।" },
  },
  {
    id: "manokamna",
    group: "purpose",
    en: { name: "Wish Fulfilment Anushthan", desc: "Ask about a ritual according to your personal wish or intention." },
    hi: { name: "मनोकामना पूर्ति हेतु अनुष्ठान", desc: "अपनी मनोकामना के अनुसार अनुष्ठान की जानकारी प्राप्त करें।" },
  },
  {
    id: OTHER_PUJA_ID,
    group: "other",
    en: { name: "Other Requirement", desc: "Tell us your specific requirement so we can guide you further." },
    hi: { name: "अन्य आवश्यकता", desc: "अपनी विशेष आवश्यकता बताएं, ताकि उचित मार्गदर्शन दिया जा सके।" },
  },
];

export function findPuja(id: string | null | undefined): Puja | undefined {
  if (!id) return undefined;
  return PUJAS.find((p) => p.id === id);
}

// How the devotee wants the puja done (optional on the booking form).
export const PUJA_MODES = [
  { id: "temple", en: "In person at the temple (Nalkheda)", hi: "मंदिर में स्वयं उपस्थित होकर (नलखेड़ा)" },
  { id: "online", en: "Online (live video sankalp)", hi: "ऑनलाइन (लाइव वीडियो संकल्प)" },
  { id: "unsure", en: "Not sure yet", hi: "अभी तय नहीं" },
] as const;

export type PujaModeId = (typeof PUJA_MODES)[number]["id"];

export function findMode(id: string | null | undefined) {
  return PUJA_MODES.find((m) => m.id === id);
}