# 🌾 AgriSmart — Smart Farming & Precision Agriculture Platform
## Phase 1: Foundation & Scaffold Setup Guide

Welcome to the **AgriSmart (कृषि-स्मार्ट)** platform scaffold. This web application provides precision agriculture telemetry, drone pesticide spraying services, AI plant disease diagnostics, and localized agro-meteorological advisories.

---

## 🚀 Quick Start (Running Locally)

AgriSmart is built with modern ES Modules and standard Web Standards (HTML5, Vanilla CSS, Vanilla JavaScript). It runs instantly with **zero installation dependencies**.

### Option A: Using Node / npx (Recommended)
```bash
# Run lightweight static web server on port 3000
npm run dev
# Or directly via npx:
npx serve . -p 3000
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Option B: Using Python
```bash
# Python 3
python -m http.server 3000
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Option C: Direct Browser / VS Code Live Server
Right-click `index.html` and select **Open with Live Server** or open `index.html` via any HTTP server.

---

## 🏗️ Project Architecture & Directory Structure

```
├── index.html                     # App container, hero farm overview, 5 cards, modals & nav
├── SETUP.md                       # Phase 1 documentation and API adapter specifications
├── package.json                   # Project metadata and run scripts
├── css/
│   ├── design-system.css          # Design tokens, color palette (Emerald/Harvest), typography
│   ├── components.css             # 5 action cards, OTP digit inputs, chips, toasts, dialogs
│   └── app.css                    # Screen views, weather radar, soil gauges, disease scanner
├── js/
│   ├── app.js                     # Main application coordinator and DOM event binder
│   ├── state/
│   │   └── store.js               # Reactive state (Auth, Farmer Profile, Language, Active View)
│   ├── i18n/
│   │   ├── translations.js        # Dictionaries for English, Hindi, Punjabi, Marathi
│   │   └── i18n.js                # Dynamic localized DOM updater and translation helper
│   ├── auth/
│   │   └── authService.js         # Mock OTP login, SMS simulation bubble, session storage
│   ├── profile/
│   │   └── profileService.js      # Farmer profile manager with multi-select crop tags
│   ├── adapters/                  # Provider Adapters with structured mock data & async APIs
│   │   ├── weatherAdapter.js      # Hyperlocal weather, rain radar & safe spray windows
│   │   ├── soilCheckAdapter.js    # NPK levels, pH score, organic carbon, fertilizer plan
│   │   ├── irrigationAdapter.js   # Soil moisture depth sensors, ETc water need, pump schedule
│   │   ├── diseaseDetectionAdapter.js # AI plant pathology diagnostic engine & leaf samples
│   │   └── pesticideBookingAdapter.js # Kisan drone fleet dispatch & price calculator
│   └── components/
│       ├── toast.js               # Animated notification toasts
│       └── modal.js               # Accessible modal overlay and bottom sheet manager
```

---

## 🌟 Implemented Features in Phase 1

### 1. Home Screen with 5 Tappable Action Cards
- 🚁 **Book Pesticide Spray**: Real-time Kisan Drone fleet availability, acreage calculator, and pilot booking.
- ☀️ **Weather & Spray Advisory**: Hyperlocal temperature, humidity, wind velocity, and safe foliar spray condition index.
- 🧪 **Soil Check & NPK**: Soil health score (84/100), Nitrogen/Phosphorus/Potassium target meters, soil pH (6.8), and fertilizer prescription.
- 💧 **Irrigation Advice**: 3-tier root-zone depth moisture probes (15cm, 30cm, 60cm), crop water requirement, and automated pump schedule.
- 🔍 **Detect Crop Disease**: AI computer vision leaf pathology scanner with sample diseased leaves (Wheat Yellow Rust, Rice Bacterial Blight, Cotton Leaf Curl, Tomato Early Blight) and 1-click treatment booking.

### 2. Mock OTP Login Flow
- Clean mobile-first phone number input.
- Simulated SMS delivery preview banner with auto-fill option.
- 6-box auto-advancing OTP digit entry with fallback master demo code (`482910`).
- Session persistence in `localStorage` and header profile synchronization.

### 3. Farmer Profile Management
- Farmer personal details: Name, Mobile number, Village / District / State.
- Land area (Acres) and Soil Type selector.
- Interactive multi-select crop portfolio chips (Wheat, Rice, Cotton, Mustard, Sugarcane, Tomato, Maize, Potato, Soybean).
- Live reactive sync with home screen greetings and crop sensor summaries.

