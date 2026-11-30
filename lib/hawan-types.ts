// Content for the individual hawan pages at /baglamukhi-hawan/<slug>.
// Each page targets one search phrase ("Baglamukhi Mirchi Hawan Nalkheda",
// "बगलामुखी शत्रु नाशक हवन" ...). Purposes are written as what devotees pray
// for, never as promised results. Dakshina is not published: it is told after
// discussing the sankalp.

import type { Lang } from "./i18n";

export type HawanTypeText = {
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  about: string[];
  purposes: string[];
  process: string[];
  samagri: string[];
  participation: string[];
  faqs: [string, string][];
};

export type HawanType = {
  slug: string;
  /** Pre-selected puja in the booking form (/contact?puja=...). */
  bookingId: string;
  en: HawanTypeText;
  hi: HawanTypeText;
};

export const HAWAN_TYPE_LABELS: Record<Lang, {
  whatIs: string;
  purposes: string;
  process: string;
  samagri: string;
  samagriNote: string;
  participation: string;
  faqs: string;
  dakshinaQ: string;
  dakshinaA: string;
  faithNote: string;
  book: string;
  call: string;
  otherTypes: string;
  allHawan: string;
  mandirGuide: string;
}> = {
  en: {
    whatIs: "About this hawan",
    purposes: "When devotees request it",
    process: "Vidhi: how the hawan is performed",
    samagri: "Samagri used",
    samagriNote: "The Acharya tells you which items he arranges and what, if anything, your family should bring.",
    participation: "Join in Nalkheda or online",
    faqs: "Frequently asked questions",
    dakshinaQ: "How is the dakshina decided?",
    dakshinaA: "Dakshina depends on the size of the ritual, the number of mantra jaap and ahutis and the number of pandits. Acharya Aashutosh Joshi tells you the dakshina and what it covers after understanding your sankalp, before anything is confirmed. Making an enquiry is free.",
    faithNote: "A hawan is an act of worship and prayer. Its fruit rests on faith and the grace of Maa Baglamukhi; no outcome can be promised.",
    book: "Enquire about this hawan",
    call: "Call Pandit Ji",
    otherTypes: "Other forms of Baglamukhi Hawan",
    allHawan: "All about Baglamukhi Hawan in Nalkheda",
    mandirGuide: "Nalkheda Baglamukhi Mandir: timings & how to reach",
  },
  hi: {
    whatIs: "इस हवन के बारे में",
    purposes: "भक्त यह हवन कब कराते हैं",
    process: "हवन की विधि",
    samagri: "हवन सामग्री",
    samagriNote: "आचार्य बताएंगे कि कौन सी सामग्री उनकी ओर से रहेगी और आपके परिवार को क्या लाना है, यदि कुछ लाना हो।",
    participation: "नलखेड़ा आकर या ऑनलाइन जुड़ें",
    faqs: "अक्सर पूछे जाने वाले प्रश्न",
    dakshinaQ: "दक्षिणा कैसे तय होती है?",
    dakshinaA: "दक्षिणा अनुष्ठान के स्वरूप, मंत्र जाप व आहुतियों की संख्या और पंडितों की संख्या पर निर्भर करती है। आचार्य आशुतोष जोशी आपका संकल्प समझकर, पुष्टि से पहले ही दक्षिणा और उसमें शामिल व्यवस्था बता देते हैं। पूछताछ पूरी तरह निःशुल्क है।",
    faithNote: "हवन उपासना और प्रार्थना है। इसका फल श्रद्धा और माँ बगलामुखी की कृपा पर निर्भर है; किसी परिणाम का वादा नहीं किया जा सकता।",
    book: "इस हवन के लिए पूछताछ करें",
    call: "पंडित जी को कॉल करें",
    otherTypes: "बगलामुखी हवन के अन्य प्रकार",
    allHawan: "नलखेड़ा में बगलामुखी हवन की पूरी जानकारी",
    mandirGuide: "नलखेड़ा बगलामुखी मंदिर: समय और कैसे पहुँचें",
  },
};

const ONLINE_EN = "Can't travel to Nalkheda? The sankalp can be taken in your name and gotra, and you can join the main part of the hawan on a video call. Ask about prasad arrangements for your city when you enquire.";
const ONLINE_HI = "नलखेड़ा नहीं आ सकते? आपके नाम और गोत्र से संकल्प लिया जा सकता है और आप हवन के मुख्य भाग में वीडियो कॉल से जुड़ सकते हैं। पूछताछ के समय अपने शहर के लिए प्रसाद की व्यवस्था के बारे में पूछें।";
const DATE_EN = "Share your preferred date, or ask the Acharya to suggest a muhurat. He confirms the date, the venue in Nalkheda and the arrangements with you personally before you travel.";
const DATE_HI = "अपनी पसंद की तारीख बताएं या आचार्य से शुभ मुहूर्त पूछें। यात्रा से पहले वे तारीख, नलखेड़ा में अनुष्ठान स्थल और सभी व्यवस्थाओं की पुष्टि आपसे स्वयं करते हैं।";

