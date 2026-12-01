// Pujas shown on the Pujas page and in the booking form.
//
// Two pujas are fixed in code and cannot be changed from the dashboard:
//   • Hawan: it has its own landing page (/baglamukhi-hawan) and is linked from
//     the menu, so it always stays as the large banner at the top.
//   • Other Requirement: the "something else" choice at the end of the form.
// Every other puja lives in the Supabase "pujas" table and is managed by the
// Acharya from the dashboard. Pinned pujas (up to MAX_PINNED) appear as cards,
// optionally with a photo; the rest appear in the list below them.
//
// If the database cannot be reached, DEFAULT_PUJAS is shown instead, so the
// Pujas page and booking form never appear empty. The same list seeds the
// table the first time supabase/schema.sql is run.
//
// The id is used in links like /contact?puja=hawan.

export type PujaText = { name: string; desc: string };
export type Puja = {
  id: string;
  /** main = Hawan and pinned pujas; purpose = everything else; other = "Other Requirement". */
  group: "main" | "purpose" | "other";
  /** Name saved with bookings, kept unchanged after a public rename so old bookings match. */
  storedName?: string;
  /** Photo for a pinned puja's card. */
  imageUrl?: string | null;
  en: PujaText;
  hi: PujaText;
};

/** A row of the Supabase "pujas" table. */
export type PujaRow = {
  id: string;
  name_en: string;
  name_hi: string;
  desc_en: string;
  desc_hi: string;
  stored_name: string | null;
  pinned: boolean;
  sort_order: number;
  image_url: string | null;
  storage_path: string | null;
};

export const PUJA_COLUMNS = "id,name_en,name_hi,desc_en,desc_hi,stored_name,pinned,sort_order,image_url,storage_path";

export const MAX_PINNED = 6;
export const HAWAN_PUJA_ID = "hawan";
export const OTHER_PUJA_ID = "other";

export const HAWAN_PUJA: Puja = {
  id: HAWAN_PUJA_ID,
  group: "main",
  en: { name: "Maa Baglamukhi Hawan", desc: "A devotional fire offering to Maa Baglamukhi with mantra recitation and a sankalp." },
  hi: { name: "माँ बगलामुखी हवन", desc: "माँ बगलामुखी की उपासना के लिए मंत्र, संकल्प और अग्नि में आहुति।" },
};

export const OTHER_PUJA: Puja = {
  id: OTHER_PUJA_ID,
  group: "other",
  en: { name: "Other Requirement", desc: "Tell us your specific requirement so we can guide you further." },
  hi: { name: "अन्य आवश्यकता", desc: "अपनी विशेष आवश्यकता बताएं, ताकि उचित मार्गदर्शन दिया जा सके।" },
};

type DefaultPuja = Omit<Puja, "group" | "imageUrl"> & { pinned: boolean };