### 4. Multilingual Translation (i18n)
- 4 Full Languages:
  1. **English** (en)
  2. **हिंदी / Hindi** (hi)
  3. **ਪੰਜਾਬੀ / Punjabi** (pa)
  4. **मराठी / Marathi** (mr)
- Top-bar language switcher with instant DOM translation across all text, forms, badges, and advisories without page refresh.

### 5. Provider Adapters Architecture
All adapters in `js/adapters/` expose standardized async contracts that can be swapped for production REST / WebSocket / IoT / AI APIs in future phases:

| Adapter | Method | Output Contract |
|---|---|---|
| `WeatherAdapter` | `getCurrentWeather()`, `get7DayForecast()`, `getSeasonalMonsoonOutlook()` | Hyperlocal temp, rain radar, 7-day outlook, 3-month El Niño forecast, spray suitability index |
| `SoilCheckAdapter` | `getSoilReportByCardId(shcId)`, `interpretManualNPK(n, p, k, ph)` | Soil Health Card lookup, NPK/pH dials, organic carbon %, synthesized agronomic advice |
| `IrrigationAdapter` | `calculatePrescription(params)`, `getCropStageInfo()` | Kc coefficients, soil moisture deficit, automated pump cycle timer, heavy rain delay |
| `DiseaseDetectionAdapter` | `diagnosePhoto(file)`, `diagnoseSymptoms(text)` | AI computer vision diagnosis, confidence score, chemical vs bio-organic prescriptions, 1-tap drone booking |
| `PesticideBookingAdapter` | `getCatalog()`, `addToCart()`, `processPayment()`, `getOrderHistory()` | 18 CIB&RC agrochemicals, cart summary, Kisan drone add-on (+₹450/acre), mock COD/UPI payments & order history |

---

## 🛍️ Phase 6: Agrochemical Catalog, Cart & Checkout

### 1. Seed Agrochemical Catalog (18 CIB&RC Registered Formulations)
Categorized into:
- **Fungicides (7)**: Tilt (Propiconazole 25% EC), Amistar Top, Ridomil Gold, Bavistin 50% WP, Folicur (Tebuconazole), Contaf Plus (Hexaconazole), Blitox 50 Copper.
- **Insecticides (6)**: Coragen (Chlorantraniliprole 18.5% SC), Pegasus (Diafenthiuron), Proclaim (Emamectin Benzoate), Lano (Pyriproxyfen), Confidor (Imidacloprid), Fame (Flubendiamide).
- **Bio-Organics & Botanicals (3)**: EcoNeem Plus (10,000 ppm Azadirachtin), Tricho-Shield (Trichoderma viride), Pseudo-Max (Pseudomonas fluorescens).
- **Bactericides & Antibiotics (2)**: Streptocycline (Streptomycin 90:10), Sheathmar (Validamycin 3% L).

### 2. Cart & Pricing Engine
- Dynamic cart drawer with instant quantity adjustments (`+` / `−`) and remove actions.
- Optional **Kisan Drone Spraying Service** add-on (+ ₹450 / acre).
- Automated 5% Agricultural GST calculation and free delivery for orders > ₹999 or drone bookings.

### 3. Payment Methods & Simulation
- **Cash on Delivery (COD)**: Real-time order placement with cash payment upon delivery.
- **Instant UPI / QR Code**: Interactive modal simulating payment approval via Google Pay, PhonePe, Paytm, and BHIM UPI with instant transaction ID generation.

### 4. Order History
- Dedicated **Order History** screen (`#view-orders`) showing persistent past orders from `localStorage`.
- Status indicators (`CONFIRMED`, `DELIVERED`), item chips, payment details, drone pilot allocations, and 1-tap **Re-Order Again** functionality.

### 5. ⚖️ Regulatory Notice
> Under the **Insecticides Act (1968)** and Central Insecticides Board & Registration Committee (CIB&RC) regulations, commercial distribution of registered agrochemicals requires verified licensed-dealer integration and state retail licenses.

---

## 🎙️ Voice Ordering Capabilities
Farmers can speak natural voice queries across all 4 languages:
- *"Order 2 bottles of Tilt Propiconazole"*
- *"टिल्ट प्रोपिकोनाजोल की 2 बोतलें आर्डर करें"*
- *"ਟਿਲਟ ਪ੍ਰੋਪੀਕੋਨਾਜ਼ੋਲ ਦੀਆਂ 2 ਬੋਤਲਾਂ ਆਰਡਰ ਕਰੋ"*
- *"Show my past pesticide orders and spraying history"*

