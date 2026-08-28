/**
 * AgriSmart - Smart Irrigation Rules Engine & Provider Adapter (Phase 4)
 * Evaluates: Crop + Growth Stage (Kc) + Soil Moisture Telemetry + Weather/Rain Forecast
 */

export const CROP_IRRIGATION_DATABASE = {
  wheat: {
    id: 'wheat',
    name: 'Wheat (गेहूं / ਕਣਕ)',
    icon: '🌾',
    rootDepthCm: 60,
    fieldCapacity: 65,
    wiltingPoint: 22,
    defaultMethod: 'Border Strip / Drip',
    stages: [
      {
        id: 'cri',
        name: 'Crown Root Initiation (CRI / पहली सिंचाई)',
        das: '20-25 DAS',
        kc: 0.70,
        criticalThreshold: 48,
        isCritical: true,
        urgency: 'HIGH',
        rationale: 'Crown Root Initiation is the single most critical moisture stage. Water stress at CRI restricts tillering and reduces grain yield by up to 35%.'
      },
      {
        id: 'tillering',
        name: 'Tillering (कल्ले फूटना / ਫੁੱਟ ਪੈਣਾ)',
        das: '40-45 DAS',
        kc: 0.90,
        criticalThreshold: 42,
        isCritical: false,
        urgency: 'MEDIUM',
        rationale: 'Adequate moisture supports vigorous secondary tiller development and strong root anchorage.'
      },
      {
        id: 'jointing',
        name: 'Jointing & Booting (गांठे बनना / ਗੰਢਾਂ ਬਣਨਾ)',
        das: '65-70 DAS',
        kc: 1.15,
        criticalThreshold: 44,
        isCritical: false,
        urgency: 'MEDIUM',
        rationale: 'Rapid stem elongation and flag leaf formation; requires uniform subsoil moisture.'
      },
      {
        id: 'flowering',
        name: 'Flowering & Heading (फूल व बाली निकलना / ਫੁੱਲ ਨਿਕਲਣਾ)',
        das: '85-90 DAS',
        kc: 1.20,
        criticalThreshold: 46,
        isCritical: true,
        urgency: 'HIGH',
        rationale: 'Critical for successful pollination and floret fertility. Moisture deficit causes floret abortion and unfilled spikes.'
      },
      {
        id: 'milking',
        name: 'Milking & Grain Filling (दाना भरना / ਦੁੱਧ ਭਰਨਾ)',
        das: '105-115 DAS',
        kc: 0.80,
        criticalThreshold: 40,
        isCritical: false,
        urgency: 'LOW',
        rationale: 'Supports starch translocation into grains; avoid lodging by avoiding irrigation during high wind days.'
      }
    ]
  },
  rice: {
    id: 'rice',
    name: 'Rice / Paddy (धान / ਝੋਨਾ)',
    icon: '🌱',
    rootDepthCm: 45,
    fieldCapacity: 75,
    wiltingPoint: 30,
    defaultMethod: 'Alternate Wetting & Drying (AWD) / Flood',
    stages: [
      {
        id: 'transplant',
        name: 'Transplanting & Nursery (रोपाई / ਪਨੀਰੀ ਲਾਉਣਾ)',
        das: '0-15 DAT',
        kc: 1.10,
        criticalThreshold: 65,
        isCritical: true,
        urgency: 'HIGH',
        rationale: 'Requires continuous shallow standing water (2-3 cm) for seedling root establishment and weed suppression.'
      },
      {
        id: 'tillering_rice',
        name: 'Active Tillering (कल्ले फूटना / ਫੋੜ ਬਣਨਾ)',
        das: '25-40 DAT',
        kc: 1.20,
        criticalThreshold: 55,
        isCritical: false,
        urgency: 'MEDIUM',
        rationale: 'AWD (Alternate Wetting and Drying) can save 25% water without reducing tiller count.'
      },
      {
        id: 'panicle',
        name: 'Panicle Initiation (बाली बनना / ਸਿੱਟਾ ਬਣਨਾ)',
        das: '55-70 DAT',
        kc: 1.35,
        criticalThreshold: 62,
        isCritical: true,
        urgency: 'HIGH',
        rationale: 'Most moisture sensitive phase. Keep 5 cm standing water to ensure high grain count per panicle.'
      },
      {
        id: 'flowering_rice',
        name: 'Flowering & Anthesis (फूल आना)',
        das: '75-85 DAT',
        kc: 1.30,
        criticalThreshold: 60,
        isCritical: true,
        urgency: 'HIGH',
        rationale: 'Moisture stress during flowering results in sterile white heads (hollow chaff).'
      },
      {
        id: 'ripening',
        name: 'Grain Ripening (दाना पकना)',
        das: '95-115 DAT',
        kc: 0.85,
        criticalThreshold: 45,
        isCritical: false,
        urgency: 'LOW',
        rationale: 'Drain standing water 10-14 days before harvest for uniform grain hardening.'
      }
    ]
  },
  cotton: {
    id: 'cotton',
    name: 'Cotton (कपास / ਨਰਮਾ)',
    icon: '☁️',
    rootDepthCm: 90,
    fieldCapacity: 60,
    wiltingPoint: 18,
    defaultMethod: 'Drip Irrigation / Alternate Furrow',
    stages: [
      {
        id: 'seedling',
        name: 'Seedling & Early Vegetative (अंकुरण व शुरुआती बढ़वार)',
        das: '1-30 DAS',
        kc: 0.45,
        criticalThreshold: 35,
        isCritical: false,
        urgency: 'LOW',
        rationale: 'Encourage deep taproot growth by avoiding excessive early watering.'
      },
      {
        id: 'squaring',
        name: 'Squaring / Bud Formation (डोडी बनना / ਗੁੱਲਰ ਬਣਨਾ)',
        das: '45-60 DAS',
        kc: 0.85,
        criticalThreshold: 40,
        isCritical: false,
        urgency: 'MEDIUM',
        rationale: 'Moderate moisture needed to avoid vegetative rank growth while supporting floral buds.'
      },
      {
        id: 'boll_dev',
        name: 'Boll Formation & Sizing (टिंडे का विकास / ਟੀਂਡੇ ਬਣਨਾ)',
        das: '70-110 DAS',
        kc: 1.25,
        criticalThreshold: 46,
        isCritical: true,
        urgency: 'HIGH',
        rationale: 'Peak water demand period (6-7 mm/day). Water deficit causes massive boll shed and lint shortening.'
      },
      {
        id: 'boll_burst',
        name: 'Boll Opening & Maturation (टिंडे खिलना)',
        das: '120-150 DAS',
        kc: 0.65,
        criticalThreshold: 34,
        isCritical: false,
        urgency: 'LOW',
        rationale: 'Taper off irrigation to promote clean boll opening and prevent stained lint.'
      }
    ]
  },
  sugarcane: {
    id: 'sugarcane',
    name: 'Sugarcane (गन्ना / ਕਮਾਦ)',
    icon: '🎋',
    rootDepthCm: 100,
    fieldCapacity: 68,
    wiltingPoint: 22,
    defaultMethod: 'Subsurface Drip Irrigation',
    stages: [
      {
        id: 'germination_cane',
        name: 'Germination & Tillering (अंकुरण व कल्ले)',
        das: '0-60 DAS',
        kc: 0.55,
        criticalThreshold: 42,
        isCritical: false,
        urgency: 'MEDIUM',
        rationale: 'Maintain light, frequent soil moisture for high bud sprouting percentage.'
      },
      {
        id: 'formative',
        name: 'Formative Phase (पौधा निर्माण)',
        das: '60-120 DAS',
        kc: 0.90,
        criticalThreshold: 46,
        isCritical: true,
        urgency: 'HIGH',
        rationale: 'Determines the total number of millable canes per clump.'
      },
      {
        id: 'grand_growth',
        name: 'Grand Growth Phase (तीव्र बढ़वार / ਮੁੱਖ ਵਾਧਾ)',
        das: '120-250 DAS',
        kc: 1.30,
        criticalThreshold: 52,
        isCritical: true,
        urgency: 'HIGH',
        rationale: 'Peak cane elongation and internode expansion; requires 7-8 mm water per day.'
      },
      {
        id: 'maturity_cane',
        name: 'Maturity & Ripening (पकाव व सुक्रोज संचय)',
        das: '250-330 DAS',
        kc: 0.70,
        criticalThreshold: 38,
        isCritical: false,
        urgency: 'LOW',
        rationale: 'Restricted moisture stimulates sucrose accumulation and cane ripening.'
      }
    ]
  },
  mustard: {
    id: 'mustard',
    name: 'Mustard / Rapeseed (सरसों / ਸਰ੍ਹੋਂ)',
    icon: '🌼',
    rootDepthCm: 70,
    fieldCapacity: 58,
    wiltingPoint: 16,
    defaultMethod: 'Sprinkler / Micro-Jet',
    stages: [
      {
        id: 'rosette',
        name: 'Early Vegetative & Rosette (शुरुआती बढ़वार)',
        das: '20-30 DAS',
        kc: 0.50,
        criticalThreshold: 36,
        isCritical: false,
        urgency: 'LOW',
        rationale: 'First light irrigation applied at 25-30 DAS for lateral branch spread.'
      },
      {
        id: 'flowering_mustard',
        name: 'Flowering & Branching (फूल खिलना)',
        das: '45-55 DAS',
        kc: 1.05,
        criticalThreshold: 42,
        isCritical: true,
        urgency: 'HIGH',
        rationale: 'Crucial for siliquae (pod) initiation; water stress leads to flower shedding.'
      },
      {
        id: 'pod_formation',
        name: 'Pod & Seed Development (फलियां व दाना भरना)',
        das: '70-80 DAS',
        kc: 0.85,
        criticalThreshold: 38,
        isCritical: true,
        urgency: 'HIGH',
        rationale: 'Ensures plump seed development and higher oil content percentage.'
      }
    ]
  },
  tomato: {
    id: 'tomato',
    name: 'Tomato (टमाटर / ਟਮਾਟਰ)',
    icon: '🍅',
    rootDepthCm: 50,
    fieldCapacity: 62,
    wiltingPoint: 20,
    defaultMethod: 'Precision Drip with Mulching',
    stages: [
      {
        id: 'veg_tomato',
        name: 'Vegetative Growth (वानस्पतिक बढ़वार)',
        das: '1-25 DAT',
        kc: 0.60,
        criticalThreshold: 40,
        isCritical: false,
        urgency: 'MEDIUM',
        rationale: 'Establishes strong bush canopy and early root zone.'
      },
      {
        id: 'flowering_tomato',
        name: 'Flowering & Fruit Set (फूल व फल लगना)',
        das: '30-50 DAT',
        kc: 1.15,
        criticalThreshold: 48,
        isCritical: true,
        urgency: 'HIGH',
        rationale: 'Moisture fluctuation triggers blossom drop and Blossom End Rot (calcium deficiency).'
      },
      {
        id: 'fruit_dev',
        name: 'Fruit Enlargement (फलों का विकास व आकार)',
        das: '55-85 DAT',
        kc: 1.25,
        criticalThreshold: 50,
        isCritical: true,
        urgency: 'HIGH',
        rationale: 'Consistent moisture prevents fruit cracking and maintains skin luster.'
      },
      {
        id: 'harvest_tomato',
        name: 'Ripening & Multiple Pickings (तुड़ाई चरण)',
        das: '90-130 DAT',
        kc: 0.80,
        criticalThreshold: 42,
        isCritical: false,
        urgency: 'MEDIUM',
        rationale: 'Light daily drip pulses maintain fruit firmness without waterlogging roots.'
      }
    ]
  }
};

