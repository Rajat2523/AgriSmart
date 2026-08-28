/**
 * AgriSmart - Multilingual Voice Prompts & Quick-Speak Sample Queries (Phase 6 Deepened)
 */

export const QUICK_VOICE_SAMPLES = {
  en: [
    { text: 'Order 2 bottles of Tilt Propiconazole', label: '🛒 Order 2 Bottles of Tilt', intent: 'ORDER_PESTICIDE' },
    { text: 'Order 1 pack of Coragen for paddy stem borer', label: '🛒 Order Coragen Insecticide', intent: 'ORDER_PESTICIDE' },
    { text: 'Show my past pesticide orders and spraying history', label: '📦 Order & Spraying History', intent: 'VIEW_ORDERS' },
    { text: 'Book a Kisan drone spray for 10 acres of wheat', label: '🚁 Book Drone for 10 Acres', intent: 'BOOK_PESTICIDE' },
    { text: 'Yellow rust powdery spots on my wheat leaves', label: '🔍 Wheat Yellow Rust Diagnosis', intent: 'DETECT_DISEASE' },
    { text: 'When should I irrigate wheat at crown root initiation (CRI) stage?', label: '💧 Wheat CRI Irrigation Advice', intent: 'IRRIGATION_ADVICE' },
    { text: 'Will it rain today or is it safe to spray?', label: '☀️ Weather & Spray Safety', intent: 'WEATHER_FORECAST' },
    { text: 'Check my soil NPK health and fertilizer recommendations', label: '🧪 Soil Health & Fertilizer', intent: 'SOIL_HEALTH' },
    { text: 'What is the wholesale market price of potatoes today?', label: '❓ Unrecognized Query (Test Fallback)', intent: 'UNKNOWN' }
  ],
  hi: [
    { text: 'टिल्ट प्रोपिकोनाजोल की 2 बोतलें आर्डर करें', label: '🛒 टिल्ट की 2 बोतलें आर्डर', intent: 'ORDER_PESTICIDE' },
    { text: 'धान के तना छेदक के लिए कोराजन कीटनाशक आर्डर करें', label: '🛒 कोराजन कीटनाशक आर्डर', intent: 'ORDER_PESTICIDE' },
    { text: 'मेरा पुराना कीटनाशक ऑर्डर और छिड़काव इतिहास दिखाएं', label: '📦 ऑर्डर व छिड़काव इतिहास', intent: 'VIEW_ORDERS' },
    { text: '10 एकड़ गेहूं के लिए किसान ड्रोन छिड़काव बुक करें', label: '🚁 10 एकड़ ड्रोन बुकिंग', intent: 'BOOK_PESTICIDE' },
    { text: 'गेहूं की पत्तियों पर पीला रतुआ और पीले पाउडर जैसे धब्बे हैं', label: '🔍 गेहूं में पीला रतुआ', intent: 'DETECT_DISEASE' },
    { text: 'गेहूं में पहली सिंचाई (CRI स्टेज) कब करनी चाहिए?', label: '💧 गेहूं CRI सिंचाई', intent: 'IRRIGATION_ADVICE' },
    { text: 'क्या आज बारिश होगी या कीटनाशक छिड़कना सुरक्षित है?', label: '☀️ मौसम व छिड़काव', intent: 'WEATHER_FORECAST' },
    { text: 'मेरी मिट्टी की जांच रिपोर्ट और सरल भाषा में खाद परामर्श बताएं', label: '🧪 मिट्टी जांच व सरल खाद सलाह', intent: 'SOIL_HEALTH' },
    { text: 'आज की ताज़ा मंडी में आलू का भाव क्या है?', label: '❓ अज्ञात प्रश्न (फ़ॉलबैक)', intent: 'UNKNOWN' }
  ],
  pa: [
    { text: 'ਟਿਲਟ ਪ੍ਰੋਪੀਕੋਨਾਜ਼ੋਲ ਦੀਆਂ 2 ਬੋਤਲਾਂ ਆਰਡਰ ਕਰੋ', label: '🛒 ਟਿਲਟ ਦੀਆਂ 2 ਬੋਤਲਾਂ ਆਰਡਰ', intent: 'ORDER_PESTICIDE' },
    { text: 'ਝੋਨੇ ਦੇ ਤਣਾ ਛੇਦਕ ਲਈ ਕੋਰਾਜਨ ਕੀਟਨਾਸ਼ਕ ਆਰਡਰ ਕਰੋ', label: '🛒 ਕੋਰਾਜਨ ਕੀਟਨਾਸ਼ਕ ਆਰਡਰ', intent: 'ORDER_PESTICIDE' },
    { text: 'ਮੇਰਾ ਪੁਰਾਣਾ ਆਰਡਰ ਅਤੇ ਸਪਰੇਅ ਇਤਿਹਾਸ ਦਿਖਾਓ', label: '📦 ਆਰਡਰ ਅਤੇ ਸਪਰੇਅ ਇਤਿਹਾਸ', intent: 'VIEW_ORDERS' },
    { text: '10 ਏਕੜ ਕਣਕ ਲਈ ਕਿਸਾਨ ਡਰੋਨ ਸਪਰੇਅ ਬੁੱਕ ਕਰੋ', label: '🚁 10 ਏਕੜ ਡਰੋਨ ਬੁਕਿੰਗ', intent: 'BOOK_PESTICIDE' },
    { text: 'ਕਣਕ ਦੇ ਪੱਤਿਆਂ ਤੇ ਪੀਲਾ ਰਤੂਆ ਅਤੇ ਪੀਲੇ ਪਾਊਡਰ ਵਰਗੇ ਨਿਸ਼ਾਨ ਹਨ', label: '🔍 ਕਣਕ ਦਾ ਪੀਲਾ ਰਤੂਆ', intent: 'DETECT_DISEASE' },
    { text: 'ਕਣਕ ਦੀ ਪਹਿਲੀ ਸਿੰਚਾਈ (CRI ਸਟੇਜ) ਕਦੋਂ ਕਰਨੀ ਹੈ?', label: '💧 ਕਣਕ CRI ਸਿੰਚਾਈ', intent: 'IRRIGATION_ADVICE' },
    { text: 'ਕੀ ਅੱਜ ਮੀਂਹ ਪਵੇਗਾ ਜਾਂ ਸਪਰੇਅ ਲਈ ਮੌਸਮ ਠੀਕ ਹੈ?', label: '☀️ ਮੌਸਮ ਅਤੇ ਸਪਰੇਅ', intent: 'WEATHER_FORECAST' },
    { text: 'ਮੇਰੀ ਮਿੱਟੀ ਦੀ ਪਰਖ ਰਿਪੋਰਟ ਅਤੇ ਖਾਦ ਦੀ ਸਲਾਹ ਸਰਲ ਭਾਸ਼ਾ ਵਿੱਚ ਦੱਸੋ', label: '🧪 ਮਿੱਟੀ ਪਰਖ ਅਤੇ ਸਰਲ ਸਲਾਹ', intent: 'SOIL_HEALTH' },
    { text: 'ਅੱਜ ਮੰਡੀ ਵਿੱਚ ਆਲੂਆਂ ਦਾ ਕੀ ਭਾਅ ਹੈ?', label: '❓ ਅਣਪਛਾਤਾ ਸਵਾਲ (ਫਾਲਬੈਕ)', intent: 'UNKNOWN' }
  ],
  mr: [
    { text: 'टिल्ट प्रोपिकोनाझोलच्या 2 बाटल्या ऑर्डर करा', label: '🛒 टिल्टच्या 2 बाटल्या ऑर्डर', intent: 'ORDER_PESTICIDE' },
    { text: 'भाताच्या खोडकिडीसाठी कोराजन कीटकनाशक ऑर्डर करा', label: '🛒 कोराजन कीटकनाशक ऑर्डर', intent: 'ORDER_PESTICIDE' },
    { text: 'माझा मागील खते व फवारणी ऑर्डर इतिहास दाखवा', label: '📦 ऑर्डर व फवारणी इतिहास', intent: 'VIEW_ORDERS' },
    { text: '10 एकर गव्हासाठी किसान ड्रोन फवारणी बुक करा', label: '🚁 10 एकर ड्रोन बुकिंग', intent: 'BOOK_PESTICIDE' },
    { text: 'गव्हाच्या पानांवर पिवळा तांबेरा आणि पिवळे डाग दिसत आहेत', label: '🔍 पिवळा तांबेरा रोग', intent: 'DETECT_DISEASE' },
    { text: 'गव्हामध्ये पहिली सिंचन (CRI अवस्था) कधी करावी?', label: '💧 गहू CRI सिंचन', intent: 'IRRIGATION_ADVICE' },
    { text: 'आज पाऊस पडेल का की कीटकनाशक फवारणी सुरक्षित आहे?', label: '☀️ हवामान व फवारणी', intent: 'WEATHER_FORECAST' },
    { text: 'माती परीक्षण अहवाल आणि सोप्या भाषेत खत सल्ला दाखवा', label: '🧪 माती परीक्षण व सोपा सल्ला', intent: 'SOIL_HEALTH' },
    { text: 'आज बाजारपेठेत बटाट्याचा भाव काय आहे?', label: '❓ अज्ञात प्रश्न (फॉलबॅक)', intent: 'UNKNOWN' }
  ]
};

