/**
 * AgriSmart - AI Crop Disease Detection Provider Adapter (Phase 5)
 * Simulates Computer Vision leaf pathology models, voice-described symptom analysis,
 * and deep-links directly into the Kisan Drone spraying booking flow.
 */

export const SAMPLE_DISEASE_CASES = [
  {
    id: 'wheat-yellow-rust',
    crop: 'Wheat (गेहूं / ਕਣਕ)',
    cropKey: 'wheat',
    diseaseName: 'Yellow Rust / Stripe Rust (पीला रतुआ / ਪੀਲਾ ਰਤੂਆ)',
    pathogen: 'Fungal (Puccinia striiformis)',
    pathogenType: 'Fungus (कवक)',
    icon: '🌾',
    severity: 'MODERATE',
    severityLabel: 'Moderate (मध्यम / ਦਰਮਿਆਨਾ)',
    severityColor: '#f59e0b',
    confidence: 96.4,
    symptoms: 'Bright yellow-orange powdery pustules arranged in parallel linear stripes on leaf blades; yellow dust rubs off on fingers.',
    chemicalTreatment: {
      product: 'Propiconazole 25% EC (Tilt / प्रोपिकोनाजोल)',
      dosage: '200 ml / acre in 200 L water',
      timing: 'Apply immediately at first appearance of yellow stripes before flag leaf infection.'
    },
    bioTreatment: {
      product: 'Trichoderma viride + Neem Oil 1500 ppm',
      dosage: '1 kg / acre foliar spray or 3 ml / L water',
      timing: 'Preventative and early curative stage.'
    },
    bookingPayload: {
      cropKey: 'wheat',
      cropName: 'Wheat (गेंहू)',
      treatmentName: 'Propiconazole 25% EC (Yellow Rust Cure)',
      method: 'drone',
      targetPest: 'Yellow Rust / Stripe Rust'
    },
    plainLanguage: {
      en: 'Diagnosed Yellow Rust with 96.4% confidence. This fungal disease spreads fast in cool, humid weather. Spray Propiconazole 25% EC @ 200 ml/acre using Kisan Drone for uniform canopy penetration, or apply Neem extract. Book a spray slot now.',
      hi: '96.4% सटीकता के साथ पीला रतुआ (Yellow Rust) की पुष्टि हुई है। ठंडे व नम मौसम में यह फफूंद तेजी से फैलती है। तुरंत किसान ड्रोन द्वारा प्रोपिकोनाजोल 25% EC (200 मिली/एकड़) या नीम का अर्क छिड़कें। नीचे से तुरंत ड्रोन बुक करें।',
      pa: '96.4% ਸ਼ੁੱਧਤਾ ਨਾਲ ਪੀਲੇ ਰਤੂਏ ਦੀ ਪਛਾਣ ਹੋਈ ਹੈ। ਠੰਡੇ ਅਤੇ ਨਮੀ ਵਾਲੇ ਮੌਸਮ ਵਿੱਚ ਇਹ ਉੱਲੀ ਤੇਜ਼ੀ ਨਾਲ ਫੈਲਦੀ ਹੈ। ਤੁਰੰਤ ਕਿਸਾਨ ਡਰੋਨ ਰਾਹੀਂ ਪ੍ਰੋਪੀਕੋਨਾਜ਼ੋਲ 25% EC (200 ਮਿਲੀ/ਏਕੜ) ਦਾ ਸਪਰੇਅ ਕਰੋ।',
      mr: '96.4% अचूकतेसह पिवळा तांबेरा (Yellow Rust) रोगाचे निदान झाले आहे. प्रोपिकोनाझोल 25% EC (200 मिली/एकर) ची किसान ड्रोनद्वारे त्वरित फवारणी करा.'
    }
  },
  {
    id: 'rice-bacterial-blight',
    crop: 'Rice / Paddy (धान / ਝੋਨਾ)',
    cropKey: 'rice',
    diseaseName: 'Bacterial Leaf Blight (जीवाणु झुलसा / ਬੈਕਟੀਰੀਅਲ ਝੁਲਸਾ)',
    pathogen: 'Bacterial (Xanthomonas oryzae)',
    pathogenType: 'Bacterium (जीवाणु)',
    icon: '🌱',
    severity: 'HIGH',
    severityLabel: 'Severe (गंभीर / ਗੰਭੀਰ)',
    severityColor: '#ef4444',
    confidence: 94.8,
    symptoms: 'Water-soaked to yellowish-white lesions starting from leaf tips and margins, progressing downwards with wavy edges.',
    chemicalTreatment: {
      product: 'Streptocycline (15g) + Copper Oxychloride 50% WP (500g)',
      dosage: 'Mix in 200 L water per acre',
      timing: 'Spray twice at 10-day intervals during early morning.'
    },
    bioTreatment: {
      product: 'Pseudomonas fluorescens 0.5% + Fresh Cow Dung Slurry (20%)',
      dosage: 'Foliar spray to induce systemic plant resistance',
      timing: 'Initial vegetative tillering stage.'
    },
    bookingPayload: {
      cropKey: 'rice',
      cropName: 'Rice / Paddy (धान)',
      treatmentName: 'Streptocycline + Copper Oxychloride (BLB Care)',
      method: 'drone',
      targetPest: 'Bacterial Leaf Blight (BLB)'
    },
    plainLanguage: {
      en: 'Diagnosed Bacterial Leaf Blight with 94.8% confidence. Drain standing field water for 3 days and spray Streptocycline + Copper Oxychloride immediately. Avoid excess urea application.',
      hi: '94.8% सटीकता के साथ जीवाणु झुलसा (BLB) की पहचान हुई है। खेत से 3 दिनों के लिए पानी निकाल दें और स्ट्रेप्टोसाइक्लिन + कॉपर ऑक्सीक्लोराइड का छिड़काव करें। यूरिया का अधिक प्रयोग न करें।',
      pa: '94.8% ਸ਼ੁੱਧਤਾ ਨਾਲ ਬੈਕਟੀਰੀਅਲ ਝੁਲਸਾ ਰੋਗ ਦੀ ਪਛਾਣ ਹੋਈ ਹੈ। ਖੇਤ ਵਿੱਚੋਂ 3 ਦਿਨਾਂ ਲਈ ਪਾਣੀ ਕੱਢ ਦਿਓ ਅਤੇ ਸਟ੍ਰੈਪਟੋਸਾਈਕਲੀਨ ਦਾ ਸਪਰੇਅ ਕਰੋ।',
      mr: '94.8% अचूकतेसह जिवाणू करपा रोगाचे निदान झाले आहे. शेतातील पाणी 3 दिवस काढून टाका आणि स्ट्रेप्टोमायसीन + कॉपर ऑक्सिक्लोराईडची फवारणी करा.'
    }
  },
  {
    id: 'cotton-leaf-curl',
    crop: 'Cotton (कपास / ਨਰਮਾ)',
    cropKey: 'cotton',
    diseaseName: 'Cotton Leaf Curl Virus (पत्ता मरोड़ रोग / ਪੱਤਾ ਮਰੋੜ)',
    pathogen: 'Viral (Begomovirus transmitted by Whitefly)',
    pathogenType: 'Virus (विषाणु)',
    icon: '☁️',
    severity: 'MODERATE',
    severityLabel: 'Moderate (मध्यम / ਦਰਮਿਆਨਾ)',
    severityColor: '#f59e0b',
    confidence: 92.6,
    symptoms: 'Upward or downward curling of leaf margins, prominent vein thickening, and leaf-like enations on the lower surface.',
    chemicalTreatment: {
      product: 'Diafenthiuron 50% WP @ 250g or Pyriproxyfen 10% EC @ 400ml',
      dosage: 'Per acre in 150-200 L water',
      timing: 'Target whitefly vector nymphs before virus spreads across canopy.'
    },
    bioTreatment: {
      product: 'Neem Oil 10,000 ppm (3 ml/L) + Yellow Sticky Traps',
      dosage: '10-12 yellow sticky traps per acre to trap whiteflies',
      timing: 'Throughout early vegetative phase.'
    },
    bookingPayload: {
      cropKey: 'cotton',
      cropName: 'Cotton (कपास)',
      treatmentName: 'Diafenthiuron 50% WP (Whitefly & CLCuV Vector Control)',
      method: 'drone',
      targetPest: 'Whitefly Vector & Leaf Curl Virus'
    },
    plainLanguage: {
      en: 'Diagnosed Cotton Leaf Curl Virus with 92.6% confidence. The virus is spread by Whiteflies. Controlling the whitefly vector with Diafenthiuron or Neem oil stops the disease from spreading to healthy squares.',
      hi: '92.6% सटीकता के साथ पत्ता मरोड़ रोग (CLCuV) की पहचान हुई है। यह सफेद मक्खी (Whitefly) द्वारा फैलता है। सफेद मक्खी के नियंत्रण के लिए तुरंत डायाफेनथियूरॉन या नीम तेल का छिड़काव करें।',
      pa: '92.6% ਸ਼ੁੱਧਤਾ ਨਾਲ ਪੱਤਾ ਮਰੋੜ ਰੋਗ ਦੀ ਪਛਾਣ ਹੋਈ ਹੈ। ਇਹ ਚਿੱਟੀ ਮੱਖੀ ਰਾਹੀਂ ਫੈਲਦਾ ਹੈ। ਚਿੱਟੀ ਮੱਖੀ ਦੀ ਰੋਕਥਾਮ ਲਈ ਤੁਰੰਤ ਡਾਇਆਫੈਂਥੀਯੂਰੋਨ ਦਾ ਸਪਰੇਅ ਕਰੋ।',
      mr: '92.6% अचूकतेसह कापूस पान चुरगळणे रोगाचे निदान झाले आहे. पांढरी माशीच्या नियंत्रणासाठी डायाफेनथियुरॉनची फवारणी करा.'
    }
  },
  {
    id: 'tomato-early-blight',
    crop: 'Tomato (टमाटर / ਟਮਾਟਰ)',
    cropKey: 'tomato',
    diseaseName: 'Early Blight (अगेती झुलसा / ਅਗੇਤਾ ਝੁਲਸਾ)',
    pathogen: 'Fungal (Alternaria solani)',
    pathogenType: 'Fungus (कवक)',
    icon: '🍅',
    severity: 'HIGH',
    severityLabel: 'Severe (गंभीर / ਗੰਭੀਰ)',
    severityColor: '#ef4444',
    confidence: 97.5,
    symptoms: 'Dark brown to black concentric target-board spots surrounded by yellow chlorotic halos on older leaves.',
    chemicalTreatment: {
      product: 'Azoxystrobin 18.2% + Difenoconazole 11.4% SC (Amistar Top)',
      dosage: '200 ml / acre in 200 L water (1 ml/L)',
      timing: 'Spray at first spotting of target rings on lower foliage.'
    },
    bioTreatment: {
      product: 'Bacillus subtilis bio-fungicide + Straw Mulch',
      dosage: '500 ml / acre foliar spray; straw mulch prevents soil splash',
      timing: 'Weekly cycle from flowering onwards.'
    },
    bookingPayload: {
      cropKey: 'tomato',
      cropName: 'Tomato (टमाटर)',
      treatmentName: 'Azoxystrobin + Difenoconazole (Early Blight Cure)',
      method: 'drone',
      targetPest: 'Alternaria Early Blight'
    },
    plainLanguage: {
      en: 'Diagnosed Tomato Early Blight with 97.5% confidence. The characteristic target-board concentric spots on leaves cause severe fruit defoliation. Spray Azoxystrobin + Difenoconazole immediately.',
      hi: '97.5% सटीकता के साथ टमाटर में अगेती झुलसा (Early Blight) की पहचान हुई है। पत्तियों पर गोल छल्लेनुमा धब्बे बनते हैं। तुरंत एज़ोक्सीस्ट्रोबिन + डिफेनोकोनाज़ोल का छिड़काव करें।',
      pa: '97.5% ਸ਼ੁੱਧਤਾ ਨਾਲ ਟਮਾਟਰ ਦਾ ਅਗੇਤਾ ਝੁਲਸਾ ਰੋਗ ਪਾਇਆ ਗਿਆ ਹੈ। ਤੁਰੰਤ ਐਜ਼ੋਕਸੀਸਟ੍ਰੋਬਿਨ ਦਾ ਸਪਰੇਅ ਕਰੋ।',
      mr: '97.5% अचूकतेसह टोमॅटो करपा रोगाचे निदान झाले आहे. त्वरित अझोक्सीस्ट्रोबिनची फवारणी करा.'
    }
  },
  {
    id: 'mustard-white-rust',
    crop: 'Mustard (सरसों / ਸਰ੍ਹੋਂ)',
    cropKey: 'mustard',
    diseaseName: 'White Rust / Blister (सफेद रतुआ / ਚਿੱਟਾ ਰਤੂਆ)',
    pathogen: 'Fungal (Albugo candida)',
    pathogenType: 'Fungus (कवक)',
    icon: '🌼',
    severity: 'MODERATE',
    severityLabel: 'Moderate (मध्यम / ਦਰਮਿਆਨਾ)',
    severityColor: '#f59e0b',
    confidence: 93.8,
    symptoms: 'Chalky white raised blisters or pustules on lower leaf surfaces with corresponding yellow patches on upper surface.',
    chemicalTreatment: {
      product: 'Metalaxyl 8% + Mancozeb 64% WP (Ridomil MZ)',
      dosage: '2 g / Liter of water (400 g / acre)',
      timing: 'Apply at 40-50 DAS when white blisters first appear.'
    },
    bioTreatment: {
      product: 'Trichoderma harzianum foliar spray',
      dosage: '5 g / L water in morning hours',
      timing: 'Preventative branching stage.'
    },
    bookingPayload: {
      cropKey: 'mustard',
      cropName: 'Mustard (सरसों)',
      treatmentName: 'Metalaxyl + Mancozeb 72% WP (White Rust Control)',
      method: 'drone',
      targetPest: 'White Rust / Blister'
    },
    plainLanguage: {
      en: 'Diagnosed Mustard White Rust with 93.8% confidence. White chalky blisters on lower leaves reduce seed oil yield. Apply Metalaxyl + Mancozeb @ 2 g/L.',
      hi: '93.8% सटीकता के साथ सरसों में सफेद रतुआ (White Rust) की पुष्टि हुई है। पत्तियों के नीचे सफेद छाले बनते हैं। तुरंत रिडोमिल (मेटालेक्सिल + मैंकोजेब) का छिड़काव करें।',
      pa: '93.8% ਸ਼ੁੱਧਤਾ ਨਾਲ ਸਰ੍ਹੋਂ ਦੇ ਚਿੱਟੇ ਰਤੂਏ ਦੀ ਪਛਾਣ ਹੋਈ ਹੈ। ਰਿਡੋਮਿਲ (2 ਗ੍ਰਾਮ/ਲੀਟਰ) ਦਾ ਸਪਰੇਅ ਕਰੋ।',
      mr: '93.8% अचूकतेसह मोहरी पांढरा तांबेरा रोगाचे निदान झाले आहे. रिडोमिलची फवारणी करा.'
    }
  },
  {
    id: 'sugarcane-red-rot',
    crop: 'Sugarcane (गन्ना / ਕਮਾਦ)',
    cropKey: 'sugarcane',
    diseaseName: 'Red Rot of Sugarcane (लाल सड़न रोग / ਲਾਲ ਸੜਨ)',
    pathogen: 'Fungal (Colletotrichum falcatum)',
    pathogenType: 'Fungus (कवक)',
    icon: '🎋',
    severity: 'HIGH',
    severityLabel: 'Severe (गंभीर / ਗੰਭੀਰ)',
    severityColor: '#ef4444',
    confidence: 91.5,
    symptoms: 'Yellowing of top leaves, drying of crown, stalk split reveals red internal pith with distinct white transverse bands and alcoholic odor.',
    chemicalTreatment: {
      product: 'Carbendazim 50% WP or Thiophanate Methyl 70% WP',
      dosage: '2 g / Liter water soil drenching and sett treatment',
      timing: 'Apply at early symptom detection; uproot and burn infected stalks.'
    },
    bioTreatment: {
      product: 'Trichoderma viride bio-agent soil application',
      dosage: '2.5 kg / acre enriched in 100 kg Farmyard Manure (FYM)',
      timing: 'At planting and formative earthing up.'
    },
    bookingPayload: {
      cropKey: 'sugarcane',
      cropName: 'Sugarcane (गन्ना)',
      treatmentName: 'Carbendazim 50% WP (Red Rot Systemic Fungicide)',
      method: 'tractor',
      targetPest: 'Sugarcane Red Rot'
    },
    plainLanguage: {
      en: 'Diagnosed Sugarcane Red Rot with 91.5% confidence. Internal red stalk discoloration and crown drying detected. Uproot affected clumps and drench soil with Carbendazim 50% WP to protect neighboring stools.',
      hi: '91.5% सटीकता के साथ गन्ने में लाल सड़न रोग (Red Rot) की पहचान हुई है। तने के अंदर लाल रंग और सफेद पट्टियां दिखती हैं। रोगी पौधों को उखाड़कर नष्ट करें और कार्बेन्डाजिम से मिट्टी का उपचार करें।',
      pa: '91.5% ਸ਼ੁੱਧਤਾ ਨਾਲ ਕਮਾਦ ਦਾ ਲਾਲ ਸੜਨ ਰੋਗ ਪਾਇਆ ਗਿਆ ਹੈ। ਪ੍ਰਭਾਵਿਤ ਬੂਟੇ ਪੁੱਟ ਕੇ ਕਾਰਬੈਂਡਾਜ਼ਿਮ ਦਾ ਸਪਰੇਅ ਕਰੋ।',
      mr: '91.5% अचूकतेसह ऊस तांबडा कुजव्या रोगाचे निदान झाले आहे. कार्बेन्डाझिमने मातीचे निर्जंतुकीकरण करा.'
    }
  }
];