export class IrrigationAdapter {
  static calculatePrescription(params = {}) {
    return this.calculateIrrigationRecommendation({
      crop: params.crop || params.cropKey || 'wheat',
      growthStageId: params.growthStageId || params.stageId || null,
      soilMoisture: params.soilMoisture !== undefined ? params.soilMoisture : (params.soilMoisturePercent || 42),
      rainForecastMm: params.rainForecastMm || 0,
      method: params.method
    });
  }

  static getCropStageInfo(cropId = 'wheat') {
    return CROP_IRRIGATION_DATABASE[cropId.toLowerCase()] || CROP_IRRIGATION_DATABASE.wheat;
  }

  /**
   * Main Rules Engine: Evaluates (Crop + Growth Stage + Soil Moisture + Rain Forecast)
   */
  static calculateIrrigationRecommendation({
    crop = 'wheat',
    growthStageId = null,
    soilMoisture = 42,
    rainForecastMm = 0,
    method = 'Drip Irrigation (ड्रिप)'
  }) {
    const cropData = CROP_IRRIGATION_DATABASE[crop.toLowerCase()] || CROP_IRRIGATION_DATABASE.wheat;
    const stage = cropData.stages.find(s => s.id === growthStageId) || cropData.stages[0];

    // Evapotranspiration calculation
    const baseETo = 4.4; // mm/day baseline reference ET
    const dailyWaterNeedMm = +(baseETo * stage.kc).toFixed(1);
    const dailyWaterLitersPerAcre = Math.round(dailyWaterNeedMm * 4046.86); // 1 mm on 1 acre = 4046.86 L

    const isBelowCritical = soilMoisture < stage.criticalThreshold;
    const moistureDeficit = Math.max(0, stage.criticalThreshold - soilMoisture);

    // Rule 1: Rain Delay Override
    if (rainForecastMm >= 8) {
      return {
        status: 'RAIN_DELAY',
        statusLabel: 'Auto-Pause (Rain Delay / बारिश अलर्ट)',
        statusClass: 'status-rain-delay',
        action: 'PAUSE',
        urgency: 'LOW',
        crop: cropData.name,
        cropId: cropData.id,
        stage: stage.name,
        stageId: stage.id,
        stageDas: stage.das,
        stageRationale: stage.rationale,
        soilMoisture: `${soilMoisture}%`,
        criticalThreshold: `${stage.criticalThreshold}%`,
        waterNeedMm: `${dailyWaterNeedMm} mm/day`,
        waterVolumeLiters: 0,
        runDurationMins: 0,
        recommendedTime: 'Standby until post-rain soil assessment',
        method: method || cropData.defaultMethod,
        rainForecast: `${rainForecastMm} mm predicted in next 48 hours`,
        plainLanguage: {
          en: `Heavy rainfall of ${rainForecastMm}mm is forecast in your area. Irrigation is automatically paused to conserve water and prevent root waterlogging. Re-check soil moisture 24 hours after rainfall stops.`,
          hi: `आपके क्षेत्र में ${rainForecastMm} मिमी बारिश का पूर्वानुमान है। सिंचाई स्वतः रोक दी गई है ताकि पानी की बचत हो और जड़ों में जलभराव न हो। बारिश रुकने के 24 घंटे बाद पुनः जांच करें।`,
          pa: `ਤੁਹਾਡੇ ਖੇਤਰ ਵਿੱਚ ${rainForecastMm} ਮਿਲੀਮੀਟਰ ਮੀਂਹ ਦੀ ਭਵਿੱਖਬਾਣੀ ਹੈ। ਪਾਣੀ ਦੀ ਬਚਤ ਅਤੇ ਜੜ੍ਹਾਂ ਦੇ ਗਲਣ ਤੋਂ ਬਚਾਅ ਲਈ ਸਿੰਚਾਈ ਰੋਕ ਦਿੱਤੀ ਗਈ ਹੈ। ਮੀਂਹ ਰੁਕਣ ਤੋਂ ਬਾਅਦ ਦੁਬਾਰਾ ਜਾਂਚ ਕਰੋ।`,
          mr: `तुमच्या भागात ${rainForecastMm} मिमी पावसाचा अंदाज आहे. पाण्याची बचत आणि मुळे सडणे टाळण्यासाठी सिंचन थांबवले आहे. पाऊस थांबल्यानंतर 24 तासांनी पुन्हा तपासा.`
        },
        pumpController: {
          state: 'RAIN_LOCKED',
          powerSource: 'Solar / Grid (Locked)',
          pressure: '0.0 bar'
        }
      };
    }

    // Rule 2: Critical Stage & Severe Moisture Deficit
    if (isBelowCritical) {
      const calculatedDuration = Math.min(120, Math.max(30, Math.round(35 + moistureDeficit * 3.5)));
      const litersToApply = Math.round(dailyWaterLitersPerAcre * (1 + moistureDeficit * 0.05));

      return {
        status: 'RUN_IMMEDIATE',
        statusLabel: stage.isCritical ? '🚨 Urgent Irrigation Required (अति आवश्यक)' : '⚠️ Scheduled Irrigation Needed (सिंचाई आवश्यक)',
        statusClass: 'status-urgent',
        action: 'RUN_NOW',
        urgency: stage.urgency,
        crop: cropData.name,
        cropId: cropData.id,
        stage: stage.name,
        stageId: stage.id,
        stageDas: stage.das,
        stageRationale: stage.rationale,
        soilMoisture: `${soilMoisture}% (Deficit: -${moistureDeficit}%)`,
        criticalThreshold: `${stage.criticalThreshold}%`,
        waterNeedMm: `${dailyWaterNeedMm} mm/day`,
        waterVolumeLiters: litersToApply,
        runDurationMins: calculatedDuration,
        recommendedTime: 'Today: 05:30 AM – 08:30 AM (or Evening 05:00 PM)',
        method: method || cropData.defaultMethod,
        rainForecast: '0 mm (Clear dry conditions)',
        plainLanguage: {
          en: `Soil moisture (${soilMoisture}%) is below the critical threshold (${stage.criticalThreshold}%) for ${cropData.name.split('(')[0].trim()} at ${stage.name.split('(')[0].trim()}. Run your ${method.split('(')[0].trim()} for ${calculatedDuration} minutes (${litersToApply.toLocaleString()} L/acre) during cool morning hours. ${stage.rationale}`,
          hi: `${cropData.name.split('/')[0]} की ${stage.name.split('/')[0]} अवस्था में मिट्टी की नमी (${soilMoisture}%) न्यूनतम सीमा (${stage.criticalThreshold}%) से कम है। कृपया सुबह 05:30 से 08:30 के बीच ${calculatedDuration} मिनट (${litersToApply.toLocaleString()} लीटर/एकड़) सिंचाई करें। ${stage.rationale}`,
          pa: `${cropData.name.split('/')[1] || cropData.name} ਦੀ ${stage.name.split('/')[1] || stage.name} ਸਟੇਜ ਤੇ ਮਿੱਟੀ ਦੀ ਨਮੀ (${soilMoisture}%) ਘੱਟ ਹੈ। ਸਵੇਰ ਵੇਲੇ ${calculatedDuration} ਮਿੰਟ (${litersToApply.toLocaleString()} ਲੀਟਰ/ਏਕੜ) ਸਿੰਚਾਈ ਚਲਾਓ। ${stage.rationale}`,
          mr: `${cropData.name.split('/')[0]} च्या ${stage.name.split('/')[0]} अवस्थेत मातीतील ओलावा (${soilMoisture}%) कमी आहे. कृपया सकाळी ${calculatedDuration} मिनिटे (${litersToApply.toLocaleString()} लिटर/एकर) पाणी द्या. ${stage.rationale}`
        },
        pumpController: {
          state: 'READY_TO_PUMP',
          powerSource: 'Solar Photovoltaic Grid',
          pressure: '2.5 bar (Optimal)'
        }
      };
    }

    // Rule 3: Moisture is Adequate / Optimal Standby
    return {
      status: 'OPTIMAL_STANDBY',
      statusLabel: '✅ Soil Moisture Optimal (नमी पर्याप्त है)',
      statusClass: 'status-optimal',
      action: 'STANDBY',
      urgency: 'LOW',
      crop: cropData.name,
      cropId: cropData.id,
      stage: stage.name,
      stageId: stage.id,
      stageDas: stage.das,
      stageRationale: stage.rationale,
      soilMoisture: `${soilMoisture}% (Optimal range)`,
      criticalThreshold: `${stage.criticalThreshold}%`,
      waterNeedMm: `${dailyWaterNeedMm} mm/day`,
      waterVolumeLiters: 0,
      runDurationMins: 0,
      recommendedTime: 'Next scheduled check in 48 hours',
      method: method || cropData.defaultMethod,
      rainForecast: '0 mm (Clear)',
      plainLanguage: {
        en: `Soil moisture (${soilMoisture}%) is in the optimal comfort range for ${cropData.name.split('(')[0].trim()} at ${stage.name.split('(')[0].trim()}. No irrigation required today. Next scheduled irrigation cycle in 48 hours.`,
        hi: `${cropData.name.split('/')[0]} की ${stage.name.split('/')[0]} अवस्था में मिट्टी की नमी (${soilMoisture}%) बिल्कुल पर्याप्त है। आज सिंचाई की आवश्यकता नहीं है। अगला चक्र 48 घंटे बाद अपेक्षित है।`,
        pa: `${cropData.name.split('/')[1] || cropData.name} ਲਈ ਮਿੱਟੀ ਦੀ ਨਮੀ (${soilMoisture}%) ਬਿਲਕੁਲ ਸਹੀ ਹੈ। ਅੱਜ ਪਾਣੀ ਲਾਉਣ ਦੀ ਲੋੜ ਨਹੀਂ। ਅਗਲਾ ਗੇੜ 48 ਘੰਟਿਆਂ ਬਾਅਦ ਹੋਵੇਗਾ।`,
        mr: `${cropData.name.split('/')[0]} साठी मातीतील ओलावा (${soilMoisture}%) पुरेसा आहे. आज पाणी देण्याची गरज नाही. पुढील चक्र 48 तासांनंतर असेल.`
      },
      pumpController: {
        state: 'STANDBY',
        powerSource: 'Solar Powered Grid',
        pressure: '2.4 bar'
      }
    };
  }

