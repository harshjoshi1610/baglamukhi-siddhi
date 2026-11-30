// Articles at /blog/<slug>. Each one answers a question people search for and
// links to the matching hawan or mandir page. Add a new object to POSTS to
// publish another article; it appears in the blog list and the sitemap.

export type BlogSection = { heading: string; paragraphs: string[]; list?: string[] };
export type BlogText = {
  title: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  intro: string;
  sections: BlogSection[];
  /** Internal links shown at the end of the article. */
  related: { href: string; label: string }[];
};
export type BlogPost = {
  slug: string;
  published: string; // YYYY-MM-DD
  updated: string;
  en: BlogText;
  hi: BlogText;
};

export const POSTS: BlogPost[] = [
  {
    slug: "what-is-baglamukhi-hawan",
    published: "2026-11-30",
    updated: "2026-11-30",
    en: {
      title: "What is Baglamukhi Hawan? Meaning, vidhi and why devotees go to Nalkheda",
      metaTitle: "What is Baglamukhi Hawan? Meaning, Vidhi & Nalkheda",
      description: "A simple guide to Maa Baglamukhi Hawan: who Maa Baglamukhi is, how the hawan is performed, the yellow samagri, Mirchi Hawan, and why Nalkheda is special.",
      keywords: ["what is Baglamukhi Hawan", "Baglamukhi Hawan vidhi", "Baglamukhi Hawan benefits", "Baglamukhi Hawan Nalkheda"],
      intro: "Baglamukhi Hawan is a fire ritual dedicated to Maa Baglamukhi, one of the ten Mahavidyas. Devotees offer it as a prayer for protection, strength and the stilling of whatever stands against them. This guide explains the basics in plain words.",
      sections: [
        {
          heading: "Who is Maa Baglamukhi?",
          paragraphs: [
            "Maa Baglamukhi is the eighth of the ten Mahavidyas. She is also called Pitambara, the goddess dressed in yellow, and Brahmastra Vidya. Her power is stambhan: stilling or restraining. In her best-known image she holds the tongue of a demon and raises a club, a picture of hostile speech and harmful intent being stopped.",
            "Because of this, devotees pray to her when they face enemies, disputes, court cases or persistent negativity, and also simply out of devotion.",
          ],
        },
        {
          heading: "How is Baglamukhi Hawan performed?",
          paragraphs: ["The exact vidhi depends on the sankalp, but a Baglamukhi Hawan usually follows these steps:"],
          list: [
            "Ganesh pujan and kalash sthapana",
            "Sankalp with the devotee's name, gotra and intention",
            "Baglamukhi mantra jaap, often with the Baglamukhi kavach or stotra",
            "Ahutis of haldi, peeli sarson, ghee and other yellow offerings into the sacred fire",
            "Purnahuti and aarti",
          ],
        },
        {
          heading: "Why yellow?",
          paragraphs: [
            "Yellow is dear to Maa Baglamukhi. Haldi, yellow mustard, chana dal, yellow flowers and yellow cloth are used in her worship, the jaap is often done on a haldi mala, and devotees try to wear yellow during the hawan.",
          ],
        },
        {
          heading: "What is Mirchi Hawan?",
          paragraphs: [
            "In Mirchi Hawan, whole dried red chillies are offered into the fire along with the usual samagri. It is a fierce offering associated with burning away negativity and is especially well known in Nalkheda.",
          ],
        },
        {
          heading: "Why do devotees come to Nalkheda?",
          paragraphs: [
            "Maa Baglamukhi Mandir in Nalkheda, Agar Malwa district, Madhya Pradesh, stands on the bank of the Lakhundar river and is regarded as a Siddh Peeth. The temple is associated with the Pandava era, and Maa Baglamukhi is worshipped there with Maa Mahalakshmi and Maa Saraswati. For many devotees, a hawan in Nalkheda carries special meaning.",
            "If you cannot travel, the hawan can be performed in Nalkheda with you joining by video call.",
          ],
        },
        {
          heading: "A note on results",
          paragraphs: [
            "A hawan is worship and prayer. Its fruit rests on faith and the grace of the goddess, and no honest pandit can promise a particular outcome. What a good Acharya can do is understand your situation, take the sankalp correctly and perform the ritual with care.",
          ],
        },
      ],
      related: [
        { href: "/baglamukhi-hawan", label: "Book Baglamukhi Hawan in Nalkheda" },
        { href: "/baglamukhi-hawan/mirchi-hawan", label: "Baglamukhi Mirchi Hawan" },
        { href: "/baglamukhi-hawan/online-hawan", label: "Online Baglamukhi Hawan" },
      ],
    },
    hi: {
      title: "बगलामुखी हवन क्या है? महत्व, विधि और भक्त नलखेड़ा क्यों आते हैं",
      metaTitle: "बगलामुखी हवन क्या है? महत्व, विधि और नलखेड़ा",
      description: "माँ बगलामुखी हवन की सरल जानकारी: माँ बगलामुखी कौन हैं, हवन कैसे होता है, पीली सामग्री, मिर्ची हवन और नलखेड़ा का विशेष महत्व।",
      keywords: ["बगलामुखी हवन क्या है", "बगलामुखी हवन विधि", "बगलामुखी हवन के लाभ", "बगलामुखी हवन नलखेड़ा"],
      intro: "बगलामुखी हवन दस महाविद्याओं में से एक माँ बगलामुखी को समर्पित अग्नि अनुष्ठान है। भक्त इसे रक्षा, शक्ति और अपने विरुद्ध खड़ी हर बाधा के स्तंभन की प्रार्थना के रूप में करते हैं। यह लेख सरल शब्दों में मूल बातें बताता है।",
      sections: [
        {
          heading: "माँ बगलामुखी कौन हैं?",
          paragraphs: [
            "माँ बगलामुखी दस महाविद्याओं में आठवीं हैं। उन्हें पीताम्बरा, यानी पीले वस्त्र धारण करने वाली देवी, और ब्रह्मास्त्र विद्या भी कहा जाता है। उनकी शक्ति स्तंभन है: रोकना या थाम देना। उनके प्रसिद्ध स्वरूप में वे राक्षस की जिह्वा पकड़े और गदा उठाए हैं, जो विरोधी वाणी और बुरे इरादों के रुकने का प्रतीक है।",
            "इसीलिए भक्त शत्रु, विवाद, कोर्ट केस या लगातार नकारात्मकता के समय और केवल भक्ति भाव से भी माँ की उपासना करते हैं।",
          ],
        },
        {
          heading: "बगलामुखी हवन कैसे होता है?",
          paragraphs: ["विधि संकल्प पर निर्भर करती है, पर बगलामुखी हवन प्रायः इन चरणों में होता है:"],
          list: [
            "गणेश पूजन और कलश स्थापना",
            "यजमान के नाम, गोत्र और मनोकामना के साथ संकल्प",
            "बगलामुखी मंत्र जाप, प्रायः बगलामुखी कवच या स्तोत्र के साथ",
            "हल्दी, पीली सरसों, घी और अन्य पीले पदार्थों की आहुति",
            "पूर्णाहुति और आरती",
          ],
        },
        {
          heading: "पीला रंग क्यों?",
          paragraphs: [
            "पीला रंग माँ बगलामुखी को प्रिय है। उनकी पूजा में हल्दी, पीली सरसों, चने की दाल, पीले फूल और पीला वस्त्र उपयोग होते हैं, जाप प्रायः हल्दी की माला से होता है और भक्त हवन के समय पीले वस्त्र पहनने का प्रयास करते हैं।",
          ],
        },
        {
          heading: "मिर्ची हवन क्या है?",
          paragraphs: [
            "मिर्ची हवन में सामान्य सामग्री के साथ साबुत सूखी लाल मिर्च की आहुति दी जाती है। यह उग्र आहुति नकारात्मकता को भस्म करने से जुड़ी है और नलखेड़ा में विशेष रूप से प्रसिद्ध है।",
          ],
        },
        {
          heading: "भक्त नलखेड़ा क्यों आते हैं?",
          paragraphs: [
            "मध्य प्रदेश के आगर मालवा जिले के नलखेड़ा में लखुंदर नदी के तट पर स्थित माँ बगलामुखी मंदिर सिद्ध पीठ माना जाता है। मंदिर का संबंध पांडव काल से बताया जाता है और यहाँ माँ बगलामुखी, माँ महालक्ष्मी और माँ सरस्वती के साथ पूजी जाती हैं। कई भक्तों के लिए नलखेड़ा में हवन का विशेष महत्व है।",
            "यदि आप यात्रा नहीं कर सकते, तो हवन नलखेड़ा में होगा और आप वीडियो कॉल से जुड़ सकते हैं।",
          ],
        },
        {
          heading: "फल के बारे में",
          paragraphs: [
            "हवन उपासना और प्रार्थना है। इसका फल श्रद्धा और माँ की कृपा पर निर्भर है, और कोई भी ईमानदार पंडित किसी निश्चित परिणाम का वादा नहीं कर सकता। एक अच्छे आचार्य आपकी स्थिति समझकर सही संकल्प लेते हैं और पूरी निष्ठा से अनुष्ठान करते हैं।",
          ],
        },
      ],
      related: [
        { href: "/baglamukhi-hawan", label: "नलखेड़ा में बगलामुखी हवन बुक करें" },
        { href: "/baglamukhi-hawan/mirchi-hawan", label: "बगलामुखी मिर्ची हवन" },
        { href: "/baglamukhi-hawan/online-hawan", label: "ऑनलाइन बगलामुखी हवन" },
      ],
    },
  },
  {
    slug: "how-to-reach-nalkheda-baglamukhi-mandir",
    published: "2026-11-30",
    updated: "2026-11-30",
    en: {
      title: "How to reach Nalkheda Baglamukhi Mandir from Indore, Ujjain and Bhopal",
      metaTitle: "How to Reach Nalkheda Baglamukhi Mandir | Indore, Ujjain",
      description: "Distances and travel options to Maa Baglamukhi Mandir, Nalkheda: nearest railway station (Shajapur), nearest airport (Indore), and road routes from Ujjain, Indore, Bhopal and Kota.",
      keywords: ["how to reach Nalkheda", "Ujjain to Nalkheda distance", "Indore to Nalkheda distance", "Nalkheda nearest railway station"],
      intro: "Nalkheda is a small town in Agar Malwa district, Madhya Pradesh, and the Maa Baglamukhi Mandir there draws devotees from across India. Here is how to get there.",
      sections: [
        {
          heading: "By train",
          paragraphs: [
            "The nearest railway station is Shajapur, about 58 km away. Ujjain, about 98 km away, is the larger junction with trains from Mumbai, Delhi, Hyderabad and Bengaluru. From either station, take a taxi or bus to Nalkheda.",
          ],
        },
        {
          heading: "By air",
          paragraphs: [
            "The nearest airport is Devi Ahilya Bai Holkar Airport in Indore, about 156 km away, with flights from Delhi, Mumbai, Hyderabad, Chennai, Bengaluru and Kolkata. Hire a taxi from the airport to Nalkheda.",
          ],
        },
        {
          heading: "By road",
          paragraphs: ["Nalkheda is well connected by road. Approximate distances:"],
          list: [
            "Ujjain – 98 km (via Agar, about 2 to 2.5 hours)",
            "Indore – 156 km",
            "Bhopal – 182 km",
            "Kota, Rajasthan – 191 km",
          ],
        },
        {
          heading: "Combine your trip with Ujjain",
          paragraphs: [
            "Many devotees plan Nalkheda together with darshan of Shri Mahakaleshwar in Ujjain, making a day trip from Ujjain to Nalkheda and back.",
          ],
        },
        {
          heading: "Planning a hawan during your visit",
          paragraphs: [
            "If you want a Baglamukhi Hawan while you are in Nalkheda, enquire before you travel so the date, muhurat and venue can be confirmed. Check the temple timings too: the mandir is usually open for darshan from 6 AM to 9 PM, and later during Navratri.",
          ],
        },
      ],
      related: [
        { href: "/nalkheda-baglamukhi-mandir", label: "Nalkheda Baglamukhi Mandir: timings and history" },
        { href: "/baglamukhi-hawan", label: "Book Baglamukhi Hawan in Nalkheda" },
        { href: "/contact", label: "Contact Acharya Aashutosh Joshi" },
      ],
    },
    hi: {
      title: "इंदौर, उज्जैन और भोपाल से नलखेड़ा बगलामुखी मंदिर कैसे पहुँचें",
      metaTitle: "नलखेड़ा बगलामुखी मंदिर कैसे पहुँचें | इंदौर, उज्जैन से",
      description: "नलखेड़ा के माँ बगलामुखी मंदिर तक की दूरी और यात्रा के साधन: निकटतम रेलवे स्टेशन (शाजापुर), निकटतम हवाई अड्डा (इंदौर) और उज्जैन, इंदौर, भोपाल व कोटा से सड़क मार्ग।",
      keywords: ["नलखेड़ा कैसे पहुँचें", "उज्जैन से नलखेड़ा दूरी", "इंदौर से नलखेड़ा दूरी", "नलखेड़ा निकटतम रेलवे स्टेशन"],
      intro: "नलखेड़ा मध्य प्रदेश के आगर मालवा जिले का छोटा सा नगर है और यहाँ का माँ बगलामुखी मंदिर पूरे भारत से भक्तों को आकर्षित करता है। यहाँ पहुँचने की जानकारी इस प्रकार है।",
      sections: [
        {
          heading: "रेल मार्ग से",
          paragraphs: [
            "सबसे निकट रेलवे स्टेशन शाजापुर है, लगभग 58 किमी दूर। लगभग 98 किमी दूर उज्जैन बड़ा जंक्शन है जहाँ मुंबई, दिल्ली, हैदराबाद और बेंगलुरु से ट्रेनें आती हैं। किसी भी स्टेशन से नलखेड़ा के लिए टैक्सी या बस लें।",
          ],
        },
        {
          heading: "हवाई मार्ग से",
          paragraphs: [
            "सबसे निकट हवाई अड्डा इंदौर का देवी अहिल्या बाई होलकर एयरपोर्ट है, लगभग 156 किमी दूर, जहाँ दिल्ली, मुंबई, हैदराबाद, चेन्नई, बेंगलुरु और कोलकाता से उड़ानें आती हैं। एयरपोर्ट से नलखेड़ा के लिए टैक्सी लें।",
          ],
        },
        {
          heading: "सड़क मार्ग से",
          paragraphs: ["नलखेड़ा सड़क मार्ग से अच्छी तरह जुड़ा है। अनुमानित दूरी:"],
          list: [
            "उज्जैन – 98 किमी (आगर होते हुए, लगभग 2 से 2.5 घंटे)",
            "इंदौर – 156 किमी",
            "भोपाल – 182 किमी",
            "कोटा, राजस्थान – 191 किमी",
          ],
        },
        {
          heading: "उज्जैन यात्रा के साथ जोड़ें",
          paragraphs: [
            "कई भक्त उज्जैन में श्री महाकालेश्वर दर्शन के साथ नलखेड़ा की यात्रा करते हैं और उज्जैन से एक दिन में नलखेड़ा आना-जाना कर लेते हैं।",
          ],
        },
        {
          heading: "यात्रा के दौरान हवन की योजना",
          paragraphs: [
            "यदि नलखेड़ा में रहते हुए बगलामुखी हवन कराना है, तो यात्रा से पहले पूछताछ करें ताकि तारीख, मुहूर्त और स्थान तय हो सके। मंदिर का समय भी देख लें: दर्शन प्रायः सुबह 6 से रात 9 बजे तक होते हैं और नवरात्रि में देर तक।",
          ],
        },
      ],
      related: [
        { href: "/nalkheda-baglamukhi-mandir", label: "नलखेड़ा बगलामुखी मंदिर: समय और इतिहास" },
        { href: "/baglamukhi-hawan", label: "नलखेड़ा में बगलामुखी हवन बुक करें" },
        { href: "/contact", label: "आचार्य आशुतोष जोशी से संपर्क करें" },
      ],
    },
  },
  {
    slug: "baglamukhi-jayanti-2027",
    published: "2026-11-30",
    updated: "2026-11-30",
    en: {
      title: "Baglamukhi Jayanti 2027: date, significance and how devotees observe it",
      metaTitle: "Baglamukhi Jayanti 2027 Date: Thursday, 13 May 2027",
      description: "Baglamukhi Jayanti 2027 falls on Thursday, 13 May 2027 (Vaishakha Shukla Ashtami). Its significance, how devotees observe it, and booking a hawan in Nalkheda.",
      keywords: ["Baglamukhi Jayanti 2027", "Baglamukhi Jayanti 2027 date", "Baglamukhi Ashtami", "Baglamukhi Jayanti Nalkheda"],
      intro: "Baglamukhi Jayanti marks the appearance of Maa Baglamukhi and is one of the most important days of the year for her devotees. In 2027 it falls on Thursday, 13 May.",
      sections: [
        {
          heading: "Baglamukhi Jayanti 2027 date",
          paragraphs: [
            "Baglamukhi Jayanti is observed every year on Vaishakha Shukla Ashtami, the eighth day of the bright half of the month of Vaishakh. In 2027 this falls on Thursday, 13 May 2027. Because tithi timings vary by location, confirm the exact muhurat for your city with the Acharya.",
          ],
        },
        {
          heading: "Why it matters",
          paragraphs: [
            "Devotees believe this is the day Maa Baglamukhi appeared. Hawan, jaap and anushthan performed on Jayanti are considered especially auspicious, and temples dedicated to her, including the Maa Baglamukhi Mandir in Nalkheda, see large gatherings.",
          ],
        },
        {
          heading: "How devotees observe it",
          paragraphs: ["Common observances include:"],
          list: [
            "A fast (vrat) for the day",
            "Wearing yellow and offering yellow flowers, haldi and yellow sweets",
            "Baglamukhi mantra jaap, often on a haldi mala",
            "Baglamukhi Hawan or the start or completion of an anushthan",
            "Bhajan, kirtan and darshan",
          ],
        },
        {
          heading: "Booking a hawan on Jayanti",
          paragraphs: [
            "Jayanti is one of the busiest days of the year in Nalkheda, so enquire early if you would like a hawan on the day, either in person or online.",
          ],
        },
      ],
      related: [
        { href: "/baglamukhi-hawan", label: "Book Baglamukhi Hawan in Nalkheda" },
        { href: "/baglamukhi-hawan/anushthan", label: "Maa Baglamukhi Anushthan" },
        { href: "/nalkheda-baglamukhi-mandir", label: "Nalkheda Baglamukhi Mandir timings" },
      ],
    },
    hi: {
      title: "बगलामुखी जयंती 2027: तिथि, महत्व और भक्त कैसे मनाते हैं",
      metaTitle: "बगलामुखी जयंती 2027 तिथि: गुरुवार, 13 मई 2027",
      description: "बगलामुखी जयंती 2027 गुरुवार, 13 मई 2027 (वैशाख शुक्ल अष्टमी) को है। इसका महत्व, भक्त कैसे मनाते हैं और नलखेड़ा में हवन की बुकिंग।",
      keywords: ["बगलामुखी जयंती 2027", "बगलामुखी जयंती 2027 तिथि", "बगलामुखी अष्टमी", "बगलामुखी जयंती नलखेड़ा"],
      intro: "बगलामुखी जयंती माँ बगलामुखी के प्राकट्य का दिन है और उनके भक्तों के लिए वर्ष के सबसे महत्वपूर्ण दिनों में से एक है। 2027 में यह गुरुवार, 13 मई को है।",
      sections: [
        {
          heading: "बगलामुखी जयंती 2027 की तिथि",
          paragraphs: [
            "बगलामुखी जयंती हर वर्ष वैशाख शुक्ल अष्टमी को मनाई जाती है। 2027 में यह गुरुवार, 13 मई 2027 को है। तिथि का समय स्थान के अनुसार बदलता है, इसलिए अपने शहर का सटीक मुहूर्त आचार्य से पूछ लें।",
          ],
        },
        {
          heading: "महत्व",
          paragraphs: [
            "भक्त मानते हैं कि इसी दिन माँ बगलामुखी का प्राकट्य हुआ था। जयंती पर किए गए हवन, जाप और अनुष्ठान विशेष शुभ माने जाते हैं और नलखेड़ा के माँ बगलामुखी मंदिर सहित उनके मंदिरों में भारी भीड़ होती है।",
          ],
        },
        {
          heading: "भक्त कैसे मनाते हैं",
          paragraphs: ["प्रचलित परंपराएं:"],
          list: [
            "दिन भर का व्रत",
            "पीले वस्त्र पहनना और पीले फूल, हल्दी व पीली मिठाई अर्पित करना",
            "बगलामुखी मंत्र जाप, प्रायः हल्दी की माला से",
            "बगलामुखी हवन या अनुष्ठान का आरंभ अथवा पूर्णता",
            "भजन, कीर्तन और दर्शन",
          ],
        },
        {
          heading: "जयंती पर हवन की बुकिंग",
          paragraphs: [
            "जयंती नलखेड़ा में वर्ष के सबसे व्यस्त दिनों में से है, इसलिए यदि उस दिन स्वयं आकर या ऑनलाइन हवन कराना है तो पहले से पूछताछ करें।",
          ],
        },
      ],
      related: [
        { href: "/baglamukhi-hawan", label: "नलखेड़ा में बगलामुखी हवन बुक करें" },
        { href: "/baglamukhi-hawan/anushthan", label: "माँ बगलामुखी अनुष्ठान" },
        { href: "/nalkheda-baglamukhi-mandir", label: "नलखेड़ा बगलामुखी मंदिर का समय" },
      ],
    },
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((post) => post.slug === slug);
}
