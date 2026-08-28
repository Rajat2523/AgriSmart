/**
 * AgriSmart - Soil Testing Provider Adapter (Phase 3 Deepened)
 * Supports Soil Health Card (SHC) ID Lookups, Interactive Manual N-P-K/pH calculation,
 * and Jargon-Free Plain-Language Agronomic Interpretation.
 */

export const SAMPLE_SOIL_CARDS = {
  'SHC-PB-2026-8942': {
    cardId: 'SHC-PB-2026-8942',
    farmerName: 'Ramesh Patel',
    district: 'Ludhiana, Punjab',
    sampleDate: '24 Aug 2026',
    soilType: 'Alluvial Loam (दोमट)',
    n: 240,
    p: 24,
    k: 185,
    ph: 6.8,
    oc: 0.68,
    ec: 0.42
  },
  'SHC-MH-2026-4412': {
    cardId: 'SHC-MH-2026-4412',
    farmerName: 'Suresh Patil',
    district: 'Nashik, Maharashtra',
    sampleDate: '18 Aug 2026',
    soilType: 'Black Cotton Soil (काली मिट्टी)',
    n: 180,
    p: 14,
    k: 290,
    ph: 7.9,
    oc: 0.52,
    ec: 0.55
  },
  'SHC-HR-2026-1093': {
    cardId: 'SHC-HR-2026-1093',
    farmerName: 'Baldev Singh',
    district: 'Karnal, Haryana',
    sampleDate: '21 Aug 2026',
    soilType: 'Sandy Loam (बलुई दोमट)',
    n: 310,
    p: 32,
    k: 160,
    ph: 6.4,
    oc: 0.74,
    ec: 0.38
  },
  'SHC-AP-2026-7721': {
    cardId: 'SHC-AP-2026-7721',
    farmerName: 'Koteswara Rao',
    district: 'Guntur, Andhra Pradesh',
    sampleDate: '15 Aug 2026',
    soilType: 'Red Soil (लाल मिट्टी)',
    n: 195,
    p: 20,
    k: 210,
    ph: 5.8,
    oc: 0.45,
    ec: 0.30
  }
};

export class SoilCheckAdapter {
  /**
   * Lookup Soil Health Card by ID
   */
  static async lookupSoilCard(cardId = 'SHC-PB-2026-8942', crop = 'Wheat') {
    await new Promise(r => setTimeout(r, 280));
    const card = SAMPLE_SOIL_CARDS[cardId] || SAMPLE_SOIL_CARDS['SHC-PB-2026-8942'];
    return this.calculateManualSoilReport({
      cardId: card.cardId,
      farmerName: card.farmerName,
      district: card.district,
      sampleDate: card.sampleDate,
      soilType: card.soilType,
      n: card.n,
      p: card.p,
      k: card.k,
      ph: card.ph,
      oc: card.oc,
      ec: card.ec,
      crop
    });
  }

  static async getSoilReportByCardId(cardId, crop = 'Wheat') {
    return this.lookupSoilCard(cardId, crop);
  }

  static interpretManualNPK(n = 240, p = 24, k = 185, ph = 6.8, crop = 'Wheat') {
    return this.calculateManualSoilReport({ n, p, k, ph, crop });
  }