/** Backup list, and the starting contents of the "pujas" table. */
export const DEFAULT_PUJAS: DefaultPuja[] = [
  {
    id: "puja",
    pinned: true,
    en: { name: "Maa Baglamukhi Puja", desc: "Traditional worship with devotional offerings and prayers to Maa Baglamukhi." },
    hi: { name: "माँ बगलामुखी पूजा", desc: "माँ बगलामुखी की पारंपरिक उपासना, जिसमें अर्पण और प्रार्थना शामिल हैं।" },
  },
  {
    id: "anushthan",
    pinned: true,
    en: { name: "Maa Baglamukhi Anushthan", desc: "An extended devotional observance. Ask about the sankalp and how the ritual is arranged." },
    hi: { name: "माँ बगलामुखी अनुष्ठान", desc: "विस्तृत भक्ति अनुष्ठान। संकल्प और अनुष्ठान की व्यवस्था के बारे में पूछें।" },
  },
  {
    id: "jyotish",
    pinned: true,
    en: { name: "Jyotish Consultation", desc: "Discuss your questions in a consultation rooted in the Jyotish tradition." },
    hi: { name: "ज्योतिष परामर्श", desc: "ज्योतिष परंपरा पर आधारित परामर्श में अपने प्रश्नों पर चर्चा करें।" },
  },
  {
    id: "saptashati",
    pinned: true,
    en: { name: "Saptashati Path", desc: "A devotional recitation service associated with Durga Saptashati." },
    hi: { name: "सप्तशती पाठ", desc: "दुर्गा सप्तशती के पाठ से संबंधित धार्मिक पाठ सेवा।" },
  },
  {
    id: "navchandi",
    pinned: true,
    en: { name: "Navchandi Path", desc: "A religious ritual associated with Navchandi Path." },
    hi: { name: "नवचंडी पाठ", desc: "नवचंडी पाठ से संबंधित धार्मिक अनुष्ठान।" },
  },
  {
    id: "shatru-vijay",
    pinned: false,
    storedName: "Victory Over Enemies",
    en: { name: "Prayers for Strength in Conflict", desc: "Ask about Baglamukhi worship and a sankalp for courage and composure during a conflict." },
    hi: { name: "विवाद के समय धैर्य की प्रार्थना", desc: "विवाद के समय साहस और धैर्य के संकल्प के लिए माँ बगलामुखी की उपासना के बारे में पूछें।" },
  },
  {
    id: "rajnitik-vijay",
    pinned: false,
    storedName: "Political Victory",
    en: { name: "Prayers for Public Life", desc: "Ask about a devotional sankalp for clarity and steadiness in public life." },
    hi: { name: "सार्वजनिक जीवन के लिए प्रार्थना", desc: "सार्वजनिक जीवन में स्पष्टता और धैर्य के लिए भक्ति संकल्प के बारे में पूछें।" },
  },
  {
    id: "lakshmi",
    pinned: false,
    en: { name: "Wealth and Prosperity", desc: "Ask about puja for wealth, prosperity, and the blessings of Maa Lakshmi." },
    hi: { name: "लक्ष्मी प्राप्ति", desc: "धन, समृद्धि एवं माँ लक्ष्मी की कृपा हेतु पूजा की जानकारी लें।" },
  },
  {
    id: "vyapar-vriddhi",
    pinned: false,
    en: { name: "Business Growth", desc: "Ask about worship services associated with business growth." },
    hi: { name: "व्यापार वृद्धि एवं उन्नति", desc: "व्यापार में उन्नति की कामना के लिए पूजा संबंधी जानकारी लें।" },
  },
  {
    id: "vyapar-suraksha",
    pinned: false,
    en: { name: "Business Protection", desc: "Enquire about religious rituals related to business protection." },
    hi: { name: "व्यापार सुरक्षा", desc: "व्यापार से संबंधित आध्यात्मिक अनुष्ठान की जानकारी प्राप्त करें।" },
  },
  {
    id: "court-case",
    pinned: false,
    storedName: "Court Case Victory",
    en: { name: "Prayers During a Court Case", desc: "Ask about a devotional sankalp for steadiness and peace of mind during a legal matter." },
    hi: { name: "न्यायालय के मामले के दौरान प्रार्थना", desc: "कानूनी मामले के दौरान धैर्य और मन की शांति के लिए भक्ति संकल्प के बारे में पूछें।" },
  },
  {
    id: "vivah-badha",
    pinned: false,
    storedName: "Marriage Obstacles Removal",
    en: { name: "Prayers Regarding Marriage", desc: "Ask about worship and a sankalp when facing difficulties related to marriage." },
    hi: { name: "विवाह संबंधी प्रार्थना", desc: "विवाह संबंधी कठिनाइयों के समय पूजा और संकल्प के बारे में पूछें।" },
  },
  {
    id: "prem-vivah",
    pinned: false,
    en: { name: "Love Marriage", desc: "Discuss your religious requirements concerning love marriage." },
    hi: { name: "प्रेम विवाह", desc: "प्रेम विवाह से संबंधित अपनी धार्मिक आवश्यकता पर चर्चा करें।" },
  },
  {
    id: "santan",
    pinned: false,
    en: { name: "Blessing for a Child", desc: "Ask about worship services for those seeking blessings for a child." },
    hi: { name: "संतान की कामना के लिए प्रार्थना", desc: "संतान की कामना के लिए पूजा संबंधी जानकारी लें।" },
  },
  {
    id: "griha-shanti",
    pinned: false,
    en: { name: "Family Peace", desc: "Enquire about prayers for peace and harmony within the family." },
    hi: { name: "ग्रहक्लेश शांति", desc: "परिवार में शांति और सौहार्द के लिए पूजा संबंधी जानकारी प्राप्त करें।" },
  },
  {
    id: "rin-mukti",
    pinned: false,
    storedName: "Debt Relief",
    en: { name: "Prayers During Financial Difficulties", desc: "Ask about devotional practices for peace of mind during financial difficulties." },
    hi: { name: "आर्थिक कठिनाइयों के समय प्रार्थना", desc: "आर्थिक कठिनाइयों के समय मन की शांति के लिए भक्ति अभ्यास के बारे में पूछें।" },
  },
  {
    id: "rog-badha",
    pinned: false,
    storedName: "Relief from Illness-Related Obstacles",
    en: { name: "Prayers for Comfort During Illness", desc: "Ask about devotional prayers for comfort and emotional support during illness." },
    hi: { name: "बीमारी के समय सांत्वना की प्रार्थना", desc: "बीमारी के दौरान सांत्वना और मनोबल के लिए भक्ति प्रार्थना के बारे में पूछें।" },
  },
  {
    id: "tantra-badha",
    pinned: false,
    storedName: "Relief from Tantrik Obstacles",
    en: { name: "Prayers About Tantric Concerns", desc: "Ask about devotional practices for peace of mind if you have concerns you associate with tantric beliefs." },
    hi: { name: "तांत्रिक मान्यताओं से जुड़ी चिंताओं के लिए प्रार्थना", desc: "यदि कोई चिंता तांत्रिक मान्यताओं से जुड़ी है, तो मन की शांति के लिए भक्ति अभ्यास के बारे में पूछें।" },
  },
  {
    id: "manokamna",
    pinned: false,
    storedName: "Wish Fulfilment Anushthan",
    en: { name: "Anushthan for a Personal Sankalp", desc: "Ask about a devotional observance centred on your personal intention." },
    hi: { name: "व्यक्तिगत संकल्प के लिए अनुष्ठान", desc: "अपने व्यक्तिगत संकल्प पर आधारित भक्ति अनुष्ठान के बारे में पूछें।" },
  },
];

