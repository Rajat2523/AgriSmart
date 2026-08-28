/**
 * AgriSmart - Voice-Guided Interactive Farm Onboarding Tour (Phase 7)
 */
import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';
import { ModalManager } from './modal.js';
import { voicePipeline } from '../voice/voicePipeline.js';
import { ONBOARDING_TOUR_SCRIPTS } from '../voice/voiceResponses.js';

const ONBOARDING_KEY = 'agrismart_has_onboarded_v1';

export class OnboardingTour {
  constructor() {
    this.currentStep = 0;
    this.totalSteps = 5;
    this.steps = [
      {
        icon: '🌾',
        titleKey: 'tourStep1Title',
        descKey: 'tourStep1Desc',
        color: '#059669',
        badge: 'Step 1 of 5: Welcome'
      },
      {
        icon: '🎙️',
        titleKey: 'tourStep2Title',
        descKey: 'tourStep2Desc',
        color: '#7c3aed',
        badge: 'Step 2 of 5: Voice AI'
      },
      {
        icon: '☀️',
        titleKey: 'tourStep3Title',
        descKey: 'tourStep3Desc',
        color: '#d97706',
        badge: 'Step 3 of 5: Weather & Soil'
      },
      {
        icon: '💧',
        titleKey: 'tourStep4Title',
        descKey: 'tourStep4Desc',
        color: '#0284c7',
        badge: 'Step 4 of 5: Irrigation & Pathology'
      },
      {
        icon: '🚁',
        titleKey: 'tourStep5Title',
        descKey: 'tourStep5Desc',
        color: '#047857',
        badge: 'Step 5 of 5: Agrochemicals & Drones'
      }
    ];
  }

  init() {
    this.bindEvents();

    // Check if first-time visitor
    const hasSeenTour = localStorage.getItem(ONBOARDING_KEY);
    if (!hasSeenTour) {
      setTimeout(() => {
        this.open();
      }, 800);
    }
  }

  open() {
    this.currentStep = 0;
    this.renderStep();
    ModalManager.open('onboardingModal');
    this.narrateCurrentStep();
  }

  close() {
    voicePipeline.stopSpeaking();
    ModalManager.close('onboardingModal');
    localStorage.setItem(ONBOARDING_KEY, 'true');
  }

  bindEvents() {
    const nextBtn = document.getElementById('tourNextBtn');
    const prevBtn = document.getElementById('tourPrevBtn');
    const skipBtn = document.getElementById('tourSkipBtn');
    const finishBtn = document.getElementById('tourFinishBtn');
    const listenBtn = document.getElementById('tourListenBtn');
    const headerTourBtn = document.getElementById('headerTourBtn');

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (this.currentStep < this.totalSteps - 1) {
          this.currentStep++;
          this.renderStep();
          this.narrateCurrentStep();
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (this.currentStep > 0) {
          this.currentStep--;
          this.renderStep();
          this.narrateCurrentStep();
        }
      });
    }

    if (skipBtn) skipBtn.addEventListener('click', () => this.close());
    if (finishBtn) finishBtn.addEventListener('click', () => this.close());

    if (listenBtn) {
      listenBtn.addEventListener('click', () => {
        this.narrateCurrentStep();
      });
    }

    if (headerTourBtn) {
      headerTourBtn.addEventListener('click', () => {
        this.open();
      });
    }
  }

  renderStep() {
    const step = this.steps[this.currentStep];
    const iconEl = document.getElementById('tourSlideIcon');
    const badgeEl = document.getElementById('tourStepBadge');
    const titleEl = document.getElementById('tourSlideTitle');
    const descEl = document.getElementById('tourSlideDesc');
    const dotsContainer = document.getElementById('tourStepDots');
    const nextBtn = document.getElementById('tourNextBtn');
    const prevBtn = document.getElementById('tourPrevBtn');
    const finishBtn = document.getElementById('tourFinishBtn');

    if (iconEl) iconEl.textContent = step.icon;
    if (badgeEl) {
      badgeEl.textContent = `Step ${this.currentStep + 1} of ${this.totalSteps}`;
      badgeEl.style.color = step.color;
    }
    if (titleEl) titleEl.textContent = i18n.t(step.titleKey);
    if (descEl) descEl.textContent = i18n.t(step.descKey);

    // Render Dots
    if (dotsContainer) {
      dotsContainer.innerHTML = this.steps.map((_, i) => `
        <span class="tour-dot ${i === this.currentStep ? 'active' : ''}" style="${i === this.currentStep ? `background: ${step.color}` : ''}"></span>
      `).join('');
    }

    // Toggle navigation buttons
    if (prevBtn) {
      prevBtn.style.display = this.currentStep === 0 ? 'none' : 'inline-flex';
    }

    if (nextBtn && finishBtn) {
      if (this.currentStep === this.totalSteps - 1) {
        nextBtn.style.display = 'none';
        finishBtn.style.display = 'inline-flex';
      } else {
        nextBtn.style.display = 'inline-flex';
        finishBtn.style.display = 'none';
      }
    }
  }

  narrateCurrentStep() {
    const currentLang = store.getState().language || 'en';
    const scripts = ONBOARDING_TOUR_SCRIPTS[currentLang] || ONBOARDING_TOUR_SCRIPTS.en;
    const text = scripts[this.currentStep] || i18n.t(this.steps[this.currentStep].descKey);

    voicePipeline.speakResponse(text, currentLang);
  }
}

export const onboardingTour = new OnboardingTour();
if (typeof window !== 'undefined') {
  window.onboardingTour = onboardingTour;
}
