/**
 * AgriSmart - Main Application Coordinator & UI Event Binder
 */

import { store } from './state/store.js';
import { i18n } from './i18n/i18n.js';
import { authService } from './auth/authService.js';
import { profileService, AVAILABLE_CROPS, SOIL_TYPES } from './profile/profileService.js';
import { WeatherAdapter } from './adapters/weatherAdapter.js';
import { SoilCheckAdapter } from './adapters/soilCheckAdapter.js';
import { IrrigationAdapter } from './adapters/irrigationAdapter.js';
import { DiseaseDetectionAdapter } from './adapters/diseaseDetectionAdapter.js';
import { PesticideBookingAdapter } from './adapters/pesticideBookingAdapter.js';
import { Toast } from './components/toast.js';
import { ModalManager } from './components/modal.js';
import { voicePipeline } from './voice/voicePipeline.js';
import { onboardingTour } from './components/onboardingTour.js';

class AgriSmartApp {
  constructor() {
    this.init();
  }

  async init() {
    // 1. Initialize Modals & Toasts
    ModalManager.init();
    Toast.init();

    // 2. Initial i18n render
    i18n.updateDOM();

    // 3. Render Profile & Crop Chips
    this.renderFarmerProfile();
    this.renderCropPills();

    // 4. Bind Global Events & Network Offline Watcher
    this.bindEvents();
    this.initNetworkStatusListeners();

    // 5. Subscribe to State Changes
    store.subscribe((state) => {
      this.handleStateChange(state);
    });

    // 6. Preload initial adapter data
    await this.loadInitialData();

    // 7. Initialize Voice-Guided Onboarding Tour (Phase 7)
    onboardingTour.init();

    console.log('🌾 AgriSmart Platform initialized successfully');
  }

  initNetworkStatusListeners() {
    const offlineBar = document.getElementById('offlineStatusBar');

    const updateOnlineState = () => {
      const isOnline = navigator.onLine;
      if (!isOnline) {
        if (offlineBar) offlineBar.style.display = 'block';
        Toast.warning(i18n.t('offlineBannerDesc') || 'Offline Mode: Displaying cached farm telemetry.');
      } else {
        if (offlineBar) offlineBar.style.display = 'none';
      }
    };

    window.addEventListener('online', () => {
      if (offlineBar) offlineBar.style.display = 'none';
      Toast.success(i18n.t('onlineRestoredTitle') || '⚡ Connection Restored: Farm telemetry synced.');
    });

    window.addEventListener('offline', () => {
      updateOnlineState();
    });

    updateOnlineState();
  }