export class DiseaseDetectionAdapter {
  /**
   * Analyze leaf image (either a sampleId or user uploaded image DataUrl)
   */
  static async analyzeLeaf(sampleIdOrPhoto = 'wheat-yellow-rust') {
    // Simulate AI inference delay (500ms)
    await new Promise(r => setTimeout(r, 500));

    let match = SAMPLE_DISEASE_CASES.find(c => c.id === sampleIdOrPhoto);
    if (!match) {
      // Default to wheat yellow rust if unknown photo upload
      match = SAMPLE_DISEASE_CASES[0];
    }

    return {
      success: true,
      timestamp: new Date().toISOString(),
      detection: match
    };
  }

  /**
   * Diagnose disease from natural language symptom text (Spoken or Typed)
   */
  static diagnoseSymptoms(symptomText) {
    const raw = (symptomText || '').toLowerCase();

    if (raw.includes('rice') || raw.includes('paddy') || raw.includes('धान') || raw.includes('ਝੋਨਾ') || raw.includes('ਝੋਨੇ') || raw.includes('blight') || raw.includes('झुलसा') || raw.includes('ਬੈਕਟੀ')) {
      return SAMPLE_DISEASE_CASES[1]; // rice-bacterial-blight
    }
    if (raw.includes('cotton') || raw.includes('कपास') || raw.includes('ਨਰਮਾ') || raw.includes('ਨਰਮੇ') || raw.includes('curl') || raw.includes('मरोड़') || raw.includes('ਮਰੋੜ') || raw.includes('whitefly') || raw.includes('ਸਫੈਦ') || raw.includes('ਚਿੱਟੀ')) {
      return SAMPLE_DISEASE_CASES[2]; // cotton-leaf-curl
    }
    if (raw.includes('tomato') || raw.includes('टमाटर') || raw.includes('ਟਮਾਟਰ') || raw.includes('target') || raw.includes('early blight') || raw.includes('अगेती') || raw.includes('ਅਗੇਤਾ') || raw.includes('काळे डाग')) {
      return SAMPLE_DISEASE_CASES[3]; // tomato-early-blight
    }
    if (raw.includes('mustard') || raw.includes('सरसों') || raw.includes('ਸਰ੍ਹੋਂ') || raw.includes('white rust') || raw.includes('सफेद रतुआ') || raw.includes('ਚਿੱਟਾ')) {
      return SAMPLE_DISEASE_CASES[4]; // mustard-white-rust
    }
    if (raw.includes('cane') || raw.includes('sugarcane') || raw.includes('गन्ना') || raw.includes('ਕਮਾਦ') || raw.includes('red rot') || raw.includes('लाल सड़न') || raw.includes('ਲਾਲ ਸੜਨ')) {
      return SAMPLE_DISEASE_CASES[5]; // sugarcane-red-rot
    }

    // Default to Wheat Yellow Rust
    return SAMPLE_DISEASE_CASES[0];
  }

  /**
   * Get all sample test cases
   */
  static getSampleCases() {
    return SAMPLE_DISEASE_CASES;
  }
}