### 6. Phase 2: Multilingual Voice Pipeline (AgriVoice 🎙️)
- **Floating Action Mic Button (FAB)**: Accessible across every screen with glowing emerald-gold pulse animation.
- **Speech-to-Text (STT)**: Supports native Web Speech API (`SpeechRecognition`) plus interactive multilingual sample query chips in EN, HI, PA, and MR.
- **NLP Intent Classifier & Entity Extractor**: Maps voice transcripts directly to:
  1. `BOOK_PESTICIDE` (extracts acreage, method `drone` vs `tractor`, crop)
  2. `WEATHER_FORECAST` (hyperlocal weather & safe spray window)
  3. `SOIL_HEALTH` (NPK score & fertilizer advice)
  4. `IRRIGATION_ADVICE` (moisture gauge & pump schedule)
  5. `DETECT_DISEASE` (pathology diagnosis & treatment plan)
  6. `UNKNOWN / FALLBACK` (Graceful Fallback Menu with 5 direct 1-tap action buttons)
- **Text-to-Speech (TTS)**: Spoken voice playback via `window.speechSynthesis` with matching locale codes (`hi-IN`, `en-IN`, `pa-IN`, `mr-IN`) and animated soundwave visualizer.
- **Auto-Navigation**: Seamlessly navigates to the target module and applies contextual pre-fills (e.g. pre-filling 10 acres and Drone mode on booking form).

---

## 🚀 Enterprise Production Integration Guide & Credentials Checklist

To transition AgriSmart from standard demo adapters to enterprise production data sources, configure the following credentials in your production environment:

```env
# ==============================================================================
# AGRISMART ENTERPRISE PRODUCTION CONFIGURATION (.env)
# ==============================================================================

# ------------------------------------------------------------------------------
# 1. MULTILINGUAL VOICE PROVIDER (STT & TTS)
# ------------------------------------------------------------------------------
# Provider A: Google Cloud Speech-to-Text & Text-to-Speech
GOOGLE_CLOUD_PROJECT_ID="agrismart-prod-2026"
GOOGLE_APPLICATION_CREDENTIALS="/secrets/gcp-speech-key.json"
GOOGLE_SPEECH_API_KEY="AIzaSyA_AgriSmartVoiceKey_XXXXXXXXXXXXXXXX"

# Provider B: AI4Bharat / Bhashini (Government of India Open API)
BHASHINI_USER_ID="agrismart_org_usr_4821"
BHASHINI_API_KEY="bhashini_live_secret_key_YYYYYYYYYYYYYYYY"
BHASHINI_PIPELINE_ID="asr_tts_punjabi_hindi_marathi_v2"

# ------------------------------------------------------------------------------
# 2. HYPERLOCAL WEATHER & MONSOON OUTLOOK
# ------------------------------------------------------------------------------
# Provider A: OpenWeatherMap One Call 3.0 (Hourly rain radar & wind vectors)
OPENWEATHER_API_KEY="owm_live_key_984120387410928374019"
OPENWEATHER_API_ENDPOINT="https://api.openweathermap.org/data/3.0/onecall"

# Provider B: India Meteorological Department (IMD) Agromet Advisory Portal
IMD_AGROMET_CLIENT_ID="IMD-PUNJAB-AGRI-4821"
IMD_AGROMET_SECRET="imd_agromet_live_secret_key"
IMD_AGROMET_BASE_URL="https://agromet.imd.gov.in/api/v1/advisory"

# ------------------------------------------------------------------------------
# 3. SOIL HEALTH DATA SOURCES
# ------------------------------------------------------------------------------
# Provider A: Government of India Soil Health Card (SHC) Portal
GOV_SHC_PORTAL_CLIENT_ID="SHC-GOV-IN-8942"
GOV_SHC_API_KEY="shc_portal_oauth2_token_key"
GOV_SHC_ENDPOINT="https://soilhealth.dac.gov.in/api/v2/card-report"

# Provider B: Field IoT LoRaWAN / MQTT NPK & Moisture Sensor Gateway
MQTT_BROKER_URL="mqtts://iot-gateway.agrismart.io:8883"
MQTT_CLIENT_ID="agrismart_edge_hub_01"
MQTT_AUTH_TOKEN="lora_secure_token_abc123"

# ------------------------------------------------------------------------------
# 4. AI CROP DISEASE PATHOLOGY & COMPUTER VISION
# ------------------------------------------------------------------------------
# Option A: Google Gemini 1.5 Flash Multimodal Vision API (Cloud Diagnostics)
GEMINI_API_KEY="AIzaSyB_GeminiAgriVision_ZZZZZZZZZZZZZZZZ"
GEMINI_MODEL_VERSION="gemini-1.5-flash-latest"

# Option B: Edge TensorFlow Lite / ONNX Web Runtime (Offline Field Inference)
TFLITE_MODEL_PATH="/assets/models/crop_pathology_v2.tflite"
TFLITE_LABELS_PATH="/assets/models/labels_6crops.json"

# ------------------------------------------------------------------------------
# 5. PAYMENTS & LICENSED INPUT DEALER NETWORK
# ------------------------------------------------------------------------------
# Payment Gateway: Razorpay Standard & UPI Intent API
RAZORPAY_KEY_ID="rzp_live_AgriSmartMerchant_12345"
RAZORPAY_KEY_SECRET="rzp_live_secret_key_67890"
RAZORPAY_WEBHOOK_SECRET="whsec_agrismart_order_paid"

# NPCI BharatQR / UPI Merchant ID
UPI_VPA_MERCHANT_ID="agrismart.kisan@icici"

# State Agrochemical Licensed Dealer ERP Webhook (Fulfillment & Regulatory compliance)
AGRO_DEALER_PARTNER_API="https://api.punjab-agri-dealers.gov.in/v1/orders"
AGRO_DEALER_PARTNER_KEY="dealer_cibrc_verified_key_4821"
```

