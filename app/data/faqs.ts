// Homepage questions and answers. Shared by the FAQ section (what visitors see)
// and the FAQPage structured data (what Google reads), so they always match.

import type { Lang } from "../../lib/i18n";

export type FaqItem = { q: string; a: string };

export const HOME_FAQ: Record<Lang, { title: string; subtitle: string; items: FaqItem[] }> = {
  en: {
    title: "Frequently Asked Questions",
    subtitle: "Answers about Baglamukhi Hawan, the Nalkheda mandir and booking.",
    items: [
      {
        q: "What is Maa Baglamukhi Hawan performed for?",
        a: "It is a fire offering to Maa Baglamukhi, also revered as Maa Pitambara, the eighth Mahavidya. Devotees perform it as a prayer for protection from opposition and negativity, during court cases and disputes, for obstacles in work or business, or simply out of devotion.",
      },
      {
        q: "Who performs Baglamukhi Hawan in Nalkheda?",
        a: "Acharya Aashutosh Joshi of Nalkheda performs Maa Baglamukhi Hawan, Mirchi Hawan, Shatru Nashak Hawan and Anushthan, and offers Jyotish consultation. You can speak to him directly by phone or WhatsApp on +91 81098 75171.",
      },
      {
        q: "What types of Baglamukhi Hawan can I book?",
        a: "Common forms are Mirchi Hawan, Shatru Nashak Hawan, Hawan for court cases, Vyapar Vriddhi Hawan for business, and the longer Baglamukhi Anushthan with 36,000 or sava lakh jaap. The Acharya suggests the right one after hearing your sankalp.",
      },
      {
        q: "Can I take part in the Hawan online if I cannot visit Nalkheda?",
        a: "Yes. The hawan is performed in Nalkheda, the sankalp is taken in your name and gotra, and you can join by video call from anywhere in India or abroad.",
      },
      {
        q: "Where is Maa Baglamukhi Mandir and what are the darshan timings?",
        a: "The mandir is in Nalkheda, Agar Malwa district, Madhya Pradesh, about 98 km from Ujjain and 156 km from Indore. Darshan is usually from 6:00 AM to 9:00 PM, with Mangla Aarti at 6:00 AM and Sandhya Aarti at 7:00 PM, and longer hours during Navratri.",
      },
      {
        q: "How is the dakshina for the hawan decided?",
        a: "Dakshina depends on the type and size of the ritual, the jaap and ahutis and the number of pandits. The Acharya tells you the dakshina after understanding your sankalp, before anything is confirmed. Enquiring is free.",
      },
      {
        q: "What information is needed to book a Hawan?",
        a: "Only your name, mobile number and the puja you want. For the sankalp, the Acharya will later ask for the names to be included, gotra (if known) and your intention.",
      },
      {
        q: "How will I receive the Hawan prasad?",
        a: "If you attend in Nalkheda you receive prasad after the purnahuti. For online hawan, ask the Acharya about prasad arrangements for your city when you enquire.",
      },
    ],
  },
  hi: {
    title: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
    subtitle: "बगलामुखी हवन, नलखेड़ा मंदिर और बुकिंग से जुड़े जवाब।",
    items: [
      {
        q: "माँ बगलामुखी हवन किस प्रयोजन के लिए किया जाता है?",
        a: "यह आठवीं महाविद्या माँ बगलामुखी, जिन्हें माँ पीताम्बरा के नाम से भी जाना जाता है, को अग्नि में आहुति देने का अनुष्ठान है। भक्त इसे विरोध और नकारात्मकता से रक्षा, कोर्ट केस और विवाद, काम या व्यापार की बाधाओं के समय, या केवल भक्ति भाव से करते हैं।",
      },
      {
        q: "नलखेड़ा में बगलामुखी हवन कौन कराते हैं?",
        a: "नलखेड़ा के आचार्य आशुतोष जोशी माँ बगलामुखी हवन, मिर्ची हवन, शत्रु नाशक हवन और अनुष्ठान कराते हैं और ज्योतिष परामर्श देते हैं। आप उनसे सीधे +91 81098 75171 पर फोन या WhatsApp से बात कर सकते हैं।",
      },
      {
        q: "कौन-कौन से बगलामुखी हवन बुक कर सकते हैं?",
        a: "प्रचलित प्रकार हैं मिर्ची हवन, शत्रु नाशक हवन, कोर्ट केस के लिए हवन, व्यापार वृद्धि हवन और 36,000 या सवा लाख जाप वाला बगलामुखी अनुष्ठान। आपका संकल्प सुनकर आचार्य उचित हवन बताते हैं।",
      },
      {
        q: "यदि मैं नलखेड़ा नहीं आ सकता, तो क्या ऑनलाइन हवन में भाग ले सकता हूँ?",
        a: "हाँ। हवन नलखेड़ा में होता है, संकल्प आपके नाम और गोत्र से लिया जाता है और आप भारत या विदेश में कहीं से भी वीडियो कॉल से जुड़ सकते हैं।",
      },
      {
        q: "माँ बगलामुखी मंदिर कहाँ है और दर्शन का समय क्या है?",
        a: "मंदिर मध्य प्रदेश के आगर मालवा जिले के नलखेड़ा में है, उज्जैन से लगभग 98 किमी और इंदौर से 156 किमी। दर्शन प्रायः सुबह 6:00 से रात 9:00 बजे तक होते हैं, मंगला आरती सुबह 6:00 और संध्या आरती शाम 7:00 बजे होती है; नवरात्रि में समय बढ़ जाता है।",
      },
      {
        q: "हवन की दक्षिणा कैसे तय होती है?",
        a: "दक्षिणा अनुष्ठान के प्रकार और स्वरूप, जाप व आहुतियों और पंडितों की संख्या पर निर्भर करती है। आचार्य आपका संकल्प समझकर, पुष्टि से पहले दक्षिणा बता देते हैं। पूछताछ निःशुल्क है।",
      },
      {
        q: "हवन बुक करने के लिए कौन-सी जानकारी आवश्यक है?",
        a: "केवल आपका नाम, मोबाइल नंबर और पूजा का नाम। संकल्प के लिए आचार्य बाद में शामिल नाम, गोत्र (यदि पता हो) और आपकी मनोकामना पूछेंगे।",
      },
      {
        q: "हवन का प्रसाद मुझे कैसे मिलेगा?",
        a: "नलखेड़ा आने पर पूर्णाहुति के बाद प्रसाद मिलता है। ऑनलाइन हवन के लिए पूछताछ के समय अपने शहर के लिए प्रसाद की व्यवस्था आचार्य से पूछें।",
      },
    ],
  },
};
