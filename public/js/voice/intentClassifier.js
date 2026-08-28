/**
 * AgriSmart - Voice Intent Classifier & Entity Extractor (Phase 6 Agrochemical E-Commerce & Drone Deepened)
 * Supports Multilingual Natural Language Comprehension in English, Hindi, Punjabi, and Marathi.
 */
import { SoilCheckAdapter } from '../adapters/soilCheckAdapter.js';
import { IrrigationAdapter } from '../adapters/irrigationAdapter.js';
import { DiseaseDetectionAdapter } from '../adapters/diseaseDetectionAdapter.js';
import { PesticideBookingAdapter, PESTICIDE_SEED_CATALOG } from '../adapters/pesticideBookingAdapter.js';

export class IntentClassifier {
  static classify(text, lang = 'en') {
    const raw = (text || '').toLowerCase().trim();

    // 0. Intent: START_TOUR (Voice Onboarding Trigger)
    if (raw.includes('tour') || raw.includes('guide') || raw.includes('tutorial') || raw.includes('how to use') ||
        raw.includes('टूर') || raw.includes('मदद') || raw.includes('मार्गदर्शन') || raw.includes('ਕਿਵੇਂ ਵਰਤਣਾ') || raw.includes('ਟੂਰ') || raw.includes('ਗਾਈਡ')) {
      return {
        intent: 'START_TOUR',
        confidence: 0.98,
        targetView: 'home',
        startTour: true,
        actions: [
          { label: 'Start Interactive Tour 💡', startTour: true },
          { label: 'Go to Farm Home 🌾', view: 'home' }
        ],
        responses: {
          en: 'Starting the AgriSmart interactive voice tour to guide you through all farming features.',
          hi: 'कृषि-स्मार्ट इंटरएक्टिव वॉयस टूर शुरू किया जा रहा है।',
          pa: 'ਕ੍ਰਿਸ਼ੀ-ਸਮਾਰਟ ਇੰਟਰਐਕਟਿਵ ਵੌਇਸ ਟੂਰ ਸ਼ੁਰੂ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ।',
          mr: 'कृषी-स्मार्ट परस्परसंवादी व्हॉइस टूर सुरू करत आहे.'
        }
      };
    }

    // 0.1 Intent: VIEW_ORDERS (Order & Spraying History)
    const isOrderHistoryQuery = (
      (raw.includes('order') || raw.includes('booking') || raw.includes('ਆਰਡਰ') || raw.includes('ऑर्डर') || raw.includes('ऑर्डर्स') || raw.includes('ਬੁਕਿੰਗ') || raw.includes('बुकिंग')) &&
      (raw.includes('history') || raw.includes('past') || raw.includes('previous') || raw.includes('show') || raw.includes('list') || raw.includes('पुराने') || raw.includes('इतिहास') || raw.includes('पिछला') || raw.includes('ਪੁਰਾਣੇ') || raw.includes('ਮੇਰੇ') || raw.includes('ਇਤਿਹਾਸ') || raw.includes('मागील') || raw.includes('हिस्ट्री'))
    ) || raw.includes('my orders') || raw.includes('order history') || raw.includes('past orders');

    if (isOrderHistoryQuery) {
      return {
        intent: 'VIEW_ORDERS',
        confidence: 0.98,
        targetView: 'orders',
        entities: {},
        actions: [
          { label: 'Open Order History 📦', view: 'orders' },
          { label: 'Browse Agrochemicals 🛒', view: 'pesticide' }
        ],
        responses: {
          en: 'Opening your AgriSmart agrochemical and spraying order history.',
          hi: 'आपका कृषि रसायन और छिड़काव ऑर्डर इतिहास खोला जा रहा है।',
          pa: 'ਤੁਹਾਡਾ ਆਰਡਰ ਅਤੇ ਸਪਰੇਅ ਇਤਿਹਾਸ ਖੋਲ੍ਹ ਰਿਹਾ ਹਾਂ।',
          mr: 'तुमचा कृषी रसायन आणि फवारणी ऑर्डर इतिहास उघडत आहे.'
        }
      };
    }

    // 1. Intent: ORDER_PESTICIDE (Voice Catalog Search & Add to Cart)
    const productKeywords = [
      { key: 'chem-tilt', names: ['tilt', 'propiconazole', 'टिल्ट', 'प्रोपिकोनाजोल', 'ਟਿਲਟ', 'ਪ੍ਰੋਪੀਕੋਨਾਜ਼ੋਲ'] },
      { key: 'chem-coragen', names: ['coragen', 'chlorantraniliprole', 'कोराजन', 'ਕੋਰਾਜਨ'] },
      { key: 'chem-amistar', names: ['amistar', 'azoxystrobin', 'एमिस्टार', 'ਐਮੀਸਟਾਰ'] },
      { key: 'chem-ridomil', names: ['ridomil', 'metalaxyl', 'रिडोमिल', 'ਰਿਡੋਮਿਲ'] },
      { key: 'chem-bavistin', names: ['bavistin', 'carbendazim', 'बाविस्टिन', 'ਬਾਵਿਸਟਿਨ'] },
      { key: 'chem-folicur', names: ['folicur', 'tebuconazole', 'फॉलिकुर', 'ਫੋਲੀਕਰ'] },
      { key: 'bio-neem', names: ['neem oil', 'econeem', 'नीम तेल', 'निकोनीम', 'ਨਿੰਮ ਤੇਲ', 'कडुनिंब तेल', 'neem'] },
      { key: 'bio-tricho', names: ['trichoderma', 'ट्राइकोडर्मा', 'ਟ੍ਰਾਈਕੋਡਰਮਾ'] },
      { key: 'chem-strepto', names: ['streptocycline', 'streptomycin', 'स्ट्रेप्टोसाइक्लिन', 'ਸਟ੍ਰੈਪਟੋਸਾਈਕਲਿਨ'] }
    ];

    let matchedProduct = null;
    for (const p of productKeywords) {
      if (p.names.some(n => raw.includes(n))) {
        matchedProduct = PESTICIDE_SEED_CATALOG.find(item => item.id === p.key);
        break;
      }
    }

    if (matchedProduct && (raw.includes('order') || raw.includes('buy') || raw.includes('cart') || raw.includes('bottle') || raw.includes('pack') ||
                           raw.includes('खरीद') || raw.includes('ऑर्डर') || raw.includes('बोतल') || raw.includes('डिब्बे') ||
                           raw.includes('ਆਰਡਰ') || raw.includes('ਖਰੀਦੋ') || raw.includes('ਬੋਤਲ') ||
                           raw.includes('घ्या') || raw.includes('मागवा') || raw.includes('पॅक'))) {
      const qtyMatch = raw.match(/(\d+)\s*(bottle|bottles|pack|packs|kg|g|बोतल|डिब्बे|ਬੋਤਲ|पॅक)/i) || raw.match(/\b(\d+)\b/);
      const qty = qtyMatch ? parseInt(qtyMatch[1]) : 1;

      PesticideBookingAdapter.addToCart(matchedProduct.id, qty);
      const totalAmount = matchedProduct.price * qty;

      return {
        intent: 'ORDER_PESTICIDE',
        confidence: 0.98,
        targetView: 'pesticide',
        openCart: true,
        entities: { productId: matchedProduct.id, quantity: qty, product: matchedProduct },
        actions: [
          { label: `View Cart (₹${totalAmount.toLocaleString('en-IN')}) 🛒`, view: 'pesticide', openCart: true },
          { label: 'Book Kisan Drone Pilot 🚁', view: 'pesticide' }
        ],
        responses: {
          en: `Added ${qty} pack(s) of ${matchedProduct.name} to your cart (₹${totalAmount.toLocaleString('en-IN')}). Opening checkout.`,
          hi: `${matchedProduct.name} के ${qty} पैक आपकी कार्ट में जोड़ दिए गए हैं (₹${totalAmount.toLocaleString('en-IN')})। चेकआउट खोला जा रहा है।`,
          pa: `${matchedProduct.name} ਦੇ ${qty} ਪੈਕ ਤੁਹਾਡੀ ਕਾਰਟ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰ ਦਿੱਤੇ ਗਏ ਹਨ (₹${totalAmount.toLocaleString('en-IN')})।`,
          mr: `${matchedProduct.name} चे ${qty} पॅक तुमच्या कार्टमध्ये जोडले आहेत (₹${totalAmount.toLocaleString('en-IN')}). चेकआउट उघडत आहे.`
        }
      };
    }

    // 2. Intent: WEATHER_FORECAST & SPRAY SAFETY
    const weatherKeywords = [
      'weather', 'rain', 'forecast', 'temperature', 'wind', 'humidity', 'safe to spray', 'climate', 'safe for spray', 'spray safe',
      '7 day', '7-day', 'seasonal', 'monsoon', 'outlook',
      'मौसम', 'बारिश', 'तापमान', 'हवामान', 'हवा की गति', 'नमी', 'पूर्वानुमान', 'छिड़काव का सही समय', 'बरसात', 'क्या आज बारिश होगी', '7 दिन', 'मौसमी', 'मानसून',
      'ਮੌਸਮ', 'ਮੀਂਹ', 'ਬਾਰਿਸ਼', 'ਤਾਪਮਾਨ', 'ਹਵਾ ਦੀ ਗਤੀ', 'ਸਪਰੇਅ ਲਈ ਮੌਸਮ', '7 ਦਿਨ', 'ਮਾਨਸੂਨ',
      'हवामान', 'पाऊस', 'तापमान', 'वाऱ्याचा वेग', 'आर्द्रता', 'फवारणीसाठी हवामान', '7 दिवस', 'हंगामी', 'मान्सून'
    ];

    const hasWeatherWord = weatherKeywords.some(k => raw.includes(k)) || (/\bहवा\b/.test(raw) && !raw.includes('अहवाल') && !raw.includes('ਸਲਾਹ'));

    if (hasWeatherWord) {
      const isSeasonal = raw.includes('season') || raw.includes('monsoon') || raw.includes('मौसमी') || raw.includes('मानसून') || raw.includes('हंगामी') || raw.includes('ਮਾਨਸੂਨ');

      return {
        intent: 'WEATHER_FORECAST',
        confidence: 0.96,
        targetView: 'weather',
        entities: { isSeasonal },
        actions: [
          { label: 'View 7-Day Forecast ☀️', view: 'weather' },
          { label: 'Book Kisan Drone Spray 🚁', view: 'pesticide' }
        ],
        responses: {
          en: isSeasonal
            ? 'Monsoon outlook shows optimal precipitation (+4.2%). Opening seasonal forecast.'
            : 'Today in your district: 28°C, 62% humidity, wind 7 km/h. Conditions are SAFE for foliar pesticide spray until 04:00 PM.',
          hi: isSeasonal
            ? 'मौसमी दृष्टिकोण सामान्य मान्सून (+4.2%) दर्शाता है। पूर्वानुमान खोला जा रहा है।'
            : 'आज आपके जिले में मौसम: 28°C, नमी 62%, हवा 7 किमी/घंटा। शाम 04:00 बजे तक कीटनाशक छिड़काव बिल्कुल सुरक्षित है।',
          pa: isSeasonal
            ? 'ਮਾਨਸੂਨ ਰੁਝਾਨ ਆਮ ਬਾਰਿਸ਼ ਦਰਸਾ ਰਿਹਾ ਹੈ। ਮੌਸਮੀ ਅਨੁਮਾਨ ਖੋਲ੍ਹ ਰਿਹਾ ਹਾਂ।'
            : 'ਅੱਜ ਤੁਹਾਡੇ ਜ਼ਿਲ੍ਹੇ ਦਾ ਮੌਸਮ: 28°C, ਨਮੀ 62%, ਹਵਾ 7 ਕਿਮੀ/ਘੰਟਾ। ਸ਼ਾਮ 04:00 ਵਜੇ ਤੱਕ ਸਪਰੇਅ ਲਈ ਮੌਸਮ ਅਨੁਕੂਲ ਹੈ।',
          mr: isSeasonal
            ? 'मान्सून कल अनुकूल पाऊस दर्शवत आहे. हंगामी अंदाज उघडत आहे.'
            : 'आज आपल्या जिल्ह्यात: 28°C, आर्द्रता 62%, वारा 7 किमी/तास. दुपारी 04:00 पर्यंत फवारणी करणे पूर्णपणे सुरक्षित आहे.'
        }
      };
    }

    // 3. Intent: SOIL_HEALTH & NPK INTERPRETATION
    const soilKeywords = [
      'soil', 'npk', 'fertilizer', 'urea', 'dap', 'nitrogen', 'phosphorus', 'potash', 'zinc', 'ph', 'organic carbon',
      'मिट्टी', 'उर्वरक', 'खाद', 'यूरिया', 'डीएपी', 'नाइट्रोजन', 'फास्फोरस', 'पोटाश', 'मृदा स्वास्थ्य', 'पीएच',
      'ਮਿੱਟੀ', 'ਖਾਦ', 'ਯੂਰੀਆ', 'ਡੀਏਪੀ', 'ਨਾਈਟ੍ਰੋਜਨ', 'ਪੋਟਾਸ਼', 'ਮਿੱਟੀ ਦੀ ਸਿਹਤ',
      'माती', 'खत', 'युरिया', 'डीएपी', 'नायट्रोजन', 'फॉस्फरस', 'पोटॅश', 'मृदा आरोग्य'
    ];

    if (soilKeywords.some(k => raw.includes(k))) {
      const report = SoilCheckAdapter.interpretManualNPK(240, 18, 180, 6.8);

      return {
        intent: 'SOIL_HEALTH',
        confidence: 0.94,
        targetView: 'soil',
        entities: { report },
        actions: [
          { label: 'Open Soil Health Card 🧪', view: 'soil' },
          { label: 'Check Irrigation Schedule 💧', view: 'irrigation' }
        ],
        responses: {
          en: report.plainLanguage.en,
          hi: report.plainLanguage.hi,
          pa: report.plainLanguage.pa,
          mr: report.plainLanguage.mr
        }
      };
    }

    // 4. Intent: BOOK_PESTICIDE & KISAN DRONE
    const bookingTriggers = [
      'book drone', 'spray drone', 'book pesticide', 'spray booking', 'pilot', 'tractor spray',
      'ड्रोन बुक', 'छिड़काव बुकिंग', 'दवा छिड़कना', 'पायलट',
      'ਡਰੋਨ ਬੁੱਕ', 'ਸਪਰੇਅ ਬੁਕਿੰਗ', 'ਡਰੋਨ ਸਪਰੇਅ',
      'ड्रोन बुकिंग', 'फवारणी बुक', 'पायलट'
    ];

    if (bookingTriggers.some(k => raw.includes(k))) {
      const numMatch = raw.match(/\b(\d+)\s*(acre|acres|एकड़|ਏਕੜ|एकर)/i) || raw.match(/\b(\d+)\b/);
      const acreage = numMatch ? parseInt(numMatch[1]) : 5;
      const method = (raw.includes('tractor') || raw.includes('ट्रैक्टर') || raw.includes('ਟਰੈਕਟਰ') || raw.includes('ट्रॅक्टर')) ? 'tractor' : 'drone';

      let crop = 'Wheat';
      if (raw.includes('rice') || raw.includes('paddy') || raw.includes('धान') || raw.includes('ਝੋਨਾ') || raw.includes('भात')) crop = 'Rice';
      if (raw.includes('cotton') || raw.includes('कपास') || raw.includes('ਨਰਮा') || raw.includes('कापूस')) crop = 'Cotton';
      if (raw.includes('tomato') || raw.includes('टमाटर') || raw.includes('ਟਮਾਟਰ') || raw.includes('टोमॅटो')) crop = 'Tomato';

      return {
        intent: 'BOOK_PESTICIDE',
        confidence: 0.95,
        targetView: 'pesticide',
        entities: { acreage, method, crop },
        actions: [
          { label: `Schedule Pilot for ${acreage} Acres 🚁`, view: 'pesticide' },
          { label: 'Select Agrochemicals 🛒', view: 'pesticide' }
        ],
        responses: {
          en: `Opening Agrochemical Catalog & Spraying Booking for ${acreage} acres of ${crop} via Kisan ${method === 'drone' ? 'Drone' : 'Tractor'}.`,
          hi: `किसान ${method === 'drone' ? 'ड्रोन' : 'ट्रैक्टर'} द्वारा ${acreage} एकड़ ${crop} के लिए कीटनाशक व छिड़काव बुकिंग खोली जा रही है।`,
          pa: `ਕਿਸਾਨ ${method === 'drone' ? 'ਡਰੋਨ' : 'ਟਰੈਕਟਰ'} ਰਾਹੀਂ ${acreage} ਏਕੜ ${crop} ਲਈ ਸਪਰੇਅ ਬੁਕਿੰਗ ਖੋਲ੍ਹ ਰਿਹਾ ਹਾਂ।`,
          mr: `किसान ${method === 'drone' ? 'ड्रोन' : 'ट्रॅक्टर'} द्वारे ${acreage} एकर ${crop} साठी फवारणी बुकिंग उघडत आहे.`
        }
      };
    }

    // 5. Intent: IRRIGATION_ADVICE (Rules Engine)
    const irrigationKeywords = [
      'irrigation', 'water', 'moisture', 'pump', 'drip', 'watering', 'sprinkler', 'tube well', 'irrigate',
      'सिंचाई', 'पानी', 'नमी', 'पंप', 'ड्रिप', 'ट्यूबवेल', 'पानी देना', 'सिंचाई का समय',
      'ਸਿੰਚਾਈ', 'ਪਾਣੀ', 'ਨਮੀ', 'ਪੰਪ', 'ਡਰਿੱਪ', 'ਟਿਊਬਵੈੱਲ', 'ਪਾਣੀ ਲਾਉਣਾ',
      'सिंचन', 'पाणी', 'ओलावा', 'पंप', 'ठिबक', 'पाणी व्यवस्थापन', 'पाणी देणे'
    ];

    if (irrigationKeywords.some(k => raw.includes(k))) {
      let detectedCrop = 'wheat';
      if (raw.includes('rice') || raw.includes('paddy') || raw.includes('धान') || raw.includes('ਝੋਨਾ') || raw.includes('ਝੋਨੇ') || raw.includes('भात')) detectedCrop = 'rice';
      else if (raw.includes('cotton') || raw.includes('कपास') || raw.includes('ਨਰਮਾ') || raw.includes('ਨਰਮੇ') || raw.includes('ਕਪਾਹ') || raw.includes('कापूस')) detectedCrop = 'cotton';
      else if (raw.includes('sugarcane') || raw.includes('cane') || raw.includes('गन्ना') || raw.includes('ਕਮਾਦ') || raw.includes('ऊस')) detectedCrop = 'sugarcane';
      else if (raw.includes('mustard') || raw.includes('सरसों') || raw.includes('ਸਰ੍ਹੋਂ') || raw.includes('मोहरी')) detectedCrop = 'mustard';
      else if (raw.includes('tomato') || raw.includes('टमाटर') || raw.includes('ਟਮਾਟਰ') || raw.includes('टोमॅटो')) detectedCrop = 'tomato';

      let detectedStage = null;
      if (raw.includes('cri') || raw.includes('crown root') || raw.includes('पहली सिंचाई') || raw.includes('ਪਹਿਲੀ ਸਿੰਚਾਈ')) detectedStage = 'cri';
      else if (raw.includes('boll') || raw.includes('टिंडे') || raw.includes('ਟੀਂਡੇ')) detectedStage = 'boll_dev';
      else if (raw.includes('panicle') || raw.includes('बाली') || raw.includes('ਸਿੱਟਾ')) detectedStage = 'panicle';

      const moistMatch = raw.match(/moisture\s*(\d+)/i) || raw.match(/नमी\s*(\d+)/i) || raw.match(/ओलावा\s*(\d+)/i);
      const soilMoisture = moistMatch ? parseInt(moistMatch[1]) : 32;

      const recommendation = IrrigationAdapter.calculatePrescription({
        cropKey: detectedCrop,
        stageId: detectedStage,
        soilMoisturePercent: soilMoisture,
        rainForecastMm: 0
      });

      return {
        intent: 'IRRIGATION_ADVICE',
        confidence: 0.96,
        targetView: 'irrigation',
        entities: {
          crop: detectedCrop,
          stageId: detectedStage,
          soilMoisture,
          recommendation
        },
        actions: [
          { label: 'View Irrigation Plan 💧', view: 'irrigation' },
          { label: 'Check Rain Forecast ☀️', view: 'weather' }
        ],
        responses: {
          en: recommendation.plainLanguage.en,
          hi: recommendation.plainLanguage.hi,
          pa: recommendation.plainLanguage.pa,
          mr: recommendation.plainLanguage.mr
        }
      };
    }

    // 6. Intent: DETECT_DISEASE (Phase 5 Pathology NLP Integration)
    const diseaseKeywords = [
      'disease', 'leaf', 'yellow rust', 'blight', 'curl', 'pest', 'fungus', 'infection', 'spot', 'rot', 'worm', 'white rust',
      'रोग', 'बीमारी', 'कीड़ा', 'पत्ता', 'पीला रतुआ', 'झुलसा', 'मरोड़', 'फफूंद', 'धब्बे', 'इल्ली', 'सफेद रतुआ', 'लाल सड़न',
      'ਰੋਗ', 'ਬਿਮਾਰੀ', 'ਕੀੜਾ', 'ਪੱਤਾ', 'ਪੀਲਾ ਰਤੂਆ', 'ਝੁਲਸਾ', 'ਮਰੋੜ', 'ਉੱਲੀ', 'ਚਿੱਟਾ ਰਤੂਆ',
      'रोग', 'आजार', 'कीड', 'पान', 'झुरणे', 'तांबेरा', 'अळी', 'बुरशी', 'करपा', 'तांबडा'
    ];

    if (diseaseKeywords.some(k => raw.includes(k))) {
      const match = DiseaseDetectionAdapter.diagnoseSymptoms(raw);

      return {
        intent: 'DETECT_DISEASE',
        confidence: 0.95,
        targetView: 'disease',
        entities: {
          sampleId: match.id,
          cropKey: match.cropKey,
          diseaseName: match.diseaseName,
          bookingPayload: match.bookingPayload
        },
        actions: [
          { label: 'Book Kisan Drone Treatment 🚀', view: 'pesticide' },
          { label: 'Open Leaf Scanner 🔍', view: 'disease' }
        ],
        responses: {
          en: match.plainLanguage.en,
          hi: match.plainLanguage.hi,
          pa: match.plainLanguage.pa,
          mr: match.plainLanguage.mr
        }
      };
    }

    // 7. UNRECOGNIZED / FALLBACK
    return {
      intent: 'UNKNOWN',
      confidence: 0.2,
      targetView: null,
      entities: {},
      responses: {
        en: "I didn't quite understand that agricultural query. Please select a service below:",
        hi: "मुझे आपका कृषि प्रश्न समझ नहीं आया। कृपया नीचे दिए गए विकल्पों में से एक चुनें:",
        pa: "ਮੈਨੂੰ ਤੁਹਾਡਾ ਸਵਾਲ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸਮਝ ਨਹੀਂ ਆਇਆ। ਕਿਰਪਾ ਕਰਕੇ ਹੇਠਾਂ ਦਿੱਤੇ ਵਿਕਲਪਾਂ ਵਿੱਚੋਂ ਚੁਣੋ:",
        mr: "मला तुमचा कृषी प्रश्न पूर्णपणे समजला नाही. कृपया खालील पर्यायांमधून एक निवडा:"
      }
    };
  }
}