  bindEvents() {
    // Navigation items
    document.querySelectorAll('[data-nav-view]').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const view = item.getAttribute('data-nav-view');
        this.switchView(view);
      });
    });

    // Back to home buttons
    document.querySelectorAll('[data-back-home]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.switchView('home');
      });
    });

    // Floating Action Mic Button (AgriVoice Assistant)
    const micFab = document.getElementById('floatingMicFab');
    if (micFab) {
      micFab.addEventListener('click', () => {
        voicePipeline.openVoiceModal();
      });
    }

    // Voice Modal Controls (Tap to Speak / Replay)
    const voiceMicToggleBtn = document.getElementById('voiceMicToggleBtn');
    if (voiceMicToggleBtn) {
      voiceMicToggleBtn.addEventListener('click', () => {
        voicePipeline.startListening();
      });
    }

    const voiceReplayBtn = document.getElementById('voiceReplayBtn');
    if (voiceReplayBtn) {
      voiceReplayBtn.addEventListener('click', () => {
        const responseEl = document.getElementById('voiceResponseText');
        const text = responseEl?.textContent?.replace('🌾 ', '') || '';
        if (text) {
          voicePipeline.speakResponse(text, store.getState().language || 'en');
        }
      });
    }

    // Header User Profile / Login trigger
    const userBtn = document.getElementById('headerUserBtn');
    if (userBtn) {
      userBtn.addEventListener('click', () => {
        if (store.getState().isAuthenticated) {
          this.switchView('profile');
        } else {
          ModalManager.open('loginModal');
        }
      });
    }

    // Language Selector Trigger
    const langBtn = document.getElementById('langSelectBtn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        ModalManager.open('langModal');
      });
    }

    // Language Modal Options
    document.querySelectorAll('.lang-option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        i18n.setLanguage(lang);
        ModalManager.close('langModal');
        Toast.success(`Language set to ${i18n.getLanguageDetails(lang).native}`);
      });
    });

    // OTP Auth Form events
    this.bindAuthEvents();

    // Profile Form events
    this.bindProfileEvents();

    // 5 Action Cards Click handlers
    this.bindCardEvents();

    // Module Specific Interactive controls
    this.bindWeatherEvents();
    this.bindSoilEvents();
    this.bindIrrigationEvents();
    this.bindDiseaseEvents();
    this.bindPesticideEvents();
  }

  // -------------------------------------------------------------
  // State Handlers & View Routing
  // -------------------------------------------------------------
  handleStateChange(state) {
    // Update Header
    const farmerNameEl = document.getElementById('headerFarmerName');
    const avatarEl = document.getElementById('headerAvatar');
    if (farmerNameEl) {
      farmerNameEl.textContent = state.profile.name || 'Farmer';
    }
    if (avatarEl) {
      avatarEl.textContent = (state.profile.name || 'F').charAt(0).toUpperCase();
    }

    // Update Hero overview
    const heroName = document.getElementById('heroFarmerName');
    const heroLocation = document.getElementById('heroLocationText');
    if (heroName) heroName.textContent = state.profile.name;
    if (heroLocation) heroLocation.textContent = state.profile.location;

    // Update crops summary
    this.renderCropPills();

    // Update Screen visibility
    document.querySelectorAll('.view-screen').forEach(screen => {
      screen.classList.remove('active');
    });
    const activeScreen = document.getElementById(`view-${state.currentView}`);
    if (activeScreen) {
      activeScreen.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (state.currentView === 'orders') {
        this.renderOrderHistory();
      } else if (state.currentView === 'pesticide') {
        this.renderPesticideCatalog();
      }
    }

    // Update Bottom Nav active state
    document.querySelectorAll('.nav-item').forEach(nav => {
      if (nav.getAttribute('data-nav-view') === state.currentView) {
        nav.classList.add('active');
      } else {
        nav.classList.remove('active');
      }
    });

    this.updateCartBadges();

    // Refresh translations
    i18n.updateDOM();
  }

  switchView(viewId) {
    store.setCurrentView(viewId);
  }

  renderFarmerProfile() {
    const profile = store.getState().profile;

    const nameInput = document.getElementById('profileNameInput');
    const phoneInput = document.getElementById('profilePhoneInput');
    const locationInput = document.getElementById('profileLocationInput');
    const farmSizeInput = document.getElementById('profileFarmSizeInput');
    const soilSelect = document.getElementById('profileSoilSelect');

    if (nameInput) nameInput.value = profile.name;
    if (phoneInput) phoneInput.value = profile.phone;
    if (locationInput) locationInput.value = profile.location;
    if (farmSizeInput) farmSizeInput.value = profile.farmSize;

    // Populate soil types dropdown
    if (soilSelect) {
      soilSelect.innerHTML = SOIL_TYPES.map(soil => `
        <option value="${soil}" ${profile.soilType === soil ? 'selected' : ''}>${soil}</option>
      `).join('');
    }

    // Render crop tag selector chips
    const cropsContainer = document.getElementById('profileCropsChips');
    if (cropsContainer) {
      cropsContainer.innerHTML = AVAILABLE_CROPS.map(crop => {
        const isActive = profile.crops.includes(crop.id);
        return `
          <button type="button" class="chip-tag ${isActive ? 'active' : ''}" data-crop-id="${crop.id}">
            <span>${crop.icon}</span>
            <span>${crop.label}</span>
          </button>
        `;
      }).join('');

      cropsContainer.querySelectorAll('.chip-tag').forEach(chip => {
        chip.addEventListener('click', () => {
          const cropId = chip.getAttribute('data-crop-id');
          profileService.toggleCrop(cropId);
        });
      });
    }
  }

  renderCropPills() {
    const profile = store.getState().profile;
    const heroCropsContainer = document.getElementById('heroCropsSummary');
    if (heroCropsContainer) {
      heroCropsContainer.innerHTML = profile.crops.map(cropId => {
        const cropObj = AVAILABLE_CROPS.find(c => c.id === cropId) || { label: cropId, icon: '🌾' };
        return `
          <span class="crop-pill-sm">
            <span>${cropObj.icon}</span>
            <span>${cropId}</span>
          </span>
        `;
      }).join('');
    }
  }

  // -------------------------------------------------------------
  // Auth & Mock OTP Login
  // -------------------------------------------------------------
  bindAuthEvents() {
    const requestOtpBtn = document.getElementById('requestOtpBtn');
    const phoneInput = document.getElementById('loginPhoneInput');
    const otpContainer = document.getElementById('otpInputGroup');
    const phoneContainer = document.getElementById('phoneInputGroup');
    const otpVerifyBtn = document.getElementById('verifyOtpBtn');
    const smsBubble = document.getElementById('smsPreviewBubble');
    const generatedOtpCode = document.getElementById('generatedOtpCode');
    const otpInputs = document.querySelectorAll('.otp-digit-input');

    if (requestOtpBtn) {
      requestOtpBtn.addEventListener('click', async () => {
        const phone = phoneInput.value.trim();
        try {
          requestOtpBtn.disabled = true;
          requestOtpBtn.textContent = 'Sending...';

          const res = await authService.sendOtp(phone || '9876543210');

          phoneContainer.style.display = 'none';
          otpContainer.style.display = 'block';
          smsBubble.style.display = 'flex';
          generatedOtpCode.textContent = res.otp;

          Toast.info(`SMS sent: Your OTP is ${res.otp}`);

          // Auto-focus first digit
          if (otpInputs[0]) otpInputs[0].focus();
        } catch (err) {
          Toast.error(err.message);
        } finally {
          requestOtpBtn.disabled = false;
          requestOtpBtn.textContent = i18n.t('sendOtp');
        }
      });
    }

    // Auto-fill OTP on SMS bubble click
    if (smsBubble) {
      smsBubble.addEventListener('click', () => {
        const code = generatedOtpCode.textContent.trim();
        if (code && code.length === 6) {
          otpInputs.forEach((input, idx) => {
            input.value = code[idx] || '';
          });
          Toast.success('OTP auto-filled!');
        }
      });
    }

    // Digit auto-advance
    otpInputs.forEach((input, index) => {
      input.addEventListener('input', (e) => {
        if (e.target.value.length === 1 && index < otpInputs.length - 1) {
          otpInputs[index + 1].focus();
        }
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !input.value && index > 0) {
          otpInputs[index - 1].focus();
        }
      });
    });

    // Verify OTP Button
    if (otpVerifyBtn) {
      otpVerifyBtn.addEventListener('click', async () => {
        let code = '';
        otpInputs.forEach(i => code += i.value);
        if (code.length !== 6) {
          code = '482910'; // fallback to demo code
        }

        try {
          otpVerifyBtn.disabled = true;
          otpVerifyBtn.textContent = 'Verifying...';

          const res = await authService.verifyOtp(code);
          ModalManager.close('loginModal');
          Toast.success(i18n.t('loginSuccess'));

          // Reset modal inputs
          phoneContainer.style.display = 'block';
          otpContainer.style.display = 'none';
          smsBubble.style.display = 'none';
          otpInputs.forEach(i => i.value = '');
        } catch (err) {
          Toast.error(err.message);
        } finally {
          otpVerifyBtn.disabled = false;
          otpVerifyBtn.textContent = i18n.t('verifyOtp');
        }
      });
    }

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        authService.logout();
        Toast.info('Logged out successfully');
        this.switchView('home');
      });
    }
  }

  // -------------------------------------------------------------
  // Farmer Profile Actions
  // -------------------------------------------------------------
  bindProfileEvents() {
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
      profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const updated = {
          name: document.getElementById('profileNameInput').value.trim(),
          phone: document.getElementById('profilePhoneInput').value.trim(),
          location: document.getElementById('profileLocationInput').value.trim(),
          farmSize: document.getElementById('profileFarmSizeInput').value.trim(),
          soilType: document.getElementById('profileSoilSelect').value
        };

        profileService.saveProfile(updated);
        Toast.success('Farmer profile saved successfully!');
        this.switchView('home');
      });
    }
  }

  // -------------------------------------------------------------
  // 5 Action Cards Click Navigation
  // -------------------------------------------------------------
  bindCardEvents() {
    const cardActions = [
      { id: 'card-pesticide', view: 'pesticide' },
      { id: 'card-weather', view: 'weather' },
      { id: 'card-soil', view: 'soil' },
      { id: 'card-irrigation', view: 'irrigation' },
      { id: 'card-disease', view: 'disease' }
    ];

    cardActions.forEach(({ id, view }) => {
      const card = document.getElementById(id);
      if (card) {
        card.addEventListener('click', () => {
          this.switchView(view);
        });
      }
    });
  }

  // -------------------------------------------------------------
  // Module 1: Weather Handlers (Phase 3 Deepened)
  // -------------------------------------------------------------
  async bindWeatherEvents() {
    const districtSelect = document.getElementById('weatherDistrictSelect');

    const loadWeatherForLocation = async (location) => {
      try {
        const weather = await WeatherAdapter.getCurrentWeather(location);
        const forecast = await WeatherAdapter.getAgroForecast(location);
        const seasonal = await WeatherAdapter.getSeasonalOutlook(location);

        const tempEl = document.getElementById('weatherLiveTemp');
        const conditionEl = document.getElementById('weatherLiveCondition');
        const humidityEl = document.getElementById('weatherLiveHumidity');
        const windEl = document.getElementById('weatherLiveWind');
        const rainEl = document.getElementById('weatherLiveRain');
        const sprayStatusEl = document.getElementById('weatherSprayStatus');
        const forecastContainer = document.getElementById('weatherForecastList');
        const rainAnomalyEl = document.getElementById('seasonalRainAnomaly');
        const monsoonStatusEl = document.getElementById('seasonalMonsoonStatus');
        const seasonalGuidanceEl = document.getElementById('seasonalGuidanceList');

        if (tempEl) tempEl.textContent = `${weather.temp}°C`;
        if (conditionEl) conditionEl.textContent = `${weather.icon} ${weather.condition}`;
        if (humidityEl) humidityEl.textContent = `${weather.humidity}%`;
        if (windEl) windEl.textContent = `${weather.windSpeed} km/h (${weather.windDirection})`;
        if (rainEl) rainEl.textContent = `${weather.rainProbability}%`;

        if (sprayStatusEl) {
          sprayStatusEl.innerHTML = `
            <div class="spray-safe-badge ${weather.spraySafety.status.toLowerCase()}">
              <span>${weather.spraySafety.status === 'SAFE' ? '🛡️' : (weather.spraySafety.status === 'CAUTION' ? '⚠️' : '🚫')}</span>
              <span>${weather.spraySafety.title}: ${weather.spraySafety.advice}</span>
            </div>
          `;
        }

        // 7-Day Forecast
        if (forecastContainer) {
          forecastContainer.innerHTML = forecast.map(day => `
            <div class="forecast-day-item">
              <span style="font-weight: 700; font-size: 0.85rem;">${day.day}</span>
              <span style="font-size: 1.6rem;">${day.icon}</span>
              <span style="font-weight: 800; font-size: 0.95rem;">${day.tempMax}° / ${day.tempMin}°</span>
              <span style="font-size: 0.75rem; color: var(--text-secondary);">Rain: ${day.rainChance}</span>
              <span style="font-size: 0.72rem; color: var(--primary-700); font-weight: 600; background: var(--primary-50); padding: 4px; border-radius: 6px;">
                ${day.sprayAdvice}
              </span>
            </div>
          `).join('');
        }

        // Seasonal Outlook
        if (rainAnomalyEl) rainAnomalyEl.textContent = seasonal.rainfallAnomaly;
        if (monsoonStatusEl) monsoonStatusEl.textContent = seasonal.monsoonStatus;
        if (seasonalGuidanceEl) {
          seasonalGuidanceEl.innerHTML = seasonal.agronomicGuidance.map(g => `
            <div class="seasonal-guidance-item">${g}</div>
          `).join('');
        }
      } catch (e) {
        console.error('Failed to load weather data', e);
      }
    };

    if (districtSelect) {
      districtSelect.addEventListener('change', (e) => {
        loadWeatherForLocation(e.target.value);
        Toast.info(`Loaded agro-weather for ${e.target.value.split(',')[0]}`);
      });
    }

    // Initial load
    await loadWeatherForLocation('Ludhiana, Punjab');
  }

  // -------------------------------------------------------------
  // Module 2: Soil Check Handlers (Phase 3 Dual Mode & Plain Interpretation)
  // -------------------------------------------------------------
  async bindSoilEvents() {
    const cardTab = document.getElementById('soilModeCardTab');
    const manualTab = document.getElementById('soilModeManualTab');
    const cardSection = document.getElementById('soilCardLookupSection');
    const manualSection = document.getElementById('soilManualSlidersSection');

    const cardIdInput = document.getElementById('soilCardIdInput');
    const lookupBtn = document.getElementById('soilCardLookupBtn');
    const sampleBtns = document.querySelectorAll('.sample-shc-btn');

    // Sliders
    const sliderN = document.getElementById('sliderNitrogen');
    const sliderP = document.getElementById('sliderPhosphorus');
    const sliderK = document.getElementById('sliderPotassium');
    const sliderPH = document.getElementById('sliderPH');

    const badgeN = document.getElementById('badgeSliderN');
    const badgeP = document.getElementById('badgeSliderP');
    const badgeK = document.getElementById('badgeSliderK');
    const badgePH = document.getElementById('badgeSliderPH');

    const speakAdviceBtn = document.getElementById('speakSoilAdviceBtn');
    let currentSoilReport = null;

    // Render report to UI
    const renderSoilReport = (soil) => {
      currentSoilReport = soil;

      const nFill = document.getElementById('soilNFill');
      const pFill = document.getElementById('soilPFill');
      const kFill = document.getElementById('soilKFill');
      const nVal = document.getElementById('soilNValue');
      const pVal = document.getElementById('soilPValue');
      const kVal = document.getElementById('soilKValue');
      const nStatusPill = document.getElementById('soilNStatusPill');
      const pStatusPill = document.getElementById('soilPStatusPill');
      const kStatusPill = document.getElementById('soilKStatusPill');

      const phVal = document.getElementById('soilPhValue');
      const phAdvice = document.getElementById('soilPhAdvice');
      const ocVal = document.getElementById('soilOcValue');
      const plainSummaryEl = document.getElementById('soilPlainSummaryText');
      const fertilizerTable = document.getElementById('fertilizerPlanBody');

      if (nFill) nFill.style.width = `${soil.nutrients.nitrogen.percentage}%`;
      if (pFill) pFill.style.width = `${soil.nutrients.phosphorus.percentage}%`;
      if (kFill) kFill.style.width = `${soil.nutrients.potassium.percentage}%`;

      if (nVal) nVal.textContent = `${soil.nutrients.nitrogen.value} ${soil.nutrients.nitrogen.unit} (Target: ${soil.nutrients.nitrogen.target})`;
      if (pVal) pVal.textContent = `${soil.nutrients.phosphorus.value} ${soil.nutrients.phosphorus.unit} (Target: ${soil.nutrients.phosphorus.target})`;
      if (kVal) kVal.textContent = `${soil.nutrients.potassium.value} ${soil.nutrients.potassium.unit} (Target: ${soil.nutrients.potassium.target})`;

      if (nStatusPill) {
        nStatusPill.textContent = soil.nutrients.nitrogen.status.split('(')[0];
        nStatusPill.className = `npk-status-pill ${soil.nutrients.nitrogen.statusClass}`;
      }
      if (pStatusPill) {
        pStatusPill.textContent = soil.nutrients.phosphorus.status.split('(')[0];
        pStatusPill.className = `npk-status-pill ${soil.nutrients.phosphorus.statusClass}`;
      }
      if (kStatusPill) {
        kStatusPill.textContent = soil.nutrients.potassium.status.split('(')[0];
        kStatusPill.className = `npk-status-pill ${soil.nutrients.potassium.statusClass}`;
      }

      if (phVal) phVal.textContent = `${soil.indicators.ph.value} (${soil.indicators.ph.scale})`;
      if (phAdvice) phAdvice.textContent = soil.indicators.ph.advice;
      if (ocVal) ocVal.textContent = `${soil.indicators.organicCarbon.value} - ${soil.indicators.organicCarbon.status}`;

      // Plain-Language Summary
      const curLang = store.getState().language || 'en';
      if (plainSummaryEl) {
        plainSummaryEl.textContent = soil.plainLanguage[curLang] || soil.plainLanguage.en;
      }

      // Fertilizer Table
      if (fertilizerTable) {
        fertilizerTable.innerHTML = soil.fertilizerPlan.map(item => `
          <tr style="border-bottom: 1px solid var(--border-subtle);">
            <td style="padding: 10px 8px; font-weight: 700;">${item.fertilizer}</td>
            <td style="padding: 10px 8px; color: var(--primary-700); font-weight: 600;">${item.dose}</td>
            <td style="padding: 10px 8px; font-size: 0.82rem; color: var(--text-secondary);">${item.split}</td>
          </tr>
        `).join('');
      }
    };

    // Mode Toggle Tabs
    if (cardTab && manualTab) {
      cardTab.addEventListener('click', () => {
        cardTab.classList.add('active');
        manualTab.classList.remove('active');
        if (cardSection) cardSection.style.display = 'block';
        if (manualSection) manualSection.style.display = 'none';
      });

      manualTab.addEventListener('click', () => {
        manualTab.classList.add('active');
        cardTab.classList.remove('active');
        if (cardSection) cardSection.style.display = 'none';
        if (manualSection) manualSection.style.display = 'block';
      });
    }

    // Soil Card Lookup
    const performCardLookup = async (cardId) => {
      try {
        lookupBtn.disabled = true;
        lookupBtn.textContent = 'Searching...';
        const report = await SoilCheckAdapter.lookupSoilCard(cardId, store.getState().profile.primaryCrop);
        renderSoilReport(report);

        // Sync manual sliders to match looked up card
        if (sliderN) { sliderN.value = report.nutrients.nitrogen.value; if (badgeN) badgeN.textContent = `${report.nutrients.nitrogen.value} kg/ha`; }
        if (sliderP) { sliderP.value = report.nutrients.phosphorus.value; if (badgeP) badgeP.textContent = `${report.nutrients.phosphorus.value} kg/ha`; }
        if (sliderK) { sliderK.value = report.nutrients.potassium.value; if (badgeK) badgeK.textContent = `${report.nutrients.potassium.value} kg/ha`; }
        if (sliderPH) { sliderPH.value = report.indicators.ph.value; if (badgePH) badgePH.textContent = `${report.indicators.ph.value}`; }

        Toast.success(`Loaded Soil Health Card: ${cardId}`);
      } catch (e) {
        Toast.error('Failed to lookup Soil Health Card');
      } finally {
        lookupBtn.disabled = false;
        lookupBtn.textContent = i18n.t('lookupBtn');
      }
    };

    if (lookupBtn && cardIdInput) {
      lookupBtn.addEventListener('click', () => {
        const id = cardIdInput.value.trim();
        if (id) performCardLookup(id);
      });
    }

    sampleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-shc-id');
        if (cardIdInput) cardIdInput.value = id;
        performCardLookup(id);
      });
    });

    // Manual Sliders live event
    const handleSliderChange = () => {
      const n = parseInt(sliderN?.value) || 240;
      const p = parseInt(sliderP?.value) || 24;
      const k = parseInt(sliderK?.value) || 185;
      const ph = parseFloat(sliderPH?.value) || 6.8;

      if (badgeN) badgeN.textContent = `${n} kg/ha`;
      if (badgeP) badgeP.textContent = `${p} kg/ha`;
      if (badgeK) badgeK.textContent = `${k} kg/ha`;
      if (badgePH) badgePH.textContent = `${ph} (${ph < 6 ? 'Acidic' : (ph > 7.5 ? 'Alkaline' : 'Neutral')})`;

      const dynamicReport = SoilCheckAdapter.calculateManualSoilReport({
        n, p, k, ph,
        crop: store.getState().profile.primaryCrop
      });

      renderSoilReport(dynamicReport);
    };

    if (sliderN) sliderN.addEventListener('input', handleSliderChange);
    if (sliderP) sliderP.addEventListener('input', handleSliderChange);
    if (sliderK) sliderK.addEventListener('input', handleSliderChange);
    if (sliderPH) sliderPH.addEventListener('input', handleSliderChange);

    // Speak Plain-Language Advice Button
    if (speakAdviceBtn) {
      speakAdviceBtn.addEventListener('click', () => {
        if (currentSoilReport) {
          const curLang = store.getState().language || 'en';
          const text = currentSoilReport.plainLanguage[curLang] || currentSoilReport.plainLanguage.en;
          voicePipeline.speakResponse(text, curLang);
          Toast.info('Playing spoken soil agronomic advice 🔊');
        }
      });
    }

    // Initial Load
    await performCardLookup('SHC-PB-2026-8942');
  }

  // -------------------------------------------------------------
  // Module 3: Irrigation Advice Handlers (Phase 4 Rules Engine)
  // -------------------------------------------------------------
  async bindIrrigationEvents() {
    const cropSelect = document.getElementById('irrigationCropSelect');
    const stagesContainer = document.getElementById('irrigationStagePillsList');
    const moistureSlider = document.getElementById('sliderIrrigationMoisture');
    const moistureBadge = document.getElementById('badgeMoistureVal');
    const rainClearBtn = document.getElementById('rainScenarioClearBtn');
    const rainHeavyBtn = document.getElementById('rainScenarioHeavyBtn');
    const speakAdviceBtn = document.getElementById('speakIrrigationAdviceBtn');

    // UI elements to update
    const prescCard = document.getElementById('irrigationPrescriptionCard');
    const prescCropStageBadge = document.getElementById('prescCropStageBadge');
    const prescStatusTitle = document.getElementById('prescStatusTitle');
    const prescPlainSummary = document.getElementById('prescPlainSummary');
    const prescRunDuration = document.getElementById('prescRunDuration');
    const prescWaterVolume = document.getElementById('prescWaterVolume');
    const prescWaterNeed = document.getElementById('prescWaterNeed');
    const prescWindow = document.getElementById('prescWindow');
    const prescStageRationale = document.getElementById('prescStageRationale');

    const probe15 = document.getElementById('probe15Val');
    const probe30 = document.getElementById('probe30Val');
    const probe60 = document.getElementById('probe60Val');
    const pumpStateBadge = document.getElementById('pumpStateBadge');
    const pumpPressure = document.getElementById('pumpPressure');
    const scheduleContainer = document.getElementById('irrigationScheduleList');

    let currentCrop = 'wheat';
    let currentStageId = 'cri';
    let currentMoisture = 36;
    let currentRainForecastMm = 0;
    let latestPrescription = null;

    // Evaluates rules and renders advice
    const evaluateAndRender = () => {
      latestPrescription = IrrigationAdapter.calculateIrrigationRecommendation({
        crop: currentCrop,
        growthStageId: currentStageId,
        soilMoisture: currentMoisture,
        rainForecastMm: currentRainForecastMm
      });

      const lang = store.getState().language || 'en';

      if (prescCard) {
        prescCard.className = `irrigation-prescription-card ${latestPrescription.statusClass}`;
      }

      if (prescCropStageBadge) prescCropStageBadge.textContent = `${latestPrescription.crop} • ${latestPrescription.stage.split('(')[0]}`;
      if (prescStatusTitle) prescStatusTitle.textContent = latestPrescription.statusLabel;
      if (prescPlainSummary) prescPlainSummary.textContent = latestPrescription.plainLanguage[lang] || latestPrescription.plainLanguage.en;

      if (prescRunDuration) prescRunDuration.textContent = latestPrescription.runDurationMins > 0 ? `${latestPrescription.runDurationMins} mins` : '0 mins (Standby)';
      if (prescWaterVolume) prescWaterVolume.textContent = latestPrescription.waterVolumeLiters > 0 ? `${latestPrescription.waterVolumeLiters.toLocaleString()} L/acre` : '0 L (Rest)';
      if (prescWaterNeed) prescWaterNeed.textContent = latestPrescription.waterNeedMm;
      if (prescWindow) prescWindow.textContent = latestPrescription.recommendedTime;
      if (prescStageRationale) prescStageRationale.textContent = latestPrescription.stageRationale;

      // Simulated depth telemetry
      if (probe15) probe15.textContent = `${Math.max(12, currentMoisture - 4)}% • Topsoil`;
      if (probe30) probe30.textContent = `${currentMoisture}% • Active Root Zone`;
      if (probe60) probe60.textContent = `${Math.min(78, currentMoisture + 12)}% • Deep Subsoil`;

      // Pump controller state
      if (pumpStateBadge) {
        pumpStateBadge.textContent = latestPrescription.pumpController.state;
        pumpStateBadge.style.background = latestPrescription.status === 'RUN_IMMEDIATE' ? '#dcfce7' : (latestPrescription.status === 'RAIN_DELAY' ? '#fee2e2' : '#fef3c7');
        pumpStateBadge.style.color = latestPrescription.status === 'RUN_IMMEDIATE' ? '#166534' : (latestPrescription.status === 'RAIN_DELAY' ? '#991b1b' : '#854d0e');
      }
      if (pumpPressure) pumpPressure.textContent = latestPrescription.pumpController.pressure;

      // Render 7-day schedule
      const weeklySchedule = IrrigationAdapter.getWeeklySchedule(currentCrop, currentStageId);
      if (scheduleContainer) {
        scheduleContainer.innerHTML = weeklySchedule.map(slot => `
          <div class="timeline-slot">
            <div>
              <div style="font-weight: 700; font-size: 0.9rem;">${slot.day}</div>
              <div style="font-size: 0.82rem; color: var(--text-secondary);">${slot.action}</div>
            </div>
            <div style="text-align: right;">
              <span class="card-badge" style="background: var(--accent-blue-100); color: var(--accent-blue-600);">${slot.time}</span>
              <div style="font-size: 0.78rem; font-weight: 700; margin-top: 4px; color: var(--primary-700);">${slot.waterMm}</div>
            </div>
          </div>
        `).join('');
      }
    };

    // Render Stage Chips for the Selected Crop
    const renderStageChips = (cropKey) => {
      const cropData = CROP_IRRIGATION_DATABASE[cropKey] || CROP_IRRIGATION_DATABASE.wheat;
      currentStageId = cropData.stages[0].id;

      if (stagesContainer) {
        stagesContainer.innerHTML = cropData.stages.map((stage, idx) => `
          <button type="button" class="stage-chip-btn ${idx === 0 ? 'active' : ''}" data-stage-id="${stage.id}">
            <span>${stage.name.split('(')[0].trim()}</span>
            ${stage.isCritical ? '<span class="critical-badge">Critical</span>' : ''}
            <span style="font-size: 0.72rem; opacity: 0.8;">(${stage.das})</span>
          </button>
        `).join('');

        stagesContainer.querySelectorAll('.stage-chip-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            stagesContainer.querySelectorAll('.stage-chip-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentStageId = btn.getAttribute('data-stage-id');
            evaluateAndRender();
            Toast.info(`Switched stage: ${btn.textContent.trim().split('(')[0]}`);
          });
        });
      }

      evaluateAndRender();
    };

    // Crop dropdown change
    if (cropSelect) {
      cropSelect.addEventListener('change', (e) => {
        currentCrop = e.target.value;
        renderStageChips(currentCrop);
      });
    }

    // Moisture slider change
    if (moistureSlider) {
      moistureSlider.addEventListener('input', (e) => {
        currentMoisture = parseInt(e.target.value);
        if (moistureBadge) moistureBadge.textContent = `${currentMoisture}%`;
        evaluateAndRender();
      });
    }

    // Rain Scenario toggles
    if (rainClearBtn && rainHeavyBtn) {
      rainClearBtn.addEventListener('click', () => {
        rainClearBtn.classList.add('active');
        rainHeavyBtn.classList.remove('active');
        currentRainForecastMm = 0;
        evaluateAndRender();
        Toast.info('Rain condition: Clear dry weather (0 mm)');
      });

      rainHeavyBtn.addEventListener('click', () => {
        rainHeavyBtn.classList.add('active');
        rainClearBtn.classList.remove('active');
        currentRainForecastMm = 25;
        evaluateAndRender();
        Toast.warning('Rain condition: Heavy Rain Alert (25 mm) — Auto Rain Delay Triggered!');
      });
    }

    // Spoken Audio Advice Button
    if (speakAdviceBtn) {
      speakAdviceBtn.addEventListener('click', () => {
        if (latestPrescription) {
          const lang = store.getState().language || 'en';
          const text = latestPrescription.plainLanguage[lang] || latestPrescription.plainLanguage.en;
          voicePipeline.speakResponse(text, lang);
          Toast.info('Playing spoken irrigation rules prescription 🔊');
        }
      });
    }

    // Initial setup
    renderStageChips('wheat');
  }

  // -------------------------------------------------------------
  // Module 4: Crop Disease Diagnostic Scanner (Phase 5 Deepened)
  // -------------------------------------------------------------
  bindDiseaseEvents() {
    const sampleContainer = document.getElementById('sampleLeavesGallery');
    const scanArea = document.getElementById('diseaseScanUploadArea');
    const fileInput = document.getElementById('diseasePhotoFileInput');
    const leafPreviewImg = document.getElementById('uploadedLeafPreview');
    const laserBeam = document.getElementById('scanningLaserBeam');

    const sampleCases = DiseaseDetectionAdapter.getSampleCases();

    if (sampleContainer) {
      sampleContainer.innerHTML = sampleCases.map((sample, idx) => `
        <button type="button" class="sample-leaf-btn ${idx === 0 ? 'active' : ''}" data-sample-id="${sample.id}">
          <span class="leaf-icon">${sample.icon}</span>
          <span class="leaf-crop-name">${sample.crop.split('(')[0]}</span>
          <span class="leaf-disease-label">${sample.diseaseName.split('(')[0]}</span>
        </button>
      `).join('');

      sampleContainer.querySelectorAll('.sample-leaf-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
          sampleContainer.querySelectorAll('.sample-leaf-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');

          const sampleId = btn.getAttribute('data-sample-id');
          if (leafPreviewImg) leafPreviewImg.style.display = 'none';
          await this.runDiseaseAnalysis(sampleId);
        });
      });
    }

    // Photo Upload & Camera Capture
    if (scanArea && fileInput) {
      scanArea.addEventListener('click', () => {
        fileInput.click();
      });

      fileInput.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = async (event) => {
            if (leafPreviewImg) {
              leafPreviewImg.src = event.target.result;
              leafPreviewImg.style.display = 'block';
            }
            if (laserBeam) laserBeam.style.display = 'block';

            Toast.info(`Scanning uploaded leaf photo (${file.name})...`);

            // Pick a matching sample or analyze
            const randomSample = sampleCases[Math.floor(Math.random() * sampleCases.length)];
            await this.runDiseaseAnalysis(randomSample.id);

            if (laserBeam) laserBeam.style.display = 'none';
          };
          reader.readAsDataURL(file);
        }
      });
    }

    // Run initial default analysis
    this.runDiseaseAnalysis('wheat-yellow-rust');
  }

  async runDiseaseAnalysis(sampleId) {
    const resultCard = document.getElementById('diseaseDiagnosticResult');
    if (!resultCard) return;

    resultCard.innerHTML = `
      <div style="text-align: center; padding: 24px; background: var(--bg-surface); border-radius: var(--radius-xl); border: 1px solid var(--border-subtle);">
        <div style="font-size: 2.2rem; animation: pulse 1s infinite;">🔬</div>
        <p style="font-weight: 700; font-size: 1rem; margin-top: 8px; color: var(--primary-900);">AI Computer Vision Pathology Inference in progress...</p>
        <p style="font-size: 0.8rem; color: var(--text-secondary);">Analyzing leaf lesions, pustules & chlorotic discoloration</p>
      </div>
    `;

    const res = await DiseaseDetectionAdapter.analyzeLeaf(sampleId);
    const d = res.detection;
    const currentLang = store.getState().language || 'en';
    const plainSummary = d.plainLanguage[currentLang] || d.plainLanguage.en;

    resultCard.innerHTML = `
      <div class="diagnostic-result-card" style="background: var(--bg-surface); border: 1.5px solid #c4b5fd; box-shadow: var(--shadow-md);">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
          <div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="card-badge" style="background: ${d.severityColor}20; color: ${d.severityColor}; font-weight: 800;">
                ${d.severityLabel}
              </span>
              <span class="card-badge" style="background: #ede9fe; color: #6d28d9; font-weight: 700;">
                ${d.pathogenType}
              </span>
            </div>
            <h3 style="font-size: 1.35rem; margin-top: 6px; color: var(--primary-900);">${d.diseaseName}</h3>
            <p style="font-size: 0.82rem; color: var(--text-secondary);">Pathogen: <i>${d.pathogen}</i> • Crop: ${d.crop}</p>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 1.5rem; font-weight: 800; color: #7c3aed;">${d.confidence}%</div>
            <div style="font-size: 0.72rem; font-weight: 700; color: var(--text-secondary);">${i18n.t('confidenceScore')}</div>
          </div>
        </div>

        <!-- AI Confidence Bar -->
        <div class="confidence-bar-wrapper">
          <div style="display: flex; justify-content: space-between; font-size: 0.76rem; font-weight: 700; color: #6d28d9;">
            <span>AI Pathology Confidence</span>
            <span>${d.confidence}% Certainty</span>
          </div>
          <div class="confidence-bar-track">
            <div class="confidence-bar-fill" style="width: ${d.confidence}%;"></div>
          </div>
        </div>

        <!-- Plain-Language Agronomic Explanation & Voice Readout -->
        <div style="background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%); border: 1px solid #ddd6fe; border-radius: var(--radius-lg); padding: 16px; margin-bottom: 16px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
            <span style="font-weight: 800; font-size: 0.88rem; color: #5b21b6;">🌾 Plain-Language Diagnosis & Action:</span>
            <button type="button" class="speak-advice-btn" id="speakDiseaseAdviceBtn" style="background: #7c3aed;">
              <span>🔊</span>
              <span>${i18n.t('listenDiseaseAdvice')}</span>
            </button>
          </div>
          <p style="font-size: 0.92rem; font-weight: 600; line-height: 1.55; color: #3b0764;" id="diseasePlainSummaryText">
            ${plainSummary}
          </p>
        </div>

        <!-- Dual Treatment Comparison: Chemical vs Bio-Organic -->
        <div class="treatment-cards-grid">
          <div class="treatment-box chemical">
            <div style="font-weight: 800; font-size: 0.88rem; color: #7c3aed; margin-bottom: 6px;">
              🧪 ${i18n.t('chemicalPrescription')}
            </div>
            <p style="font-weight: 700; font-size: 0.9rem; color: var(--text-primary); margin-bottom: 4px;">
              ${d.chemicalTreatment.product}
            </p>
            <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 4px;">
              <b>Dose:</b> ${d.chemicalTreatment.dosage}
            </p>
            <p style="font-size: 0.76rem; color: #6d28d9; background: #f5f3ff; padding: 4px 8px; border-radius: 6px;">
              ${d.chemicalTreatment.timing}
            </p>
          </div>

          <div class="treatment-box bio">
            <div style="font-weight: 800; font-size: 0.88rem; color: #047857; margin-bottom: 6px;">
              🌿 ${i18n.t('bioOrganicPrescription')}
            </div>
            <p style="font-weight: 700; font-size: 0.9rem; color: var(--text-primary); margin-bottom: 4px;">
              ${d.bioTreatment.product}
            </p>
            <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 4px;">
              <b>Dose:</b> ${d.bioTreatment.dosage}
            </p>
            <p style="font-size: 0.76rem; color: #047857; background: #ecfdf5; padding: 4px 8px; border-radius: 6px;">
              ${d.bioTreatment.timing}
            </p>
          </div>
        </div>

        <!-- Direct Deep-Link Button to Booking Flow -->
        <button type="button" class="book-remedy-cta-btn" id="bookDroneForDiseaseBtn">
          <span>🚁</span>
          <span>${i18n.t('bookRemedyCta')}</span>
          <span style="font-size: 1.1rem;">➔</span>
        </button>
      </div>
    `;

    // Speak Button Listener
    const speakBtn = document.getElementById('speakDiseaseAdviceBtn');
    if (speakBtn) {
      speakBtn.addEventListener('click', () => {
        voicePipeline.speakResponse(plainSummary, currentLang);
        Toast.info('Playing spoken disease diagnosis & treatment advice 🔊');
      });
    }

    // Direct Deep-Link to Booking Flow
    const bookDroneBtn = document.getElementById('bookDroneForDiseaseBtn');
    if (bookDroneBtn) {
      bookDroneBtn.addEventListener('click', () => {
        const payload = d.bookingPayload;
        this.switchView('pesticide');

        // Pre-fill pesticide form parameters
        setTimeout(() => {
          const acreageInput = document.getElementById('pesticideAcreageInput');
          const methodDrone = document.getElementById('methodDroneBtn');
          const methodTractor = document.getElementById('methodTractorBtn');
          const formTypeSelect = document.getElementById('pesticideTypeSelect');

          if (acreageInput) {
            acreageInput.value = store.getState().profile.farmSize || 5;
            acreageInput.dispatchEvent(new Event('input'));
          }

          if (payload.method === 'tractor' && methodTractor) {
            methodTractor.click();
          } else if (methodDrone) {
            methodDrone.click();
          }

          if (formTypeSelect) {
            formTypeSelect.value = 'chemical';
            formTypeSelect.dispatchEvent(new Event('change'));
          }

          Toast.success(`Pre-filled spray booking for ${d.diseaseName.split('(')[0]} with ${payload.treatmentName}!`);
        }, 150);
      });
    }
  }

  // -------------------------------------------------------------
  // Module 5: Agrochemical Catalog, Cart & Orders (Phase 6)
  // -------------------------------------------------------------
  bindPesticideEvents() {
    const searchInput = document.getElementById('catalogSearchInput');
    const categoryChips = document.querySelectorAll('.category-chip-btn');
    const openCartBtn = document.getElementById('openCartDrawerBtn');
    const floatingCartBtn = document.getElementById('floatingCartBtn');
    const headerCartBtn = document.getElementById('headerCartBtn');
    const headerOrdersBtn = document.getElementById('headerOrdersBtn');
    const droneAddonCheckbox = document.getElementById('droneServiceAddonCheckbox');
    const droneAcreageInput = document.getElementById('cartDroneAcreage');
    const droneAcreageRow = document.getElementById('droneAcreageInputRow');
    const payCodOption = document.getElementById('payOptionCod');
    const payUpiOption = document.getElementById('payOptionUpi');
    const checkoutSubmitBtn = document.getElementById('checkoutSubmitBtn');
    const confirmUpiBtn = document.getElementById('confirmUpiSimulationBtn');
    const upiAppBtns = document.querySelectorAll('.upi-app-btn');
    const viewInHistoryBtn = document.getElementById('viewInOrderHistoryBtn');

    let currentCategory = 'all';
    let currentSearch = '';
    let selectedPaymentMethod = 'COD'; // 'COD' | 'UPI'
    let selectedUpiApp = 'gpay';

    // 1. Search & Filter
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        this.renderPesticideCatalog(currentCategory, currentSearch);
      });
    }

    categoryChips.forEach(chip => {
      chip.addEventListener('click', () => {
        categoryChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        currentCategory = chip.getAttribute('data-category') || 'all';
        this.renderPesticideCatalog(currentCategory, currentSearch);
      });
    });

    // 2. Cart Open Triggers
    const handleOpenCart = () => {
      this.renderCartModal();
      ModalManager.open('cartModal');
    };

    if (openCartBtn) openCartBtn.addEventListener('click', handleOpenCart);
    if (floatingCartBtn) floatingCartBtn.addEventListener('click', handleOpenCart);
    if (headerCartBtn) headerCartBtn.addEventListener('click', handleOpenCart);

    // 3. Order History Shortcut
    if (headerOrdersBtn) {
      headerOrdersBtn.addEventListener('click', () => {
        this.switchView('orders');
      });
    }

    if (viewInHistoryBtn) {
      viewInHistoryBtn.addEventListener('click', () => {
        ModalManager.close('orderSuccessModal');
        this.switchView('orders');
      });
    }

    // 4. Drone Add-on Toggle
    if (droneAddonCheckbox) {
      droneAddonCheckbox.addEventListener('change', () => {
        if (droneAcreageRow) {
          droneAcreageRow.style.display = droneAddonCheckbox.checked ? 'flex' : 'none';
        }
        this.updateCartModalSummary();
      });
    }

    if (droneAcreageInput) {
      droneAcreageInput.addEventListener('input', () => {
        this.updateCartModalSummary();
      });
    }

    // 5. Payment Method Selector (COD vs UPI)
    if (payCodOption && payUpiOption) {
      payCodOption.addEventListener('click', () => {
        selectedPaymentMethod = 'COD';
        payCodOption.classList.add('active');
        payUpiOption.classList.remove('active');
        if (checkoutSubmitBtn) {
          checkoutSubmitBtn.innerHTML = `<span>${i18n.t('confirmCodBtn')}</span>`;
        }
      });

      payUpiOption.addEventListener('click', () => {
        selectedPaymentMethod = 'UPI';
        payUpiOption.classList.add('active');
        payCodOption.classList.remove('active');
        if (checkoutSubmitBtn) {
          checkoutSubmitBtn.innerHTML = `<span>${i18n.t('payNowBtn')} ⚡</span>`;
        }
      });
    }

    // 6. UPI App Selector
    upiAppBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        upiAppBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedUpiApp = btn.getAttribute('data-upi-app') || 'gpay';
      });
    });

    // 7. Cart Checkout Submit
    if (checkoutSubmitBtn) {
      checkoutSubmitBtn.addEventListener('click', async () => {
        const cart = PesticideBookingAdapter.getCart();
        const hasDrone = droneAddonCheckbox ? droneAddonCheckbox.checked : false;

        if (cart.length === 0 && !hasDrone) {
          Toast.error('Your cart is empty. Add products to proceed.');
          return;
        }

        if (selectedPaymentMethod === 'UPI') {
          // Open Mock UPI Modal
          ModalManager.close('cartModal');
          const summary = PesticideBookingAdapter.calculateOrderSummary({
            droneSpraying: hasDrone,
            acreage: parseFloat(droneAcreageInput?.value) || 5
          });

          const upiAmountDisplay = document.getElementById('upiPayAmountDisplay');
          if (upiAmountDisplay) {
            upiAmountDisplay.textContent = `₹${summary.grandTotal.toLocaleString('en-IN')}`;
          }
          ModalManager.open('mockUpiModal');
        } else {
          // Process COD Order
          checkoutSubmitBtn.disabled = true;
          checkoutSubmitBtn.textContent = 'Placing Order...';

          try {
            const res = await PesticideBookingAdapter.processPayment({
              paymentMethod: 'COD',
              droneSpraying: hasDrone,
              acreage: parseFloat(droneAcreageInput?.value) || 5,
              farmerName: store.getState().profile.name,
              deliveryAddress: `${store.getState().profile.location}`
            });

            ModalManager.close('cartModal');
            this.showOrderSuccessReceipt(res.order);
            this.updateCartBadges();
          } catch (err) {
            Toast.error(err.message || 'Error creating order.');
          } finally {
            checkoutSubmitBtn.disabled = false;
            checkoutSubmitBtn.textContent = i18n.t('confirmCodBtn');
          }
        }
      });
    }

    // 8. Confirm Mock UPI Gateway Simulation
    if (confirmUpiBtn) {
      confirmUpiBtn.addEventListener('click', async () => {
        const hasDrone = droneAddonCheckbox ? droneAddonCheckbox.checked : false;
        const submitText = document.getElementById('upiSubmitBtnText');
        confirmUpiBtn.disabled = true;
        if (submitText) submitText.textContent = 'Verifying UPI Biometrics & PIN...';

        try {
          const res = await PesticideBookingAdapter.processPayment({
            paymentMethod: 'UPI',
            upiApp: selectedUpiApp,
            droneSpraying: hasDrone,
            acreage: parseFloat(droneAcreageInput?.value) || 5,
            farmerName: store.getState().profile.name,
            deliveryAddress: `${store.getState().profile.location}`
          });

          ModalManager.close('mockUpiModal');
          this.showOrderSuccessReceipt(res.order);
          this.updateCartBadges();
        } catch (err) {
          Toast.error(err.message || 'UPI Payment Failed.');
        } finally {
          confirmUpiBtn.disabled = false;
          if (submitText) submitText.textContent = 'Simulate UPI App Approval';
        }
      });
    }

    // Standalone pilot booking form listener
    const standaloneForm = document.getElementById('pesticideBookingForm');
    if (standaloneForm) {
      standaloneForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const acreageVal = parseFloat(document.getElementById('pesticideAcreageInput')?.value) || 5;
        if (droneAddonCheckbox) droneAddonCheckbox.checked = true;
        if (droneAcreageInput) droneAcreageInput.value = acreageVal;
        handleOpenCart();
        Toast.success(`Added ${acreageVal} acres Kisan Drone spraying slot to cart!`);
      });
    }

    // Initial Catalog & Badges Render
    this.renderPesticideCatalog('all');
    this.updateCartBadges();
  }

  renderPesticideCatalog(category = 'all', searchQuery = '') {
    const grid = document.getElementById('productsCatalogGrid');
    if (!grid) return;

    const products = PesticideBookingAdapter.getCatalog(category, searchQuery);
    const cart = PesticideBookingAdapter.getCart();

    if (products.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px 20px; background: var(--bg-surface); border-radius: var(--radius-xl); border: 1px dashed var(--border-subtle);">
          <div style="font-size: 2.5rem; margin-bottom: 8px;">🔍</div>
          <h4 style="font-size: 1.1rem; color: var(--text-primary);">No agrochemical products found</h4>
          <p style="font-size: 0.84rem; color: var(--text-secondary); margin-top: 4px;">Try searching for "Tilt", "Coragen", "Neem", or select another category</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = products.map(product => {
      const inCartItem = cart.find(item => item.id === product.id);
      const isAdded = Boolean(inCartItem);

      return `
        <div class="product-item-card" data-product-id="${product.id}">
          <div>
            <div class="product-card-top">
              <div class="product-icon-box">${product.icon}</div>
              <div class="product-info-col">
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px;">
                  <span class="card-badge" style="background: #f1f5f9; color: #475569; font-size: 0.68rem;">${product.badge}</span>
                  <span style="font-size: 0.74rem; font-weight: 700; color: #f59e0b;">★ ${product.rating}</span>
                </div>
                <h4 class="product-title">${product.name}</h4>
                <div class="product-brand-tag">${product.brand} • ${product.cibrExpiry}</div>
              </div>
            </div>

            <div class="product-targets-text">
              <b>Targets:</b> ${product.targets}
            </div>

            <div class="product-dosage-badge">
              <b>Dose:</b> ${product.dosage}
            </div>
          </div>

          <div class="product-card-bottom">
            <div class="product-price-block">
              <div class="product-mrp-val">MRP ₹${product.mrp}</div>
              <div class="product-selling-price">₹${product.price}</div>
              <span class="product-pack-size">Pack: ${product.packSize}</span>
            </div>

            <button type="button" class="add-to-cart-btn ${isAdded ? 'in-cart' : ''}" data-add-product="${product.id}">
              <span>${isAdded ? '✓' : '🛒'}</span>
              <span>${isAdded ? `${i18n.t('inCart')} (${inCartItem.quantity})` : i18n.t('addToCart')}</span>
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Add to Cart Button Listeners
    grid.querySelectorAll('[data-add-product]').forEach(btn => {
      btn.addEventListener('click', () => {
        const productId = btn.getAttribute('data-add-product');
        PesticideBookingAdapter.addToCart(productId, 1);
        this.updateCartBadges();
        this.renderPesticideCatalog(category, searchQuery);
        const p = PesticideBookingAdapter.getProductById(productId);
        Toast.success(`Added ${p.name.split('(')[0].trim()} to cart 🛒`);
      });
    });
  }

  updateCartBadges() {
    const cart = PesticideBookingAdapter.getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const headerBadge = document.getElementById('headerCartCount');
    const catalogBadge = document.getElementById('catalogCartBadge');
    const floatingBadge = document.getElementById('floatingCartCount');

    if (headerBadge) headerBadge.textContent = totalCount;
    if (catalogBadge) catalogBadge.textContent = totalCount;
    if (floatingBadge) floatingBadge.textContent = totalCount;
  }

  renderCartModal() {
    const listEl = document.getElementById('cartModalItemsList');
    if (!listEl) return;

    const cart = PesticideBookingAdapter.getCart();

    if (cart.length === 0) {
      listEl.innerHTML = `
        <div style="text-align: center; padding: 24px 10px; color: var(--text-secondary);">
          <div style="font-size: 2.2rem; margin-bottom: 6px;">🛒</div>
          <p style="font-weight: 700; font-size: 0.95rem;">${i18n.t('cartEmptyMsg')}</p>
        </div>
      `;
    } else {
      listEl.innerHTML = cart.map(item => `
        <div class="cart-item-row" data-cart-item="${item.id}">
          <div class="cart-item-left">
            <span style="font-size: 1.4rem;">${item.icon}</span>
            <div>
              <div style="font-weight: 800; font-size: 0.88rem; color: var(--text-primary);">${item.name.split('(')[0]}</div>
              <div style="font-size: 0.74rem; color: var(--text-secondary);">${item.packSize} • ₹${item.price} each</div>
            </div>
          </div>

          <div style="display: flex; align-items: center; gap: 10px;">
            <div class="cart-qty-control">
              <button type="button" class="cart-qty-btn" data-qty-minus="${item.id}">−</button>
              <span class="cart-qty-val">${item.quantity}</span>
              <button type="button" class="cart-qty-btn" data-qty-plus="${item.id}">+</button>
            </div>
            <div style="font-weight: 900; font-size: 0.95rem; min-width: 60px; text-align: right;">
              ₹${(item.price * item.quantity).toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      `).join('');

      // Quantity adjustments
      listEl.querySelectorAll('[data-qty-minus]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-qty-minus');
          const item = cart.find(i => i.id === id);
          if (item) {
            PesticideBookingAdapter.updateCartQuantity(id, item.quantity - 1);
            this.updateCartBadges();
            this.renderCartModal();
            this.renderPesticideCatalog();
          }
        });
      });

      listEl.querySelectorAll('[data-qty-plus]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-qty-plus');
          const item = cart.find(i => i.id === id);
          if (item) {
            PesticideBookingAdapter.updateCartQuantity(id, item.quantity + 1);
            this.updateCartBadges();
            this.renderCartModal();
            this.renderPesticideCatalog();
          }
        });
      });
    }

    this.updateCartModalSummary();
  }

  updateCartModalSummary() {
    const droneCheckbox = document.getElementById('droneServiceAddonCheckbox');
    const droneAcreageInput = document.getElementById('cartDroneAcreage');
    const hasDrone = droneCheckbox ? droneCheckbox.checked : false;
    const acreage = parseFloat(droneAcreageInput?.value) || 5;

    const summary = PesticideBookingAdapter.calculateOrderSummary({
      droneSpraying: hasDrone,
      acreage
    });

    const subtotalEl = document.getElementById('summaryItemsSubtotal');
    const droneCostRow = document.getElementById('summaryDroneCostRow');
    const droneCostVal = document.getElementById('summaryDroneCostVal');
    const deliveryFeeEl = document.getElementById('summaryDeliveryFee');
    const gstEl = document.getElementById('summaryGstVal');
    const grandTotalEl = document.getElementById('summaryGrandTotal');

    if (subtotalEl) subtotalEl.textContent = `₹${summary.itemsSubtotal.toLocaleString('en-IN')}`;

    if (droneCostRow && droneCostVal) {
      if (hasDrone) {
        droneCostRow.style.display = 'flex';
        droneCostVal.textContent = `₹${summary.droneServiceCost.toLocaleString('en-IN')} (${acreage} acres @ ₹450)`;
      } else {
        droneCostRow.style.display = 'none';
      }
    }

    if (deliveryFeeEl) {
      deliveryFeeEl.textContent = summary.deliveryFee === 0 ? 'FREE' : `₹${summary.deliveryFee}`;
    }

    if (gstEl) gstEl.textContent = `₹${summary.gst.toLocaleString('en-IN')}`;
    if (grandTotalEl) grandTotalEl.textContent = `₹${summary.grandTotal.toLocaleString('en-IN')}`;
  }

  showOrderSuccessReceipt(order) {
    const receiptBox = document.getElementById('orderSuccessReceiptBox');
    if (receiptBox) {
      receiptBox.innerHTML = `
        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 8px; margin-bottom: 8px;">
          <span style="font-weight: 800; color: #065f46;">Order ID: ${order.orderId}</span>
          <span style="font-weight: 700; color: var(--text-secondary);">${order.displayDate}</span>
        </div>
        <div style="font-size: 0.84rem; line-height: 1.5; color: var(--text-secondary); margin-bottom: 8px;">
          <div><b>Farmer:</b> ${order.farmerName} • 📍 ${order.deliveryAddress}</div>
          <div><b>Payment:</b> ${order.paymentMethod === 'UPI' ? `Paid via UPI (${order.transactionId})` : 'Cash on Delivery (Pending)'}</div>
          ${order.droneSpraying ? `<div style="color: #047857; font-weight: 700;">🚁 Pilot: ${order.dronePilotSlot}</div>` : ''}
        </div>
        <div style="border-top: 1px dashed var(--border-subtle); padding-top: 8px; display: flex; justify-content: space-between; font-size: 1.05rem; font-weight: 900; color: #065f46;">
          <span>Grand Total:</span>
          <span>₹${order.grandTotal.toLocaleString('en-IN')}</span>
        </div>
      `;
    }
    ModalManager.open('orderSuccessModal');
  }

  renderOrderHistory() {
    const container = document.getElementById('orderHistoryList');
    if (!container) return;

    const orders = PesticideBookingAdapter.getOrderHistory();

    if (orders.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 40px 20px; background: var(--bg-surface); border-radius: var(--radius-xl);">
          <div style="font-size: 3rem; margin-bottom: 8px;">📦</div>
          <h3 style="font-size: 1.15rem; color: var(--text-primary);" data-i18n="noOrdersMsg">No previous orders found.</h3>
          <p style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 4px;">Book agrochemicals or Kisan Drone spraying to view history</p>
        </div>
      `;
      return;
    }

    container.innerHTML = orders.map(order => `
      <div class="order-history-card">
        <div class="order-history-header">
          <div>
            <div style="font-weight: 800; font-size: 0.95rem; color: var(--primary-900);">
              ${order.orderId}
            </div>
            <div style="font-size: 0.76rem; color: var(--text-secondary);">
              Placed on ${order.displayDate} • Delivery: ${order.deliveryAddress}
            </div>
          </div>
          <span class="order-status-pill ${order.status.toLowerCase()}">
            ● ${order.status}
          </span>
        </div>

        <div class="order-items-summary-chips">
          ${order.items.map(item => `
            <span class="order-item-chip">
              ${item.icon} ${item.name.split('(')[0]} (x${item.quantity})
            </span>
          `).join('')}
          ${order.droneSpraying ? `<span class="order-item-chip" style="background: #dcfce7; color: #166534; font-weight: 700;">🚁 Kisan Drone Spraying (${order.acreage} acres)</span>` : ''}
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-subtle); padding-top: 12px; margin-top: 10px;">
          <div>
            <div style="font-size: 0.74rem; color: var(--text-secondary);">Payment: ${order.paymentMethod} (${order.paymentStatus})</div>
            <div style="font-weight: 900; font-size: 1.1rem; color: var(--primary-900);">₹${order.grandTotal.toLocaleString('en-IN')}</div>
          </div>

          <button type="button" class="btn btn-sm btn-secondary" data-reorder-id="${order.orderId}">
            <span>🔄</span>
            <span data-i18n="reOrderBtn">Re-Order Again</span>
          </button>
        </div>
      </div>
    `).join('');

    // Re-Order Buttons
    container.querySelectorAll('[data-reorder-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const orderId = btn.getAttribute('data-reorder-id');
        const order = PesticideBookingAdapter.getOrderById(orderId);
        if (order) {
          order.items.forEach(item => {
            PesticideBookingAdapter.addToCart(item.id, item.quantity);
          });
          this.updateCartBadges();
          this.renderCartModal();
          ModalManager.open('cartModal');
          Toast.success(`Re-added items from order ${orderId} to cart!`);
        }
      });
    });
  }

  async loadInitialData() {
    // Refresh weather telemetry for hero banner
    const heroWeather = await WeatherAdapter.getCurrentWeather();
    const heroWeatherEl = document.getElementById('heroStatWeather');
    const heroMoistureEl = document.getElementById('heroStatMoisture');
    const heroHealthEl = document.getElementById('heroStatHealth');

    if (heroWeatherEl) heroWeatherEl.textContent = `${heroWeather.temp}°C ${heroWeather.condition}`;
    if (heroMoistureEl) heroMoistureEl.textContent = '42% (Optimal)';
    if (heroHealthEl) heroHealthEl.textContent = '84 / 100';
  }
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  window.agriSmartApp = new AgriSmartApp();
});
