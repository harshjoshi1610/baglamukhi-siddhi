// Page text in English and Hindi. Puja names and descriptions live in lib/pujas.ts.

const en = {
  navHome: "Home",
  navAbout: "About",
  navPujas: "Pujas",
  navGallery: "Gallery",
  navReviews: "Reviews",
  navContact: "Contact",
  bookNow: "Book Now",

  heroTag: "Nalkheda Siddha Peeth",
  heroTitle: "Maa Baglamukhi Hawan Booking",
  heroDesc:
    "Book authentic Maa Baglamukhi Hawan and Jyotish consultation, performed at the sacred Nalkheda Siddha Peeth.",
  heroCta: "Book Your Hawan Now",

  badge1: "Authentic Vedic Rituals",
  badge2: "Nalkheda Siddha Peeth",
  badge3: "Live Video Sankalp",
  badge4: "Worldwide Prasad Delivery",

  servicesTitle: "Our Main Services",
  service1Title: "Maa Baglamukhi Hawan",
  service1Desc:
    "Authentic fire ritual for protection, victory, and removal of obstacles, performed by experienced Acharyas.",
  service2Title: "Jyotish Consultation",
  service2Desc:
    "Personalized astrology guidance to understand your challenges and choose the right remedy.",

  ctaTitle: "Ready to Begin Your Spiritual Journey?",
  footerDesc:
    "Authentic Baglamukhi Hawan and Jyotish consultation services at Nalkheda Siddha Peeth.",
  footerQuickLinks: "Quick Links",
  footerContact: "Contact",
  footerPhone: "Phone",
  footerRights: "Baglamukhi Siddhi. All rights reserved.",

  aboutTitle: "About Maa Baglamukhi Temple, Nalkheda",
  aboutHistoryTitle: "Temple History",
  aboutHistoryDesc:
    "Maa Baglamukhi Temple is located in Nalkheda, Agar-Malwa district, Madhya Pradesh, on the banks of the Lakhunder River, about 100 km from Ujjain. According to the temple committee’s official website, the temple is associated with the Pandava era and is described as more than 500 years old. The central shrine is dedicated to Maa Baglamukhi, with Maa Mahalakshmi and Maa Saraswati also worshipped in the temple.",
  aboutAcharyaTitle: "About Acharya Aashutosh Joshi",
  aboutAcharyaDesc:
    "Pandit Aashutosh Joshi is a Pandit associated with Maa Baglamukhi Temple, Nalkheda, dedicated to performing authentic Vedic rituals and Hawan for devotees. With deep knowledge of scriptures and tradition, he guides devotees through personalized Puja, Hawan, and astrology consultations.",

  timingsTitle: "Temple Timings",
  winterTitle: "Daily Timings",
  summerTitle: "Navratri & Special Festival Timings",
  morningAarti: "Mangala Aarti: 6:00 AM",
  templeOpens: "Darshan: 6:00 AM – 9:30 PM",
  eveningAartiWinter: "Evening Aarti: 7:30 PM",
  templeClosesWinter: "Daily Darshan Ends: 9:30 PM",
  eveningAartiSummer: "Special Festival Darshan: 6:00 AM – 11:00 PM",
  templeClosesSummer: "Special Festival Darshan Ends: 11:00 PM",

  pujasTitle: "Our Pujas & Services",
  pujasSubtitle:
    "Authentic Vedic rituals performed at Nalkheda Siddha Peeth. Tap “Book This Puja” and Pandit Ji will contact you.",
  pujasMainTitle: "Main Pujas",
  pujasPurposeTitle: "Puja for a Specific Wish",
  bookThisPuja: "Book This Puja →",
  notSureTitle: "Not Sure Which Puja is Right for You?",
  notSureDesc: "Speak directly with Pandit Aashutosh Joshi for personalized guidance.",
  contactUs: "Contact Us",

  contactTitle: "Book Your Puja / Contact Us",
  contactSubtitle: "Call or WhatsApp us directly, or fill the short form below. Pandit Ji will contact you.",
  whatsappUs: "WhatsApp Us",
  callNow: "Call Now",

  formTitle: "Book in 3 easy steps",
  formSubtitle: "Write your name, phone number and choose a puja. That’s all.",
  formName: "Your Name",
  formNamePlaceholder: "Example: Ramesh Sharma",
  formPhone: "Mobile Number",
  formPhonePlaceholder: "Example: 98765 43210",
  formPhoneHint: "10-digit Indian mobile number",
  formPuja: "Which puja do you want?",
  formPujaPlaceholder: "— Tap here to choose —",
  formPujaGroupMain: "Main pujas",
  formPujaGroupPurpose: "Puja for a specific wish",
  formPujaGroupOther: "Something else",
  formOtherLabel: "Please write your puja or requirement",
  formOtherPlaceholder: "Write here",
  formDesc: "Anything else to tell Pandit Ji? (optional)",
  formDescPlaceholder: "Example: preferred date, city, or your question",
  sendRequest: "Send on WhatsApp",
  sending: "Opening WhatsApp…",
  formWhatsAppNote: "WhatsApp will open with your message ready. Please press the green Send ➤ button there.",
  errName: "Please write your name.",
  errPhone: "Please check your mobile number. It should have 10 digits, for example 98765 43210.",
  errPuja: "Please choose a puja from the list.",
  errOther: "Please write which puja or help you need.",
  errFix: "Please correct the highlighted field.",

  waHello: "Namaste Pandit Ji 🙏",
  waIntro: "I would like to book a puja.",
  waName: "Name",
  waPuja: "Puja",
  waPhone: "Phone",
  waDetails: "Details",

  templeName: "Maa Baglamukhi Temple",
  templeAddress: "Chapiheda Road, Nalkheda, Agar Malwa District, Madhya Pradesh — 465445",

  galleryTitle: "Temple Gallery",
  gallerySubtitle: "Authentic photos from Maa Baglamukhi Temple, Nalkheda.",
  galleryLoading: "Loading gallery…",
  galleryEmpty: "More authentic photos coming soon.",
  galleryError: "Unable to load the gallery. Please try again shortly.",
  gallerySetup: "Gallery setup is pending. Please check back soon.",
};