export const HAWAN_TYPES: HawanType[] = [
  {
    slug: "mirchi-hawan",
    bookingId: "hawan",
    en: {
      name: "Baglamukhi Mirchi Hawan",
      h1: "Baglamukhi Mirchi Hawan in Nalkheda",
      metaTitle: "Baglamukhi Mirchi Hawan in Nalkheda | Lal Mirch Hawan",
      metaDescription: "Baglamukhi Mirchi (red chilli) Hawan in Nalkheda with Acharya Aashutosh Joshi: meaning, vidhi, samagri, and how to join in person or online.",
      keywords: ["Baglamukhi Mirchi Hawan", "Mirchi Hawan Nalkheda", "Lal Mirch Hawan Baglamukhi", "Nalkheda Mirchi Hawan"],
      intro: "Mirchi Hawan is one of the best-known forms of Maa Baglamukhi worship in Nalkheda. Whole dried red chillies are offered into the sacred fire with the Baglamukhi mantra. Acharya Aashutosh Joshi conducts it according to your sankalp, in Nalkheda or with you joining online.",
      about: [
        "Maa Baglamukhi, the eighth of the ten Mahavidyas, is worshipped as Pitambara, the goddess dressed in yellow who stills harmful forces. In her worship, red chillies are a fierce offering associated with burning away negativity, and Nalkheda is one of the places where devotees most often ask for this form of hawan.",
        "Mirchi Hawan is performed together with the usual Baglamukhi samagri such as haldi, peeli sarson and ghee. The number of chillies, mantra jaap and ahutis is decided by the Acharya according to the sankalp, so no two Mirchi Hawans need be the same.",
      ],
      purposes: [
        "When facing hidden opposition or persistent negativity",
        "During enmity, rivalry or long-running disputes",
        "As a prayer for protection of the family, home or business",
        "After a period of repeated, unexplained obstacles",
      ],
      process: [
        "Ganesh pujan, kalash sthapana and invocation of Maa Baglamukhi",
        "Sankalp with your name, gotra and intention",
        "Baglamukhi mantra jaap by the Acharya",
        "Ahuti of red chillies with haldi, peeli sarson and ghee into the sacred fire",
        "Purnahuti, aarti and a prayer for the family",
      ],
      samagri: [
        "Whole dried red chillies (lal mirch)",
        "Haldi (turmeric) and haldi gaanth",
        "Peeli sarson (yellow mustard seeds)",
        "Cow ghee",
        "Yellow cloth, yellow flowers and chana dal",
        "Hawan samagri, samidha (sacred wood) and camphor",
      ],
      participation: [ONLINE_EN, DATE_EN],
      faqs: [
        ["Why are red chillies offered in Baglamukhi Hawan?", "In the Baglamukhi tradition, chillies are a fierce offering associated with burning away negativity and harmful influences. They are offered with the Baglamukhi mantra as guided by the Acharya."],
        ["Can Mirchi Hawan be done online?", "Yes. The sankalp is taken in your name and gotra and you can join by video call. Ask about prasad arrangements when you enquire."],
        ["Which day is good for Mirchi Hawan?", "Many devotees choose Ashtami, Navratri, Baglamukhi Jayanti or a muhurat suggested from their horoscope. The Acharya suggests a date that suits your sankalp."],
        ["Is Mirchi Hawan different from the regular Baglamukhi Hawan?", "The worship and mantra are the same. Mirchi Hawan adds red chillies as a special ahuti, which devotees usually request when the prayer is for protection from opposition or negativity."],
      ],
    },
    hi: {
      name: "बगलामुखी मिर्ची हवन",
      h1: "नलखेड़ा में बगलामुखी मिर्ची हवन",
      metaTitle: "नलखेड़ा में बगलामुखी मिर्ची हवन | लाल मिर्च हवन",
      metaDescription: "नलखेड़ा में आचार्य आशुतोष जोशी द्वारा बगलामुखी मिर्ची (लाल मिर्च) हवन: महत्व, विधि, सामग्री और स्वयं आकर या ऑनलाइन जुड़ने की जानकारी।",
      keywords: ["बगलामुखी मिर्ची हवन", "नलखेड़ा मिर्ची हवन", "लाल मिर्च हवन"],
      intro: "मिर्ची हवन नलखेड़ा में माँ बगलामुखी की सबसे प्रसिद्ध उपासनाओं में से एक है। इसमें बगलामुखी मंत्र के साथ पवित्र अग्नि में साबुत सूखी लाल मिर्च की आहुति दी जाती है। आचार्य आशुतोष जोशी आपके संकल्प के अनुसार नलखेड़ा में या ऑनलाइन जुड़कर यह हवन कराते हैं।",
      about: [
        "दस महाविद्याओं में आठवीं, माँ बगलामुखी पीताम्बरा के रूप में पूजी जाती हैं, जो पीले वस्त्र धारण कर नकारात्मक शक्तियों का स्तंभन करती हैं। उनकी उपासना में लाल मिर्च उग्र आहुति मानी जाती है, जो नकारात्मकता को भस्म करने से जुड़ी है। नलखेड़ा उन स्थानों में है जहाँ भक्त सबसे अधिक यह हवन कराते हैं।",
        "मिर्ची हवन हल्दी, पीली सरसों और घी जैसी बगलामुखी हवन की सामान्य सामग्री के साथ होता है। मिर्च, मंत्र जाप और आहुतियों की संख्या आचार्य संकल्प के अनुसार तय करते हैं।",
      ],
      purposes: [
        "छिपे विरोध या लगातार नकारात्मकता का सामना करते समय",
        "शत्रुता, प्रतिस्पर्धा या लंबे विवाद के समय",
        "परिवार, घर या व्यापार की रक्षा की प्रार्थना के लिए",
        "बार-बार आ रही बाधाओं के बाद",
      ],
      process: [
        "गणेश पूजन, कलश स्थापना और माँ बगलामुखी का आवाहन",
        "आपके नाम, गोत्र और मनोकामना के साथ संकल्प",
        "आचार्य द्वारा बगलामुखी मंत्र जाप",
        "हल्दी, पीली सरसों और घी के साथ लाल मिर्च की आहुति",
        "पूर्णाहुति, आरती और परिवार के लिए प्रार्थना",
      ],
      samagri: [
        "साबुत सूखी लाल मिर्च",
        "हल्दी और हल्दी की गाँठ",
        "पीली सरसों",
        "गाय का घी",
        "पीला वस्त्र, पीले फूल और चने की दाल",
        "हवन सामग्री, समिधा और कपूर",
      ],
      participation: [ONLINE_HI, DATE_HI],
      faqs: [
        ["बगलामुखी हवन में लाल मिर्च क्यों चढ़ाई जाती है?", "बगलामुखी परंपरा में मिर्च उग्र आहुति मानी जाती है, जो नकारात्मकता और बुरे प्रभाव को भस्म करने से जुड़ी है। आचार्य के मार्गदर्शन में इसे बगलामुखी मंत्र के साथ अर्पित किया जाता है।"],
        ["क्या मिर्ची हवन ऑनलाइन हो सकता है?", "हाँ। आपके नाम और गोत्र से संकल्प लिया जाता है और आप वीडियो कॉल से जुड़ सकते हैं। प्रसाद की व्यवस्था के बारे में पूछताछ के समय पूछें।"],
        ["मिर्ची हवन के लिए कौन सा दिन अच्छा है?", "कई भक्त अष्टमी, नवरात्रि, बगलामुखी जयंती या कुंडली के अनुसार मुहूर्त चुनते हैं। आचार्य आपके संकल्प के अनुसार तारीख बताते हैं।"],
        ["मिर्ची हवन और सामान्य बगलामुखी हवन में क्या अंतर है?", "उपासना और मंत्र वही रहते हैं। मिर्ची हवन में लाल मिर्च की विशेष आहुति जुड़ती है, जो भक्त प्रायः विरोध या नकारात्मकता से रक्षा की प्रार्थना के लिए कराते हैं।"],
      ],
    },
  },
  {
    slug: "shatru-nashak-hawan",
    bookingId: "hawan",
    en: {
      name: "Baglamukhi Shatru Nashak Hawan",
      h1: "Baglamukhi Shatru Nashak Hawan in Nalkheda",
      metaTitle: "Baglamukhi Shatru Nashak Hawan in Nalkheda | Shatru Badha",
      metaDescription: "Baglamukhi Shatru Nashak (Shatru Badha Nivaran) Hawan in Nalkheda: why devotees request it, vidhi, samagri and online participation with Acharya Aashutosh Joshi.",
      keywords: ["Baglamukhi Shatru Nashak Hawan", "Shatru Badha Nivaran Hawan", "Baglamukhi Hawan for enemies", "Shatru Nashak Puja Nalkheda"],
      intro: "Maa Baglamukhi is worshipped above all as the goddess who stills the speech, plans and power of those who mean harm. Shatru Nashak Hawan, also called Shatru Badha Nivaran Hawan, is the prayer devotees offer to her when they feel surrounded by opposition. Acharya Aashutosh Joshi conducts it in Nalkheda according to your sankalp.",
      about: [
        "Her best-known mantra asks the goddess to still the speech, face and feet of the wicked, which is why Baglamukhi worship is so closely tied to protection from enemies. In the Shatru Nashak Hawan, this mantra is recited with focused sankalp and offered into the sacred fire.",
        "The 'enemy' in this prayer is not only a person. Devotees also pray for relief from jealousy, false accusations, negativity around the home and anything that blocks their progress. The Acharya listens to your situation and decides the jaap and ahutis accordingly.",
      ],
      purposes: [
        "Hidden opposition or conspiracy at work or in business",
        "Conflict and bitterness within the family or with neighbours",
        "False allegations, gossip or ill-wishing",
        "A prayer for courage, steadiness and protection in a difficult phase",
      ],
      process: [
        "Ganesh pujan, kalash sthapana and Gauri-Ganesh invocation",
        "Sankalp naming the devotee, gotra and the trouble faced",
        "Baglamukhi mantra jaap, often with Baglamukhi Kavach path",
        "Ahutis with haldi, peeli sarson, ghee and, if the Acharya advises, red chillies",
        "Purnahuti, aarti and prayer for protection",
      ],
      samagri: [
        "Haldi and haldi gaanth",
        "Peeli sarson (yellow mustard seeds)",
        "Cow ghee",
        "Yellow cloth, yellow flowers and chana dal",
        "Red chillies, when included by the Acharya",
        "Hawan samagri, samidha and camphor",
      ],
      participation: [ONLINE_EN, DATE_EN],
      faqs: [
        ["Does Shatru Nashak Hawan harm anyone?", "No. The prayer is for protection and for stilling harmful intentions, not for hurting anyone. Maa Baglamukhi is asked to restrain negativity and protect the devotee."],
        ["Can I do Shatru Nashak Hawan without the other person knowing?", "The hawan is your own prayer and sankalp. Only your details, such as your name and gotra, are needed."],
        ["Is Mirchi Hawan part of Shatru Nashak Hawan?", "It can be. Many devotees combine both. The Acharya advises whether to include red chillies after understanding your situation."],
        ["How many days does it take?", "A single-day hawan is common. For a longer prayer, the Acharya may suggest a Baglamukhi Anushthan with mantra jaap over several days followed by hawan."],
      ],
    },
    hi: {
      name: "बगलामुखी शत्रु नाशक हवन",
      h1: "नलखेड़ा में बगलामुखी शत्रु नाशक हवन",
      metaTitle: "नलखेड़ा में बगलामुखी शत्रु नाशक हवन | शत्रु बाधा निवारण",
      metaDescription: "नलखेड़ा में बगलामुखी शत्रु नाशक (शत्रु बाधा निवारण) हवन: भक्त क्यों कराते हैं, विधि, सामग्री और आचार्य आशुतोष जोशी के साथ ऑनलाइन भागीदारी।",
      keywords: ["बगलामुखी शत्रु नाशक हवन", "शत्रु बाधा निवारण हवन", "शत्रु नाश पूजा नलखेड़ा"],
      intro: "माँ बगलामुखी विशेष रूप से उस देवी के रूप में पूजी जाती हैं जो बुरा चाहने वालों की वाणी, योजनाओं और शक्ति का स्तंभन करती हैं। शत्रु नाशक हवन, जिसे शत्रु बाधा निवारण हवन भी कहते हैं, वह प्रार्थना है जो भक्त विरोध से घिरे होने पर माँ से करते हैं। आचार्य आशुतोष जोशी आपके संकल्प के अनुसार नलखेड़ा में यह हवन कराते हैं।",
      about: [
        "माँ का प्रसिद्ध मंत्र दुष्टों की वाणी, मुख और पद के स्तंभन की प्रार्थना करता है, इसीलिए बगलामुखी उपासना शत्रुओं से रक्षा से जुड़ी है। शत्रु नाशक हवन में इसी मंत्र का एकाग्र संकल्प के साथ जाप कर अग्नि में आहुति दी जाती है।",
        "इस प्रार्थना में 'शत्रु' केवल कोई व्यक्ति नहीं है। भक्त ईर्ष्या, झूठे आरोप, घर की नकारात्मकता और उन्नति में आ रही हर बाधा से मुक्ति की प्रार्थना भी करते हैं। आचार्य आपकी स्थिति सुनकर जाप और आहुतियाँ तय करते हैं।",
      ],
      purposes: [
        "कार्यस्थल या व्यापार में छिपा विरोध या षड्यंत्र",
        "परिवार में या पड़ोसियों से कलह और कटुता",
        "झूठे आरोप, निंदा या बुरी नज़र",
        "कठिन समय में साहस, स्थिरता और रक्षा की प्रार्थना",
      ],
      process: [
        "गणेश पूजन, कलश स्थापना और गौरी-गणेश आवाहन",
        "यजमान के नाम, गोत्र और समस्या के साथ संकल्प",
        "बगलामुखी मंत्र जाप, प्रायः बगलामुखी कवच पाठ के साथ",
        "हल्दी, पीली सरसों, घी और आचार्य की सलाह पर लाल मिर्च की आहुति",
        "पूर्णाहुति, आरती और रक्षा की प्रार्थना",
      ],
      samagri: [
        "हल्दी और हल्दी की गाँठ",
        "पीली सरसों",
        "गाय का घी",
        "पीला वस्त्र, पीले फूल और चने की दाल",
        "लाल मिर्च, यदि आचार्य शामिल करें",
        "हवन सामग्री, समिधा और कपूर",
      ],
      participation: [ONLINE_HI, DATE_HI],
      faqs: [
        ["क्या शत्रु नाशक हवन से किसी का अहित होता है?", "नहीं। यह प्रार्थना रक्षा और बुरे इरादों के स्तंभन के लिए है, किसी को हानि पहुँचाने के लिए नहीं। माँ बगलामुखी से नकारात्मकता रोकने और यजमान की रक्षा की प्रार्थना की जाती है।"],
        ["क्या दूसरे व्यक्ति की जानकारी के बिना यह हवन हो सकता है?", "हवन आपकी अपनी प्रार्थना और संकल्प है। इसके लिए केवल आपकी जानकारी, जैसे नाम और गोत्र, चाहिए।"],
        ["क्या मिर्ची हवन शत्रु नाशक हवन का भाग है?", "हो सकता है। कई भक्त दोनों साथ कराते हैं। आपकी स्थिति समझकर आचार्य बताते हैं कि लाल मिर्च शामिल करनी है या नहीं।"],
        ["इसमें कितने दिन लगते हैं?", "प्रायः एक दिन का हवन होता है। लंबी प्रार्थना के लिए आचार्य कई दिनों के मंत्र जाप और फिर हवन वाला बगलामुखी अनुष्ठान सुझा सकते हैं।"],
      ],
    },
  },
  {
    slug: "court-case-hawan",
    bookingId: "hawan",
    en: {
      name: "Baglamukhi Hawan for Court Cases",
      h1: "Baglamukhi Hawan for Court Cases in Nalkheda",
      metaTitle: "Baglamukhi Hawan for Court Case in Nalkheda | Vijay Hawan",
      metaDescription: "Baglamukhi Hawan for court cases and legal disputes (Vijay Hawan) in Nalkheda with Acharya Aashutosh Joshi: meaning, vidhi, samagri and online participation.",
      keywords: ["Baglamukhi Hawan for court case", "Baglamukhi Puja for court case", "Vijay Hawan Nalkheda", "court case puja Nalkheda"],
      intro: "Maa Baglamukhi is traditionally worshipped by devotees going through court cases and legal disputes, as the goddess of stambhan who stills opposing speech and arguments. Acharya Aashutosh Joshi conducts this hawan, often called Vijay Hawan, in Nalkheda or with you joining online.",
      about: [
        "Baglamukhi is described as Brahmastra Vidya, and her worship centres on vak-stambhan: stilling hostile speech. That is why, for generations, people facing litigation, disputes over property or false cases have turned to her with a prayer for truth to prevail.",
        "The hawan is a spiritual prayer for strength, clarity and a fair outcome. It is not a substitute for legal advice, and devotees continue to follow their lawyer's guidance alongside their worship.",
      ],
      purposes: [
        "Pending court cases or legal notices",
        "Property, inheritance or business disputes",
        "False complaints or allegations",
        "A prayer for calm and confidence before a hearing",
      ],
      process: [
        "Ganesh pujan and kalash sthapana",
        "Sankalp with your name, gotra and the matter you pray about",
        "Baglamukhi mantra jaap with Baglamukhi stotra or kavach",
        "Ahutis with haldi, peeli sarson, ghee and yellow offerings",
        "Purnahuti and aarti; many devotees time the hawan before an important hearing",
      ],
      samagri: [
        "Haldi and haldi gaanth",
        "Peeli sarson",
        "Cow ghee",
        "Yellow cloth, yellow flowers, yellow sweets and chana dal",
        "Hawan samagri, samidha and camphor",
      ],
      participation: [ONLINE_EN, DATE_EN],
      faqs: [
        ["Should I do the hawan before the hearing date?", "Many devotees prefer to complete it before an important hearing. Share your hearing date when you enquire so the Acharya can suggest a suitable muhurat."],
        ["Do I need to share case details?", "Only what you are comfortable sharing. Your name, gotra and a short description of the matter are enough for the sankalp."],
        ["Can someone from my family sit for the hawan on my behalf?", "Yes, a family member can attend, or you can join online while the sankalp is taken in your name."],
        ["Does the hawan replace legal action?", "No. The hawan is a prayer for strength and a just outcome. Continue to follow your lawyer's advice."],
      ],
    },
    hi: {
      name: "कोर्ट केस के लिए बगलामुखी हवन",
      h1: "नलखेड़ा में कोर्ट केस के लिए बगलामुखी हवन",
      metaTitle: "कोर्ट केस के लिए बगलामुखी हवन, नलखेड़ा | विजय हवन",
      metaDescription: "नलखेड़ा में आचार्य आशुतोष जोशी द्वारा कोर्ट केस और कानूनी विवाद के लिए बगलामुखी हवन (विजय हवन): महत्व, विधि, सामग्री और ऑनलाइन भागीदारी।",
      keywords: ["कोर्ट केस के लिए बगलामुखी हवन", "बगलामुखी विजय हवन", "मुकदमे के लिए बगलामुखी पूजा"],
      intro: "कोर्ट केस और कानूनी विवाद से गुजर रहे भक्त परंपरा से माँ बगलामुखी की उपासना करते हैं, क्योंकि वे स्तंभन की देवी हैं जो विरोधी वाणी और तर्कों को रोकती हैं। आचार्य आशुतोष जोशी यह हवन, जिसे विजय हवन भी कहते हैं, नलखेड़ा में या ऑनलाइन जुड़कर कराते हैं।",
      about: [
        "माँ बगलामुखी को ब्रह्मास्त्र विद्या कहा गया है और उनकी उपासना का केंद्र वाक्-स्तंभन है, यानी विरोधी वाणी को रोकना। इसीलिए पीढ़ियों से मुकदमे, संपत्ति विवाद या झूठे केस का सामना करने वाले लोग सत्य की विजय की प्रार्थना के साथ माँ की शरण लेते हैं।",
        "यह हवन शक्ति, स्पष्टता और न्यायपूर्ण परिणाम की आध्यात्मिक प्रार्थना है। यह कानूनी सलाह का विकल्प नहीं है; भक्त उपासना के साथ अपने वकील की सलाह का पालन करते रहते हैं।",
      ],
      purposes: [
        "लंबित कोर्ट केस या कानूनी नोटिस",
        "संपत्ति, उत्तराधिकार या व्यापारिक विवाद",
        "झूठी शिकायत या आरोप",
        "सुनवाई से पहले शांति और आत्मविश्वास की प्रार्थना",
      ],
      process: [
        "गणेश पूजन और कलश स्थापना",
        "आपके नाम, गोत्र और विषय के साथ संकल्प",
        "बगलामुखी स्तोत्र या कवच के साथ बगलामुखी मंत्र जाप",
        "हल्दी, पीली सरसों, घी और पीले पदार्थों की आहुति",
        "पूर्णाहुति और आरती; कई भक्त महत्वपूर्ण सुनवाई से पहले हवन कराते हैं",
      ],
      samagri: [
        "हल्दी और हल्दी की गाँठ",
        "पीली सरसों",
        "गाय का घी",
        "पीला वस्त्र, पीले फूल, पीली मिठाई और चने की दाल",
        "हवन सामग्री, समिधा और कपूर",
      ],
      participation: [ONLINE_HI, DATE_HI],
      faqs: [
        ["क्या सुनवाई से पहले हवन कराना चाहिए?", "कई भक्त महत्वपूर्ण सुनवाई से पहले हवन पूरा कराना पसंद करते हैं। पूछताछ के समय सुनवाई की तारीख बताएं ताकि आचार्य उचित मुहूर्त बता सकें।"],
        ["क्या केस का विवरण बताना ज़रूरी है?", "उतना ही बताएं जितना आप सहज हों। संकल्प के लिए आपका नाम, गोत्र और विषय का संक्षिप्त विवरण पर्याप्त है।"],
        ["क्या परिवार का कोई सदस्य मेरी ओर से हवन में बैठ सकता है?", "हाँ, परिवार का सदस्य उपस्थित हो सकता है, या आप ऑनलाइन जुड़ सकते हैं और संकल्प आपके नाम से लिया जाएगा।"],
        ["क्या हवन कानूनी कार्रवाई का विकल्प है?", "नहीं। हवन शक्ति और न्यायपूर्ण परिणाम की प्रार्थना है। अपने वकील की सलाह का पालन करते रहें।"],
      ],
    },
  },
  {
    slug: "vyapar-vriddhi-hawan",
    bookingId: "hawan",
    en: {
      name: "Baglamukhi Hawan for Business Growth",
      h1: "Baglamukhi Vyapar Vriddhi Hawan in Nalkheda",
      metaTitle: "Baglamukhi Hawan for Business Growth, Nalkheda | Vyapar Vriddhi",
      metaDescription: "Baglamukhi Vyapar Vriddhi Hawan in Nalkheda: a prayer for business growth and removal of obstacles in work. Vidhi, samagri and booking with Acharya Aashutosh Joshi.",
      keywords: ["Baglamukhi Hawan for business", "Vyapar Vriddhi Hawan", "Baglamukhi Puja for business growth", "Vyapar Badha Nivaran"],
      intro: "Business owners and professionals come to Nalkheda to pray to Maa Baglamukhi when their work faces stiff competition, losses or repeated blocks. Vyapar Vriddhi Hawan is a prayer for steady growth and protection of livelihood. Acharya Aashutosh Joshi conducts it according to your sankalp.",
      about: [
        "Maa Baglamukhi is worshipped together with Mahalakshmi and Saraswati at Nalkheda, and devotees pray to her to still the forces that block progress: unfair competition, envy, disputes with partners and plain bad luck.",
        "The sankalp can be taken for a shop, factory, firm or a new venture. Some families perform this hawan before an opening, at the start of a financial year or on Diwali and Akshaya Tritiya.",
      ],
      purposes: [
        "Repeated losses or a long slow period in business",
        "Unfair competition, envy or disputes with partners",
        "Before opening a new shop, office or venture",
        "Recovering stuck payments or overcoming financial blocks",
      ],
      process: [
        "Ganesh pujan, kalash sthapana and Lakshmi invocation",
        "Sankalp with your name, gotra and the name of the business",
        "Baglamukhi mantra jaap",
        "Ahutis with haldi, peeli sarson, ghee and yellow offerings",
        "Purnahuti, aarti and prayer for the business",
      ],
      samagri: [
        "Haldi and haldi gaanth",
        "Peeli sarson",
        "Cow ghee",
        "Yellow cloth, yellow flowers and chana dal",
        "Kamal gatta and other Lakshmi offerings, if included",
        "Hawan samagri, samidha and camphor",
      ],
      participation: [ONLINE_EN, DATE_EN],
      faqs: [
        ["Can the sankalp be taken in the name of my firm?", "Yes. The sankalp can include the name of your business along with your own name and gotra."],
        ["Can partners join the hawan?", "Yes. Partners and family members can attend in Nalkheda or join online."],
        ["Is there a good time for Vyapar Vriddhi Hawan?", "Devotees often choose Navratri, Diwali, Akshaya Tritiya, Baglamukhi Jayanti or a muhurat from their horoscope. The Acharya will suggest one."],
        ["Can this be combined with Shatru Nashak Hawan?", "Yes, if your business faces opposition or disputes. Tell the Acharya your situation and he will advise."],
      ],
    },
    hi: {
      name: "व्यापार वृद्धि के लिए बगलामुखी हवन",
      h1: "नलखेड़ा में बगलामुखी व्यापार वृद्धि हवन",
      metaTitle: "व्यापार वृद्धि के लिए बगलामुखी हवन, नलखेड़ा",
      metaDescription: "नलखेड़ा में बगलामुखी व्यापार वृद्धि हवन: व्यापार में उन्नति और काम की बाधाएं दूर करने की प्रार्थना। विधि, सामग्री और आचार्य आशुतोष जोशी से बुकिंग।",
      keywords: ["व्यापार वृद्धि हवन", "व्यापार के लिए बगलामुखी पूजा", "व्यापार बाधा निवारण"],
      intro: "जब व्यापार में कड़ी प्रतिस्पर्धा, घाटा या बार-बार रुकावट आती है, तो व्यापारी और कामकाजी लोग नलखेड़ा आकर माँ बगलामुखी से प्रार्थना करते हैं। व्यापार वृद्धि हवन स्थिर उन्नति और आजीविका की रक्षा की प्रार्थना है। आचार्य आशुतोष जोशी आपके संकल्प के अनुसार यह हवन कराते हैं।",
      about: [
        "नलखेड़ा में माँ बगलामुखी, माँ महालक्ष्मी और माँ सरस्वती के साथ पूजी जाती हैं। भक्त उनसे उन्नति रोकने वाली शक्तियों के स्तंभन की प्रार्थना करते हैं: अनुचित प्रतिस्पर्धा, ईर्ष्या, साझेदारों से विवाद और दुर्भाग्य।",
        "संकल्प दुकान, कारखाने, फर्म या नए व्यवसाय के नाम से लिया जा सकता है। कुछ परिवार यह हवन उद्घाटन से पहले, नए वित्त वर्ष की शुरुआत में या दीपावली और अक्षय तृतीया पर कराते हैं।",
      ],
      purposes: [
        "व्यापार में लगातार घाटा या लंबी मंदी",
        "अनुचित प्रतिस्पर्धा, ईर्ष्या या साझेदारों से विवाद",
        "नई दुकान, ऑफिस या व्यवसाय शुरू करने से पहले",
        "अटका भुगतान या आर्थिक रुकावटें",
      ],
      process: [
        "गणेश पूजन, कलश स्थापना और लक्ष्मी आवाहन",
        "आपके नाम, गोत्र और व्यवसाय के नाम के साथ संकल्प",
        "बगलामुखी मंत्र जाप",
        "हल्दी, पीली सरसों, घी और पीले पदार्थों की आहुति",
        "पूर्णाहुति, आरती और व्यवसाय के लिए प्रार्थना",
      ],
      samagri: [
        "हल्दी और हल्दी की गाँठ",
        "पीली सरसों",
        "गाय का घी",
        "पीला वस्त्र, पीले फूल और चने की दाल",
        "कमल गट्टा व अन्य लक्ष्मी पूजन सामग्री, यदि शामिल हो",
        "हवन सामग्री, समिधा और कपूर",
      ],
      participation: [ONLINE_HI, DATE_HI],
      faqs: [
        ["क्या संकल्प मेरी फर्म के नाम से लिया जा सकता है?", "हाँ। संकल्प में आपके नाम और गोत्र के साथ आपके व्यवसाय का नाम भी लिया जा सकता है।"],
        ["क्या साझेदार हवन में शामिल हो सकते हैं?", "हाँ। साझेदार और परिवार के सदस्य नलखेड़ा आकर या ऑनलाइन जुड़ सकते हैं।"],
        ["व्यापार वृद्धि हवन के लिए अच्छा समय कौन सा है?", "भक्त प्रायः नवरात्रि, दीपावली, अक्षय तृतीया, बगलामुखी जयंती या कुंडली के अनुसार मुहूर्त चुनते हैं। आचार्य मुहूर्त बताएंगे।"],
        ["क्या इसे शत्रु नाशक हवन के साथ करा सकते हैं?", "हाँ, यदि व्यवसाय में विरोध या विवाद है। आचार्य को अपनी स्थिति बताएं, वे सलाह देंगे।"],
      ],
    },
  },
  {
    slug: "anushthan",
    bookingId: "anushthan",
    en: {
      name: "Maa Baglamukhi Anushthan",
      h1: "Maa Baglamukhi Anushthan in Nalkheda",
      metaTitle: "Baglamukhi Anushthan in Nalkheda | 36,000 & Sava Lakh Jaap",
      metaDescription: "Maa Baglamukhi Anushthan in Nalkheda: mantra jaap of 36,000 or 1.25 lakh (sava lakh) followed by dashansh hawan. How it works and how to book with Acharya Aashutosh Joshi.",
      keywords: ["Baglamukhi Anushthan", "Baglamukhi Anushthan Nalkheda", "Baglamukhi sava lakh jaap", "Baglamukhi 36000 jaap"],
      intro: "A Baglamukhi Anushthan is an extended observance: a set number of Baglamukhi mantra jaap completed over several days, followed by hawan. It is chosen when a devotee wants a deeper, sustained prayer than a single-day hawan. Acharya Aashutosh Joshi plans and conducts anushthans in Nalkheda.",
      about: [
        "In the traditional form, the anushthan begins with a sankalp for a fixed number of jaap, commonly 36,000 or 1,25,000 (sava lakh). Pandits complete the jaap over the agreed days, observing the rules of the anushthan throughout.",
        "After the jaap comes the dashansh hawan, in which one tenth of the jaap count is offered as ahutis, traditionally followed by tarpan, marjan and brahmin bhojan. The number of pandits and days depends on the jaap count and is planned with you in advance.",
      ],
      purposes: [
        "A major, long-running difficulty where a single hawan feels insufficient",
        "Serious opposition, disputes or legal matters",
        "Sadhana and spiritual discipline under guidance",
        "Gratitude for a prayer that has been answered",
      ],
      process: [
        "Ganesh pujan, kalash sthapana and the anushthan sankalp",
        "Daily Baglamukhi mantra jaap by the pandits for the agreed days",
        "Dashansh hawan: one tenth of the jaap offered as ahutis",
        "Tarpan and marjan, as per tradition",
        "Purnahuti, aarti and brahmin bhojan",
      ],
      samagri: [
        "Haldi mala (turmeric rosary) for jaap",
        "Haldi, peeli sarson and cow ghee for hawan",
        "Yellow cloth, yellow flowers and chana dal",
        "Red chillies, if a Mirchi Hawan is included",
        "Hawan samagri, samidha and camphor",
      ],
      participation: [
        "You can stay in Nalkheda for the hawan day or the full anushthan, or follow it remotely. The sankalp is taken in your name and gotra, and you can join the hawan and purnahuti on a video call.",
        "Because an anushthan runs over several days with several pandits, enquire early. The Acharya will plan the jaap count, number of days and start muhurat with you.",
      ],
      faqs: [
        ["How many days does a Baglamukhi Anushthan take?", "It depends on the jaap count and the number of pandits. A 36,000 jaap anushthan is shorter than a sava lakh one. The Acharya plans the schedule with you."],
        ["What is dashansh hawan?", "After the jaap, one tenth of the jaap count is offered as ahutis in the sacred fire. It completes the anushthan."],
        ["Do I need to be present for the whole anushthan?", "No. Many devotees attend only the sankalp or the hawan day, or join online. The pandits complete the jaap on your behalf."],
        ["What is the difference between a hawan and an anushthan?", "A hawan is usually completed in a day. An anushthan is a longer observance with a fixed number of mantra jaap over several days, followed by hawan."],
      ],
    },
    hi: {
      name: "माँ बगलामुखी अनुष्ठान",
      h1: "नलखेड़ा में माँ बगलामुखी अनुष्ठान",
      metaTitle: "नलखेड़ा में बगलामुखी अनुष्ठान | 36,000 व सवा लाख जाप",
      metaDescription: "नलखेड़ा में माँ बगलामुखी अनुष्ठान: 36,000 या सवा लाख मंत्र जाप और उसके बाद दशांश हवन। अनुष्ठान कैसे होता है और आचार्य आशुतोष जोशी से बुकिंग।",
      keywords: ["बगलामुखी अनुष्ठान", "बगलामुखी अनुष्ठान नलखेड़ा", "बगलामुखी सवा लाख जाप", "बगलामुखी 36000 जाप"],
      intro: "बगलामुखी अनुष्ठान एक विस्तृत उपासना है: कई दिनों में निश्चित संख्या में बगलामुखी मंत्र जाप और उसके बाद हवन। जब भक्त एक दिन के हवन से अधिक गहरी और निरंतर प्रार्थना चाहते हैं, तब अनुष्ठान चुना जाता है। आचार्य आशुतोष जोशी नलखेड़ा में अनुष्ठान की योजना बनाकर उसे संपन्न कराते हैं।",
      about: [
        "पारंपरिक रूप में अनुष्ठान निश्चित जाप संख्या के संकल्प से शुरू होता है, प्रायः 36,000 या सवा लाख (1,25,000)। पंडित तय दिनों में अनुष्ठान के नियमों का पालन करते हुए जाप पूरा करते हैं।",
        "जाप के बाद दशांश हवन होता है, जिसमें जाप संख्या का दसवाँ भाग आहुतियों के रूप में दिया जाता है, और परंपरा से तर्पण, मार्जन व ब्राह्मण भोजन होता है। पंडितों और दिनों की संख्या जाप संख्या पर निर्भर है और आपसे पहले ही तय की जाती है।",
      ],
      purposes: [
        "बड़ी और लंबी कठिनाई, जब एक हवन पर्याप्त न लगे",
        "गंभीर विरोध, विवाद या कानूनी मामले",
        "मार्गदर्शन में साधना और आध्यात्मिक अनुशासन",
        "पूरी हुई मनोकामना के लिए कृतज्ञता",
      ],
      process: [
        "गणेश पूजन, कलश स्थापना और अनुष्ठान का संकल्प",
        "तय दिनों तक पंडितों द्वारा प्रतिदिन बगलामुखी मंत्र जाप",
        "दशांश हवन: जाप का दसवाँ भाग आहुतियों के रूप में",
        "परंपरा अनुसार तर्पण और मार्जन",
        "पूर्णाहुति, आरती और ब्राह्मण भोजन",
      ],
      samagri: [
        "जाप के लिए हल्दी की माला",
        "हवन के लिए हल्दी, पीली सरसों और गाय का घी",
        "पीला वस्त्र, पीले फूल और चने की दाल",
        "लाल मिर्च, यदि मिर्ची हवन शामिल हो",
        "हवन सामग्री, समिधा और कपूर",
      ],
      participation: [
        "आप हवन के दिन या पूरे अनुष्ठान के लिए नलखेड़ा रुक सकते हैं, या दूर से जुड़ सकते हैं। संकल्प आपके नाम और गोत्र से लिया जाता है और आप हवन व पूर्णाहुति में वीडियो कॉल से जुड़ सकते हैं।",
        "अनुष्ठान कई दिनों और कई पंडितों के साथ होता है, इसलिए पहले से पूछताछ करें। आचार्य आपके साथ जाप संख्या, दिनों की संख्या और आरंभ का मुहूर्त तय करेंगे।",
      ],
      faqs: [
        ["बगलामुखी अनुष्ठान में कितने दिन लगते हैं?", "यह जाप संख्या और पंडितों की संख्या पर निर्भर है। 36,000 जाप का अनुष्ठान सवा लाख जाप से छोटा होता है। आचार्य आपके साथ समय-सारणी तय करते हैं।"],
        ["दशांश हवन क्या है?", "जाप के बाद जाप संख्या का दसवाँ भाग पवित्र अग्नि में आहुतियों के रूप में दिया जाता है। इससे अनुष्ठान पूर्ण होता है।"],
        ["क्या पूरे अनुष्ठान में उपस्थित रहना ज़रूरी है?", "नहीं। कई भक्त केवल संकल्प या हवन के दिन आते हैं, या ऑनलाइन जुड़ते हैं। पंडित आपकी ओर से जाप पूरा करते हैं।"],
        ["हवन और अनुष्ठान में क्या अंतर है?", "हवन प्रायः एक दिन में पूरा होता है। अनुष्ठान लंबी उपासना है जिसमें कई दिनों में निश्चित संख्या में मंत्र जाप और फिर हवन होता है।"],
      ],
    },
  },
  {
    slug: "online-hawan",
    bookingId: "hawan",
    en: {
      name: "Online Baglamukhi Hawan",
      h1: "Online Baglamukhi Hawan from Nalkheda",
      metaTitle: "Online Baglamukhi Hawan from Nalkheda | Join by Video Call",
      metaDescription: "Book an online Maa Baglamukhi Hawan performed in Nalkheda by Acharya Aashutosh Joshi. Sankalp in your name and gotra, join by video call from anywhere in India or abroad.",
      keywords: ["online Baglamukhi Hawan", "Baglamukhi Hawan online booking", "online Baglamukhi Puja Nalkheda", "e-puja Baglamukhi"],
      intro: "Not everyone can travel to Nalkheda. With an online Baglamukhi Hawan, the hawan is performed in Nalkheda by Acharya Aashutosh Joshi, the sankalp is taken in your name and gotra, and you join the ritual on a video call from wherever you are.",
      about: [
        "Devotees from across India and abroad book online hawan for the same reasons others travel to Nalkheda: protection from opposition, court matters, business obstacles, family peace or simple devotion. Any form of Baglamukhi Hawan, including Mirchi Hawan and Shatru Nashak Hawan, can be performed with online participation.",
        "Before the date, the Acharya takes the names, gotra and intention for the sankalp and explains what you can do at home during the hawan, such as lighting a lamp and sitting facing the screen in yellow clothes.",
      ],
      purposes: [
        "Devotees living in other cities or abroad",
        "Elderly or unwell family members who cannot travel",
        "When the hawan must be done on a specific muhurat at short notice",
        "Regular monthly or festival hawan without travelling each time",
      ],
      process: [
        "Send an enquiry with your name, mobile number and the hawan you want",
        "Speak with the Acharya to share your sankalp, names and gotra",
        "Confirm the date, muhurat, video call timing and dakshina",
        "Join the video call for the sankalp and main ahutis",
        "Ask about prasad arrangements for your city",
      ],
      samagri: [
        "All hawan samagri is used at the hawan in Nalkheda",
        "At home, you may light a ghee lamp and keep yellow flowers",
        "Wear yellow clothes if possible, as yellow is dear to Maa Baglamukhi",
      ],
      participation: [
        "A stable internet connection and WhatsApp video are usually enough. If you cannot join live, the hawan can still be performed with the sankalp in your name.",
        DATE_EN,
      ],
      faqs: [
        ["Is an online hawan as valid as attending in person?", "The hawan, mantra and sankalp are the same; only your presence is remote. Many devotees take part this way when they cannot travel."],
        ["Can devotees from outside India book?", "Yes. Contact the Acharya on WhatsApp. He will fix a time that suits your time zone."],
        ["What details are needed for the sankalp?", "Names of the family members to be included, gotra (if known) and your intention. If you don't know your gotra, the Acharya will guide you."],
        ["Will I get prasad?", "Ask the Acharya about prasad arrangements for your location when you enquire."],
      ],
    },
    hi: {
      name: "ऑनलाइन बगलामुखी हवन",
      h1: "नलखेड़ा से ऑनलाइन बगलामुखी हवन",
      metaTitle: "नलखेड़ा से ऑनलाइन बगलामुखी हवन | वीडियो कॉल से जुड़ें",
      metaDescription: "नलखेड़ा में आचार्य आशुतोष जोशी द्वारा ऑनलाइन माँ बगलामुखी हवन बुक करें। आपके नाम और गोत्र से संकल्प, भारत या विदेश से वीडियो कॉल द्वारा जुड़ें।",
      keywords: ["ऑनलाइन बगलामुखी हवन", "बगलामुखी हवन ऑनलाइन बुकिंग", "ऑनलाइन बगलामुखी पूजा"],
      intro: "हर कोई नलखेड़ा नहीं आ पाता। ऑनलाइन बगलामुखी हवन में हवन नलखेड़ा में आचार्य आशुतोष जोशी द्वारा किया जाता है, संकल्प आपके नाम और गोत्र से लिया जाता है और आप जहाँ भी हों, वीडियो कॉल से अनुष्ठान में जुड़ते हैं।",
      about: [
        "भारत और विदेश के भक्त उन्हीं कारणों से ऑनलाइन हवन कराते हैं जिनसे लोग नलखेड़ा आते हैं: विरोध से रक्षा, कोर्ट केस, व्यापार की बाधाएं, पारिवारिक शांति या केवल भक्ति। मिर्ची हवन और शत्रु नाशक हवन सहित कोई भी बगलामुखी हवन ऑनलाइन भागीदारी से हो सकता है।",
        "तारीख से पहले आचार्य संकल्प के लिए नाम, गोत्र और मनोकामना लेते हैं और बताते हैं कि हवन के समय आप घर पर क्या करें, जैसे दीपक जलाना और पीले वस्त्र पहनकर स्क्रीन के सामने बैठना।",
      ],
      purposes: [
        "दूसरे शहरों या विदेश में रहने वाले भक्त",
        "यात्रा न कर सकने वाले बुज़ुर्ग या अस्वस्थ परिजन",
        "जब कम समय में किसी विशेष मुहूर्त पर हवन करना हो",
        "हर बार यात्रा किए बिना मासिक या पर्व पर हवन",
      ],
      process: [
        "अपना नाम, मोबाइल नंबर और हवन चुनकर पूछताछ भेजें",
        "आचार्य से बात कर संकल्प, नाम और गोत्र बताएं",
        "तारीख, मुहूर्त, वीडियो कॉल का समय और दक्षिणा तय करें",
        "संकल्प और मुख्य आहुतियों के समय वीडियो कॉल से जुड़ें",
        "अपने शहर के लिए प्रसाद की व्यवस्था पूछें",
      ],
      samagri: [
        "सारी हवन सामग्री नलखेड़ा में हवन में उपयोग होती है",
        "घर पर आप घी का दीपक जला सकते हैं और पीले फूल रख सकते हैं",
        "संभव हो तो पीले वस्त्र पहनें, पीला रंग माँ बगलामुखी को प्रिय है",
      ],
      participation: [
        "प्रायः स्थिर इंटरनेट और WhatsApp वीडियो पर्याप्त है। यदि आप लाइव नहीं जुड़ पाते, तब भी आपके नाम से संकल्प लेकर हवन किया जा सकता है।",
        DATE_HI,
      ],
      faqs: [
        ["क्या ऑनलाइन हवन स्वयं उपस्थित होने जितना ही मान्य है?", "हवन, मंत्र और संकल्प वही रहते हैं; केवल आपकी उपस्थिति दूर से होती है। यात्रा न कर पाने पर कई भक्त इसी तरह भाग लेते हैं।"],
        ["क्या विदेश के भक्त बुक कर सकते हैं?", "हाँ। आचार्य से WhatsApp पर संपर्क करें। वे आपके समय क्षेत्र के अनुसार समय तय करेंगे।"],
        ["संकल्प के लिए कौन सी जानकारी चाहिए?", "शामिल किए जाने वाले परिजनों के नाम, गोत्र (यदि पता हो) और आपकी मनोकामना। गोत्र पता न हो तो आचार्य मार्गदर्शन करेंगे।"],
        ["क्या मुझे प्रसाद मिलेगा?", "पूछताछ के समय अपने स्थान के लिए प्रसाद की व्यवस्था के बारे में आचार्य से पूछें।"],
      ],
    },
  },
];

export function getHawanType(slug: string): HawanType | undefined {
  return HAWAN_TYPES.find((type) => type.slug === slug);
}

export const hawanTypePath = (slug: string) => `/baglamukhi-hawan/${slug}`;