---

## 🛠️ Step-by-Step Production Adapter Transitions

### A. Voice Pipeline (`js/voice/voicePipeline.js`)
```javascript
// Example Bhashini Integration:
async function transcribeSpeechWithBhashini(audioBlob, language) {
  const res = await fetch('https://dhruva-api.bhashini.gov.in/services/inference/asr', {
    method: 'POST',
    headers: {
      'Authorization': process.env.BHASHINI_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      pipelineTasks: [{ taskType: 'asr', config: { language: { sourceLanguage: language } } }],
      inputData: { audio: [{ audioContent: audioBlob }] }
    })
  });
  return res.json();
}
```

### B. Weather Adapter (`js/adapters/weatherAdapter.js`)
```javascript
// Live OpenWeatherMap integration:
async function fetchLiveWeather(lat = 30.9010, lon = 75.8573) {
  const url = `${process.env.OPENWEATHER_API_ENDPOINT}?lat=${lat}&lon=${lon}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`;
  const res = await fetch(url);
  const data = await res.json();
  return {
    temp: Math.round(data.current.temp),
    humidity: data.current.humidity,
    windSpeed: Math.round(data.current.wind_speed * 3.6),
    condition: data.current.weather[0].main
  };
}
```

### C. Disease Detection Adapter (`js/adapters/diseaseDetectionAdapter.js`)
```javascript
// Google Gemini 1.5 Flash Vision leaf diagnosis:
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function analyzeLeafPhotoWithGemini(imageBase64) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const result = await model.generateContent([
    "Diagnose the crop disease, pathogen type, severity rating, and prescribe chemical vs bio-organic treatments for an Indian farmer:",
    { inlineData: { data: imageBase64, mimeType: "image/jpeg" } }
  ]);
  return JSON.parse(result.response.text());
}
```

---

## 🌾 Final Architecture Overview

```
┌────────────────────────────────────────────────────────────────────────┐
│                        🌾 AG دولا SMART PLATFORM                        │
├────────────────────────────────────────────────────────────────────────┤
│  1. Multilingual Voice Assistant (Web Speech + AI4Bharat Bhashini)     │
│  2. Hyperlocal Weather & 3-Month Monsoon Forecast (OpenWeather / IMD)  │
│  3. Soil Health Card & NPK Dial Synthesizer (Govt SHC / IoT Sensors)   │
│  4. Scientific Irrigation Rules Engine & Smart Pump Telemetry          │
│  5. AI Crop Disease Pathology Computer Vision (Gemini 1.5 Flash)       │
│  6. 18-Product Agrochemical Catalog & Kisan Drone Spraying Fleet       │
│  7. Multi-Channel Payments (COD + UPI QR) & Persistent Order History   │
│  8. Dynamic Offline Fallback Banner, Shimmer Skeletons & Farm Tour     │
└────────────────────────────────────────────────────────────────────────┘
```