export type Translation = typeof en;

// Typed against English so a missing Hindi key is a build error.
const hi: Translation = {
  navHome: "होम",
  navAbout: "हमारे बारे में",
  navPujas: "पूजाएं",
  navGallery: "गैलरी",
  navReviews: "अनुभव",
  navContact: "संपर्क करें",
  bookNow: "बुक करें",

  heroTag: "नलखेड़ा सिद्ध पीठ",
  heroTitle: "माँ बगलामुखी हवन बुकिंग",
  heroDesc:
    "पवित्र नलखेड़ा सिद्ध पीठ में आयोजित माँ बगलामुखी हवन एवं ज्योतिष परामर्श बुक करें।",
  heroCta: "अभी हवन बुक करें",

  badge1: "प्रामाणिक वैदिक अनुष्ठान",
  badge2: "नलखेड़ा सिद्ध पीठ",
  badge3: "लाइव वीडियो संकल्प",
  badge4: "विश्वभर में प्रसाद डिलीवरी",

  servicesTitle: "हमारी मुख्य सेवाएं",
  service1Title: "माँ बगलामुखी हवन",
  service1Desc:
    "सुरक्षा, विजय एवं बाधाओं को दूर करने के लिए अनुभवी आचार्यों द्वारा किया जाने वाला प्रामाणिक हवन।",
  service2Title: "ज्योतिष परामर्श",
  service2Desc:
    "आपकी समस्याओं को समझने एवं सही उपाय चुनने के लिए व्यक्तिगत ज्योतिष मार्गदर्शन।",

  ctaTitle: "अपनी आध्यात्मिक यात्रा शुरू करने के लिए तैयार हैं?",
  footerDesc: "नलखेड़ा सिद्ध पीठ में प्रामाणिक बगलामुखी हवन एवं ज्योतिष परामर्श सेवाएं।",
  footerQuickLinks: "मुख्य लिंक",
  footerContact: "संपर्क करें",
  footerPhone: "फ़ोन",
  footerRights: "बगलामुखी सिद्धि। सर्वाधिकार सुरक्षित।",

  aboutTitle: "माँ बगलामुखी मंदिर, नलखेड़ा के बारे में",
  aboutHistoryTitle: "मंदिर का इतिहास",
  aboutHistoryDesc:
    "माँ बगलामुखी मंदिर मध्य प्रदेश के आगर-मालवा जिले के नलखेड़ा में लखुंदर नदी के तट पर स्थित है और उज्जैन से लगभग 100 किलोमीटर दूर है। मंदिर समिति की आधिकारिक वेबसाइट के अनुसार, मंदिर का संबंध पांडव काल से बताया गया है और इसे 500 वर्ष से अधिक पुराना वर्णित किया गया है। मंदिर में मध्य में माँ बगलामुखी तथा उनके साथ माँ महालक्ष्मी और माँ सरस्वती की पूजा की जाती है।",
  aboutAcharyaTitle: "आचार्य आशुतोष जोशी के बारे में",
  aboutAcharyaDesc:
    "पंडित आशुतोष जोशी माँ बगलामुखी मंदिर, नलखेड़ा से जुड़े पंडित हैं, जो भक्तों के लिए प्रामाणिक वैदिक अनुष्ठान और हवन करते हैं। शास्त्रों एवं परंपरा के गहन ज्ञान के साथ, वे भक्तों को व्यक्तिगत पूजा, हवन एवं ज्योतिष परामर्श में मार्गदर्शन देते हैं।",

  timingsTitle: "मंदिर का समय",
  winterTitle: "दैनिक दर्शन समय",
  summerTitle: "नवरात्रि एवं विशेष पर्व का समय",
  morningAarti: "मंगला आरती: सुबह 6:00 बजे",
  templeOpens: "दर्शन: सुबह 6:00 बजे से रात 9:30 बजे तक",
  eveningAartiWinter: "संध्या आरती: शाम 7:30 बजे",
  templeClosesWinter: "दैनिक दर्शन समाप्त: रात 9:30 बजे",
  eveningAartiSummer: "विशेष पर्व पर दर्शन: सुबह 6:00 बजे से रात 11:00 बजे तक",
  templeClosesSummer: "विशेष पर्व पर दर्शन समाप्त: रात 11:00 बजे",

  pujasTitle: "हमारी पूजाएं एवं सेवाएं",
  pujasSubtitle:
    "नलखेड़ा सिद्ध पीठ में प्रामाणिक वैदिक अनुष्ठान। “यह पूजा बुक करें” दबाएँ, पंडित जी आपसे संपर्क करेंगे।",
  pujasMainTitle: "मुख्य पूजाएं",
  pujasPurposeTitle: "विशेष मनोकामना हेतु पूजा",
  bookThisPuja: "यह पूजा बुक करें →",
  notSureTitle: "समझ नहीं आ रहा कौन सी पूजा सही है?",
  notSureDesc: "व्यक्तिगत मार्गदर्शन हेतु सीधे पंडित आशुतोष जोशी से संपर्क करें।",
  contactUs: "संपर्क करें",

  contactTitle: "अपनी पूजा बुक करें / संपर्क करें",
  contactSubtitle: "सीधे कॉल या WhatsApp करें, या नीचे छोटा सा फॉर्म भरें। पंडित जी आपसे संपर्क करेंगे।",
  whatsappUs: "WhatsApp करें",
  callNow: "अभी कॉल करें",

  formTitle: "3 आसान चरणों में बुक करें",
  formSubtitle: "अपना नाम, फ़ोन नंबर लिखें और पूजा चुनें। बस इतना ही।",
  formName: "आपका नाम",
  formNamePlaceholder: "उदाहरण: रमेश शर्मा",
  formPhone: "मोबाइल नंबर",
  formPhonePlaceholder: "उदाहरण: 98765 43210",
  formPhoneHint: "10 अंकों का मोबाइल नंबर",
  formPuja: "आप कौन सी पूजा करवाना चाहते हैं?",
  formPujaPlaceholder: "— पूजा चुनने के लिए यहाँ दबाएँ —",
  formPujaGroupMain: "मुख्य पूजाएं",
  formPujaGroupPurpose: "विशेष मनोकामना हेतु पूजा",
  formPujaGroupOther: "कुछ और",
  formOtherLabel: "कृपया अपनी पूजा या आवश्यकता लिखें",
  formOtherPlaceholder: "यहाँ लिखें",
  formDesc: "पंडित जी को और कुछ बताना है? (वैकल्पिक)",
  formDescPlaceholder: "उदाहरण: पसंदीदा तारीख, शहर, या आपका प्रश्न",
  sendRequest: "WhatsApp पर भेजें",
  sending: "WhatsApp खुल रहा है…",
  formWhatsAppNote: "WhatsApp खुलेगा और आपका संदेश तैयार होगा। वहाँ हरे रंग का भेजें ➤ बटन ज़रूर दबाएँ।",
  errName: "कृपया अपना नाम लिखें।",
  errPhone: "कृपया मोबाइल नंबर जाँचें। इसमें 10 अंक होने चाहिए, जैसे 98765 43210।",
  errPuja: "कृपया सूची में से एक पूजा चुनें।",
  errOther: "कृपया लिखें कि आपको कौन सी पूजा या सहायता चाहिए।",
  errFix: "कृपया लाल रंग से दिखाई गई जानकारी ठीक करें।",

  waHello: "नमस्ते पंडित जी 🙏",
  waIntro: "मुझे पूजा बुक करनी है।",
  waName: "नाम",
  waPuja: "पूजा",
  waPhone: "फ़ोन",
  waDetails: "विवरण",

  templeName: "माँ बगलामुखी मंदिर",
  templeAddress: "चापीहेड़ा रोड, नलखेड़ा, आगर मालवा जिला, मध्य प्रदेश — 465445",

  galleryTitle: "मंदिर गैलरी",
  gallerySubtitle: "माँ बगलामुखी मंदिर, नलखेड़ा की प्रामाणिक तस्वीरें।",
  galleryLoading: "गैलरी लोड हो रही है…",
  galleryEmpty: "और प्रामाणिक तस्वीरें जल्द आ रही हैं।",
  galleryError: "गैलरी लोड नहीं हो सकी। कृपया थोड़ी देर बाद फिर कोशिश करें।",
  gallerySetup: "गैलरी जल्द ही उपलब्ध होगी।",
};

export const translations = { en, hi };