  /**
   * Interactive calculation for Manual N-P-K, pH & Organic Carbon inputs
   */
  static calculateManualSoilReport({
    cardId = 'MANUAL-ENTRY',
    farmerName = 'Farmer',
    district = 'Local Farm',
    sampleDate = 'Today',
    soilType = 'Alluvial Loam',
    n = 240,
    p = 24,
    k = 185,
    ph = 6.8,
    oc = 0.68,
    ec = 0.42,
    crop = 'Wheat'
  }) {
    // 1. Calculate Nutrient Statuses & Benchmark Percentages
    // Nitrogen: Target 280 - 450 kg/ha
    const nTarget = 350;
    const nPct = Math.min(100, Math.round((n / nTarget) * 75));
    let nStatus = 'Optimal (संतुलित)';
    let nClass = 'status-optimal';
    if (n < 280) { nStatus = 'Deficient / Low (कम)'; nClass = 'status-deficient'; }
    else if (n > 480) { nStatus = 'Excess (अधिक)'; nClass = 'status-excess'; }

    // Phosphorus: Target 18 - 35 kg/ha
    const pTarget = 28;
    const pPct = Math.min(100, Math.round((p / pTarget) * 75));
    let pStatus = 'Optimal (संतुलित)';
    let pClass = 'status-optimal';
    if (p < 18) { pStatus = 'Deficient / Low (कम)'; pClass = 'status-deficient'; }
    else if (p > 38) { pStatus = 'Excess (अधिक)'; pClass = 'status-excess'; }

    // Potassium: Target 150 - 280 kg/ha
    const kTarget = 220;
    const kPct = Math.min(100, Math.round((k / kTarget) * 75));
    let kStatus = 'Optimal (संतुलित)';
    let kClass = 'status-optimal';
    if (k < 150) { kStatus = 'Deficient / Low (कम)'; kClass = 'status-deficient'; }
    else if (k > 320) { kStatus = 'High / Rich (प्रचुर)'; kClass = 'status-optimal'; }

    // 2. pH Classification
    let phScale = 'Neutral / Ideal (उत्तम)';
    let phAdvice = 'Optimal nutrient uptake range for most field crops.';
    if (ph < 6.0) {
      phScale = 'Acidic Soil (अम्लीय मिट्टी)';
      phAdvice = 'Apply 250 kg Agricultural Lime (चूना) per acre to neutralize acidity and unlock phosphorus.';
    } else if (ph > 7.5) {
      phScale = 'Alkaline Soil (क्षारीय मिट्टी)';
      phAdvice = 'Apply 150 kg Agricultural Gypsum (जिप्सम) or compost to improve micronutrient availability.';
    }

    // 3. Health Score (0 - 100)
    let score = 100;
    if (n < 280) score -= 14;
    if (p < 18) score -= 10;
    if (k < 150) score -= 8;
    if (ph < 6.0 || ph > 7.8) score -= 10;
    if (oc < 0.5) score -= 8;

    score = Math.max(35, Math.min(98, score));

    // 4. Generate Plain-Language Agronomic Interpretations
    const plainLanguage = this.generatePlainLanguageSummary({ n, p, k, ph, oc, score, nStatus, pStatus, kStatus, phScale, crop });

    // 5. Tailored Fertilizer Plan
    const fertilizerPlan = [];
    if (n < 280) {
      fertilizerPlan.push({ fertilizer: 'Neem-Coated Urea', dose: '90 – 110 kg / acre', split: 'Basal (45kg) + 1st Irrigation (45kg) + Tillering (20kg)' });
    } else {
      fertilizerPlan.push({ fertilizer: 'Neem-Coated Urea', dose: '60 kg / acre', split: 'Standard basal & vegetative split' });
    }

    if (p < 18) {
      fertilizerPlan.push({ fertilizer: 'Di-Ammonium Phosphate (DAP)', dose: '60 kg / acre', split: 'Full basal placement at sowing' });
    } else {
      fertilizerPlan.push({ fertilizer: 'Di-Ammonium Phosphate (DAP)', dose: '40 kg / acre', split: 'Basal at sowing' });
    }

    if (k < 150) {
      fertilizerPlan.push({ fertilizer: 'Muriate of Potash (MOP)', dose: '35 kg / acre', split: 'Basal application at seed bed preparation' });
    } else {
      fertilizerPlan.push({ fertilizer: 'Muriate of Potash (MOP)', dose: '20 kg / acre', split: 'Basal at sowing' });
    }

    fertilizerPlan.push({ fertilizer: 'Zinc Sulfate 21%', dose: '10 kg / acre', split: 'Soil broadcast with compost' });

    return {
      cardId,
      farmerName,
      district,
      sampleDate,
      soilType,
      healthScore: score,
      plainLanguage,
      nutrients: {
        nitrogen: { value: n, unit: 'kg/ha', target: '280 - 450', percentage: nPct, status: nStatus, statusClass: nClass },
        phosphorus: { value: p, unit: 'kg/ha', target: '18 - 35', percentage: pPct, status: pStatus, statusClass: pClass },
        potassium: { value: k, unit: 'kg/ha', target: '150 - 280', percentage: kPct, status: kStatus, statusClass: kClass }
      },
      indicators: {
        ph: { value: ph, scale: phScale, advice: phAdvice },
        organicCarbon: { value: `${oc}%`, status: oc >= 0.6 ? 'Adequate (संतोषजनक)' : 'Low (कम)' },
        electricalConductivity: { value: `${ec} dS/m`, status: ec < 1.0 ? 'Non-Saline (सुरक्षित)' : 'Saline Warning' }
      },
      fertilizerPlan
    };
  }

