// Facts about Maa Baglamukhi Mandir, Nalkheda, kept on this site so visitors
// do not have to leave it. Timings and distances are as published by the
// temple management (checked November 2026). Update them here if they change.

import type { Lang } from "./i18n";

export const TEMPLE_INFO_CHECKED = "2026-11-30";

/** Temple coordinates, used in structured data. */
export const TEMPLE_GEO = { latitude: 23.84188, longitude: 76.2340274 };

export type TimingRow = { label: string; time: string };

export const TEMPLE_TIMINGS: Record<Lang, TimingRow[]> = {
  en: [
    { label: "Mangla Aarti", time: "6:00 AM" },
    { label: "Darshan", time: "6:00 AM – 9:00 PM" },
    { label: "Sandhya Aarti", time: "7:00 PM" },
    { label: "Darshan in Navratri & festivals", time: "6:00 AM – 11:00 PM" },
    { label: "Hawan puja", time: "7:00 AM – 11:00 PM" },
    { label: "Hawan puja in Navratri", time: "All day, except during morning and evening aarti" },
  ],
  hi: [
    { label: "मंगला आरती", time: "सुबह 6:00 बजे" },
    { label: "दर्शन", time: "सुबह 6:00 – रात 9:00 बजे" },
    { label: "संध्या आरती", time: "शाम 7:00 बजे" },
    { label: "नवरात्रि व पर्वों पर दर्शन", time: "सुबह 6:00 – रात 11:00 बजे" },
    { label: "हवन पूजन", time: "सुबह 7:00 – रात 11:00 बजे" },
    { label: "नवरात्रि में हवन पूजन", time: "सुबह-शाम की आरती को छोड़कर दिन भर" },
  ],
};

export const TIMINGS_NOTE: Record<Lang, string> = {
  en: "Timings as published by the temple management. They can change on festival days, eclipses and special occasions, so the Acharya can confirm them when you plan your visit.",
  hi: "समय मंदिर प्रबंधन द्वारा प्रकाशित अनुसार। पर्व, ग्रहण और विशेष अवसरों पर समय बदल सकता है, इसलिए यात्रा की योजना बनाते समय आचार्य से पुष्टि कर लें।",
};

export type TravelRow = { from: string; distance: string; how: string };

export const TRAVEL: Record<Lang, TravelRow[]> = {
  en: [
    { from: "Shajapur railway station", distance: "58 km", how: "Nearest railway station. Taxis and buses run to Nalkheda." },
    { from: "Ujjain", distance: "98 km", how: "About 2–2.5 hours by road via Agar. Ujjain station connects to Mumbai, Delhi, Hyderabad and Bengaluru." },
    { from: "Indore (Devi Ahilya Bai Holkar Airport)", distance: "156 km", how: "Nearest airport, with flights from Delhi, Mumbai, Hyderabad, Chennai, Bengaluru and Kolkata. Hire a taxi to Nalkheda." },
    { from: "Bhopal", distance: "182 km", how: "By taxi or bus." },
    { from: "Kota (Rajasthan)", distance: "191 km", how: "By taxi or bus." },
  ],
  hi: [
    { from: "शाजापुर रेलवे स्टेशन", distance: "58 किमी", how: "सबसे निकट रेलवे स्टेशन। यहाँ से नलखेड़ा के लिए टैक्सी और बस मिलती हैं।" },
    { from: "उज्जैन", distance: "98 किमी", how: "आगर होते हुए सड़क मार्ग से लगभग 2–2.5 घंटे। उज्जैन स्टेशन मुंबई, दिल्ली, हैदराबाद और बेंगलुरु से जुड़ा है।" },
    { from: "इंदौर (देवी अहिल्या बाई होलकर एयरपोर्ट)", distance: "156 किमी", how: "सबसे निकट हवाई अड्डा; दिल्ली, मुंबई, हैदराबाद, चेन्नई, बेंगलुरु और कोलकाता से उड़ानें। नलखेड़ा के लिए टैक्सी लें।" },
    { from: "भोपाल", distance: "182 किमी", how: "टैक्सी या बस से।" },
    { from: "कोटा (राजस्थान)", distance: "191 किमी", how: "टैक्सी या बस से।" },
  ],
};

export const TEMPLE_ADDRESS = {
  streetAddress: "Chapiheda Road",
  addressLocality: "Nalkheda",
  addressRegion: "Madhya Pradesh",
  postalCode: "465445",
  addressCountry: "IN",
};