export const ONBOARDING_TOUR_SCRIPTS = {
  en: [
    "Welcome to AgriSmart, your precision agriculture advisory platform. You can change your language anytime and track your farm overview seamlessly.",
    "Meet AgriVoice, your multilingual AI field advisor. Tap the floating microphone anywhere to speak in English, Hindi, Punjabi, or Marathi.",
    "View hyperlocal weather, safe foliar spraying windows, and enter your Soil Health Card ID for personalized NPK fertilizer advice.",
    "Calculate precise crop water requirements, automate your pump schedule, and scan diseased crop leaves for instant AI pathology diagnosis.",
    "Order 18 registered agrochemicals with licensed dealer delivery and book precision Kisan Drone aerial spraying pilots right to your field."
  ],
  hi: [
    "कृषि-स्मार्ट में आपका स्वागत है। यह भारतीय किसानों के लिए विशेष सटीक कृषि मंच है। आप कभी भी भाषा बदल सकते हैं और अपने खेत का डेटा देख सकते हैं।",
    "मिलिए कृषि-वाणी से, आपका बहुभाषी AI कृषि सलाहकार। किसी भी स्क्रीन पर फ्लोटिंग माइक दबाकर हिंदी, पंजाबी, मराठी या अंग्रेजी में बोलें।",
    "स्थानीय मौसम, सुरक्षित छिड़काव समय और 3 महीने का मान्सून रुझान देखें। अपने मृदा स्वास्थ्य कार्ड से सटीक उर्वरक सलाह पाएं।",
    "फसल की वैज्ञानिक जल आवश्यकता जानें, स्मार्ट पंप नियंत्रित करें और रोगग्रस्त पत्ती की फोटो खींचकर तुरंत AI निदान और उपचार प्राप्त करें।",
    "18 से अधिक पंजीकृत कीटनाशक घर बैठे मंगवाएं, तत्काल UPI या COD से भुगतान करें, और खेत पर किसान ड्रोन पायलट बुक करें।"
  ],
  pa: [
    "ਕ੍ਰਿਸ਼ੀ-ਸਮਾਰਟ ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ। ਇਹ ਭਾਰਤੀ ਕਿਸਾਨਾਂ ਲਈ ਵਿਸ਼ੇਸ਼ ਸ਼ੁੱਧ ਖੇਤੀ ਮੰਚ ਹੈ। ਤੁਸੀਂ ਕਿਸੇ ਵੀ ਸਮੇਂ ਭਾਸ਼ਾ ਬਦਲ ਸਕਦੇ ਹੋ।",
    "ਮਿਲੋ ਕ੍ਰਿਸ਼ੀ-ਵਾਣੀ ਨਾਲ, ਤੁਹਾਡਾ ਬਹੁ-ਭਾਸ਼ਾਈ AI ਖੇਤੀ ਸਲਾਹਕਾਰ। ਕਿਸੇ ਵੀ ਸਕ੍ਰੀਨ ਤੇ ਫਲੋਟਿੰਗ ਮਾਈਕ ਦਬਾ ਕੇ ਪੰਜਾਬੀ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਬੋਲੋ।",
    "ਸਥਾਨਕ ਮੌਸਮ, ਸੁਰੱਖਿਅਤ ਸਪਰੇਅ ਸਮਾਂ ਅਤੇ 3 ਮਹੀਨਿਆਂ ਦਾ ਮਾਨਸੂਨ ਰੁਝਾਨ ਦੇਖੋ। ਆਪਣੇ ਸੋਇਲ ਹੈਲਥ ਕਾਰਡ ਤੋਂ ਸਹੀ ਖਾਦ ਖੁਰਾਕ ਪਾਓ।",
    "ਫਸਲ ਦੀ ਵਿਗਿਆਨਕ ਪਾਣੀ ਲੋੜ ਜਾਣੋ, ਸਮਾਰਟ ਪੰਪ ਕੰਟਰੋਲ ਕਰੋ ਅਤੇ ਬਿਮਾਰ ਪੱਤੇ ਦੀ ਫੋਟੋ ਤੋਂ ਤੁਰੰਤ AI ਨਿਦਾਨ ਅਤੇ ਇਲਾਜ ਪ੍ਰਾਪਤ ਕਰੋ।",
    "18 ਤੋਂ ਵੱਧ ਰਜਿਸਟਰਡ ਕੀਟਨਾਸ਼ਕ ਮੰਗਵਾਓ, ਤੁਰੰਤ UPI ਜਾਂ COD ਨਾਲ ਭੁਗਤਾਨ ਕਰੋ, ਅਤੇ ਖੇਤ ਤੇ ਕਿਸਾਨ ਡਰੋਨ ਪਾਇਲਟ ਬੁੱਕ ਕਰੋ।"
  ],
  mr: [
    "कृषी-स्मार्ट मध्ये आपले स्वागत आहे. हे भारतीय शेतकऱ्यांसाठी खास डिझाइन केलेले अचूक शेती व्यासपीठ आहे.",
    "भेटा कृषी-वाणीला, आपला बहुभाषिक AI कृषी सल्लागार. कोणत्याही स्क्रीनवर फ्लोटिंग माइक दाबून मराठी, हिंदी किंवा इंग्रजीत बोला.",
    "स्थानिक हवामान, सुरक्षित फवारणी वेळ आणि पावसाचा कल पहा. आपल्या मृदा आरोग्य पत्रिकेद्वारे अचूक खत सल्ला मिळवा.",
    "पिकाची वैज्ञानिक पाण्याची गरज जाणून घ्या, स्मार्ट पंप नियंत्रित करा आणि रोगट पानाचा फोटो काढून त्वरित AI निदान मिळवा.",
    "18 हून अधिक नोंदणीकृत औषधे परवानाधारक डीलरकडून मागवा, UPI किंवा COD ने पेमेंट करा, आणि शेतात किसान ड्रोन पायलट बुक करा."
  ]
};