  /**
   * Get 7-Day Dynamic Weekly Schedule for Selected Crop & Stage
   */
  static getWeeklySchedule(crop = 'wheat', stageId = 'cri') {
    const cropData = CROP_IRRIGATION_DATABASE[crop.toLowerCase()] || CROP_IRRIGATION_DATABASE.wheat;
    const stage = cropData.stages.find(s => s.id === stageId) || cropData.stages[0];

    return [
      { day: 'Thursday (28 Aug)', action: `${stage.isCritical ? 'High Priority Drip Run (45 min)' : 'Normal Drip Run (35 min)'}`, status: 'Pending', waterMm: '4.2 mm', time: '06:00 AM' },
      { day: 'Friday (29 Aug)', action: 'Soil Probe Check & AWD Rest Cycle', status: 'Standby', waterMm: '0.0 mm', time: 'Rest Day' },
      { day: 'Saturday (30 Aug)', action: 'Scheduled Drip Run (40 min)', status: 'Scheduled', waterMm: '3.8 mm', time: '06:00 AM' },
      { day: 'Sunday (31 Aug)', action: 'Fertigation + Light Run (30 min)', status: 'Scheduled', waterMm: '2.8 mm', time: '05:30 AM' },
      { day: 'Monday (01 Sep)', action: 'Subsoil Moisture Telemetry Audit', status: 'Standby', waterMm: '0.0 mm', time: 'Rest Day' },
      { day: 'Tuesday (02 Sep)', action: 'Root Zone Moisture Replenishment (45 min)', status: 'Scheduled', waterMm: '4.4 mm', time: '06:00 AM' },
      { day: 'Wednesday (03 Sep)', action: 'Weekly Water Balance Summary', status: 'Standby', waterMm: '0.0 mm', time: 'Review' }
    ];
  }
}