  /**
   * Plain-Language Interpretation Engine
   */
  static generatePlainLanguageSummary({ n, p, k, ph, oc, score, crop = 'Wheat' }) {
    let summaryTextEn = '';
    let summaryTextHi = '';
    let summaryTextPa = '';
    let summaryTextMr = '';

    // English
    if (n < 280) {
      summaryTextEn = `Your soil health is Good (${score}/100). Nitrogen is low (${n} kg/ha) for ${crop}: apply 2 bags of Urea split across first two waterings. Phosphorus and Potash are balanced. Soil pH is ${ph} which allows healthy nutrient absorption.`;
    } else {
      summaryTextEn = `Your soil health is Excellent (${score}/100). Nitrogen, Phosphorus, and Potash are all in optimal balance for your ${crop} crop. Maintain standard fertilizer doses.`;
    }

    // Hindi
    if (n < 280) {
      summaryTextHi = `आपकी मिट्टी का स्वास्थ्य स्कोर ${score}/100 (उत्तम) है। ${crop} फसल के लिए नाइट्रोजन कम (${n} किग्रा/हेक्टेयर) है: पहली दो सिंचाइयों में 2 बोरी यूरिया डालें। फास्फोरस व पोटाश संतुलित हैं। मिट्टी का pH ${ph} पोषक तत्व सोखने के लिए बिल्कुल सही है।`;
    } else {
      summaryTextHi = `आपकी मिट्टी का स्वास्थ्य बहुत अच्छा (${score}/100) है। ${crop} के लिए नाइट्रोजन, फास्फोरस और पोटाश तीनों संतुलित हैं। सामान्य खाद की मात्रा बनाए रखें।`;
    }

    // Punjabi
    if (n < 280) {
      summaryTextPa = `ਤੁਹਾਡੀ ਮਿੱਟੀ ਦੀ ਸਿਹਤ ${score}/100 ਬਹੁਤ ਵਧੀਆ ਹੈ। ${crop} ਲਈ ਨਾਈਟ੍ਰੋਜਨ ਘੱਟ (${n} ਕਿਲੋ/ਹੈਕਟੇਅਰ) ਹੈ: ਪਹਿਲੇ ਦੋ ਪਾਣੀਆਂ ਵਿੱਚ 2 ਥੈਲੇ ਯੂਰੀਆ ਪਾਓ। ਫਾਸਫੋਰਸ ਅਤੇ ਪੋਟਾਸ਼ ਸੰਤੁਲਿਤ ਹਨ। ਮਿੱਟੀ ਦਾ pH ${ph} ਸਹੀ ਹੈ।`;
    } else {
      summaryTextPa = `ਤੁਹਾਡੀ ਮਿੱਟੀ ਦੀ ਸਿਹਤ ਬਹੁਤ ਵਧੀਆ (${score}/100) ਹੈ। ${crop} ਲਈ ਸਾਰੇ ਪੋਸ਼ਕ ਤੱਤ ਸੰਤੁਲਿਤ ਹਨ।`;
    }

    // Marathi
    if (n < 280) {
      summaryTextMr = `तुमच्या मातीचे आरोग्य स्कोअर ${score}/100 छान आहे. ${crop} पिकासाठी नायट्रोजन कमी (${n} किलो/हेक्टर) आहे: पहिल्या दोन पाण्याच्या पाळीत 2 बॅग युरिया द्या. फॉस्फरस आणि पोटॅश संतुलित आहेत. मातीचे pH ${ph} योग्य आहे.`;
    } else {
      summaryTextMr = `तुमच्या मातीचे आरोग्य खूप चांगले (${score}/100) आहे. ${crop} पिकासाठी सर्व घटक संतुलित आहेत.`;
    }

    return {
      en: summaryTextEn,
      hi: summaryTextHi,
      pa: summaryTextPa,
      mr: summaryTextMr
    };
  }

  static getSampleCardIds() {
    return Object.keys(SAMPLE_SOIL_CARDS);
  }
}