/** Turns a database row into a Puja. Blank Hindi text falls back to English. */
export function rowToPuja(row: PujaRow): Puja {
  const en = { name: row.name_en.trim(), desc: row.desc_en.trim() };
  return {
    id: row.id,
    group: row.pinned ? "main" : "purpose",
    storedName: row.stored_name || undefined,
    imageUrl: row.pinned ? row.image_url : null,
    en,
    hi: { name: row.name_hi.trim() || en.name, desc: row.desc_hi.trim() || en.desc },
  };
}

/** Pinned first (in their order), then the rest, as stored in the database. */
export function sortRows<T extends Pick<PujaRow, "pinned" | "sort_order" | "id">>(rows: T[]): T[] {
  return [...rows].sort((a, b) =>
    Number(b.pinned) - Number(a.pinned) || a.sort_order - b.sort_order || a.id.localeCompare(b.id));
}

/**
 * The full list for the site: Hawan, the managed pujas, then "Other".
 * Pass null when the database could not be read to use the backup list.
 */
export function buildPujaList(rows: PujaRow[] | null): Puja[] {
  const managed = rows
    ? sortRows(rows).map(rowToPuja)
    : DEFAULT_PUJAS.map(({ pinned, ...puja }) => ({ ...puja, group: pinned ? "main" as const : "purpose" as const }));
  // Never show more cards than allowed, even if the data is somehow off.
  let pinnedSeen = 0;
  const limited = managed.map((puja) => {
    if (puja.group !== "main") return puja;
    pinnedSeen += 1;
    return pinnedSeen > MAX_PINNED ? { ...puja, group: "purpose" as const, imageUrl: null } : puja;
  });
  return [HAWAN_PUJA, ...limited, OTHER_PUJA];
}

export function findPuja(id: string | null | undefined, pujas: Puja[]): Puja | undefined {
  if (!id) return undefined;
  return pujas.find((p) => p.id === id);
}

// How the devotee wants the puja done (optional on the booking form).
export const PUJA_MODES = [
  { id: "temple", en: "In person in Nalkheda (by appointment)", hi: "नलखेड़ा में स्वयं उपस्थित होकर (पहले से अपॉइंटमेंट लेकर)" },
  { id: "online", en: "Enquire about online participation", hi: "ऑनलाइन भागीदारी की पूछताछ" },
  { id: "unsure", en: "Not sure yet", hi: "अभी तय नहीं" },
] as const;

export type PujaModeId = (typeof PUJA_MODES)[number]["id"];

export function findMode(id: string | null | undefined) {
  return PUJA_MODES.find((m) => m.id === id);
}