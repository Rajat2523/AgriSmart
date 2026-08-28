/**
 * AgriSmart - Voice Assistant Pipeline (Speech-to-Text, NLP Intent Classifier, Text-to-Speech & Fallback)
 */
import { store } from '../state/store.js';
import { i18n } from '../i18n/i18n.js';
import { IntentClassifier } from './intentClassifier.js';
import { QUICK_VOICE_SAMPLES } from './voiceResponses.js';
import { ModalManager } from '../components/modal.js';
import { Toast } from '../components/toast.js';

export class VoicePipeline {
  constructor() {
    this.recognition = null;
    this.isListening = false;
    this.isSpeaking = false;
    this.currentTranscript = '';
    this.audioWaveAnimId = null;

    this.initSpeechRecognition();
  }

  initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = true;

        this.recognition.onstart = () => {
          this.isListening = true;
          this.updateVoiceStatus('LISTENING');
        };

        this.recognition.onresult = (event) => {
          let interimTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              this.currentTranscript = event.results[i][0].transcript;
            } else {
              interimTranscript += event.results[i][0].transcript;
            }
          }

          const transcriptEl = document.getElementById('voiceTranscriptText');
          if (transcriptEl) {
            transcriptEl.textContent = this.currentTranscript || interimTranscript || 'Listening...';
          }
        };

        this.recognition.onerror = (event) => {
          console.warn('Speech recognition notice:', event.error);
          this.isListening = false;
        };

        this.recognition.onend = () => {
          this.isListening = false;
          if (this.currentTranscript) {
            this.processVoiceInput(this.currentTranscript);
          }
        };
      } catch (e) {
        console.warn('SpeechRecognition initialization error:', e);
      }
    }
  }

  openVoiceModal() {
    ModalManager.open('voiceModal');
    this.renderSamplePrompts();
    this.startAudioVisualizer();
    this.updateVoiceStatus('READY');

    const transcriptEl = document.getElementById('voiceTranscriptText');
    const responseEl = document.getElementById('voiceResponseText');
    const fallbackBox = document.getElementById('voiceFallbackMenu');

    if (transcriptEl) transcriptEl.textContent = 'Tap the microphone or select a voice prompt below:';
    if (responseEl) {
      responseEl.style.display = 'none';
      responseEl.textContent = '';
    }
    if (fallbackBox) fallbackBox.style.display = 'none';

    // Auto-start listening if real microphone API is present
    this.startListening();
  }

  startListening() {
    this.stopSpeaking();
    const currentLang = store.getState().language || 'en';

    const langCodes = {
      en: 'en-IN',
      hi: 'hi-IN',
      pa: 'pa-IN',
      mr: 'mr-IN'
    };

    if (this.recognition) {
      try {
        this.recognition.lang = langCodes[currentLang] || 'en-IN';
        this.currentTranscript = '';
        this.recognition.start();
        this.updateVoiceStatus('LISTENING');
        return;
      } catch (e) {
        // Recognition might already be running
      }
    }

    this.updateVoiceStatus('LISTENING');
    const transcriptEl = document.getElementById('voiceTranscriptText');
    if (transcriptEl) transcriptEl.textContent = '🎙️ Listening... (Speak now or select a quick query below)';
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {}
    }
    this.isListening = false;
  }

  /**
   * Process spoken or simulated text
   */
  async processVoiceInput(text) {
    this.stopListening();
    this.updateVoiceStatus('PROCESSING');

    const transcriptEl = document.getElementById('voiceTranscriptText');
    const responseEl = document.getElementById('voiceResponseText');
    const fallbackBox = document.getElementById('voiceFallbackMenu');
    const actionsBox = document.getElementById('voiceContextActionsBox');

    if (transcriptEl) transcriptEl.textContent = `🗣️ "${text}"`;

    // Simulate classification processing latency
    await new Promise(r => setTimeout(r, 250));

    const currentLang = store.getState().language || 'en';
    const classification = IntentClassifier.classify(text, currentLang);
    const spokenReply = classification.responses[currentLang] || classification.responses.en;

    if (responseEl) {
      responseEl.style.display = 'block';
      responseEl.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <span style="font-size: 0.72rem; font-weight: 800; color: #047857; background: #d1fae5; padding: 2px 8px; border-radius: 6px;">
            ● ${Math.round(classification.confidence * 100)}% Intent Match (${classification.intent})
          </span>
          <button type="button" class="btn btn-sm" id="replayVoiceBtn" style="padding: 2px 8px; font-size: 0.75rem; background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0;">
            <span>🔊</span>
          </button>
        </div>
        <div style="font-weight: 700; font-size: 0.95rem; line-height: 1.5; color: var(--text-primary);">
          🌾 ${spokenReply}
        </div>
      `;

      const replayBtn = document.getElementById('replayVoiceBtn');
      if (replayBtn) {
        replayBtn.addEventListener('click', () => {
          this.speakResponse(spokenReply, currentLang);
        });
      }
    }

    this.updateVoiceStatus('SPEAKING');

    // 1. Text-To-Speech
    this.speakResponse(spokenReply, currentLang);

    // 2. If Start Tour
    if (classification.startTour) {
      setTimeout(() => {
        ModalManager.close('voiceModal');
        if (window.onboardingTour) {
          window.onboardingTour.open();
        }
      }, 1200);
      return;
    }

    // 3. Render Contextual Quick Actions
    if (actionsBox && classification.actions && classification.actions.length > 0) {
      actionsBox.style.display = 'block';
      actionsBox.innerHTML = `
        <div style="font-size: 0.76rem; font-weight: 800; color: var(--text-secondary); margin-bottom: 6px;">
          ${i18n.t('voiceContextActionsTitle')}
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          ${classification.actions.map(act => `
            <button type="button" class="btn btn-sm btn-primary voice-ctx-action-btn" data-action-view="${act.view || ''}" ${act.openCart ? 'data-open-cart="true"' : ''}>
              ${act.label}
            </button>
          `).join('')}
        </div>
      `;

      actionsBox.querySelectorAll('.voice-ctx-action-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const view = btn.getAttribute('data-action-view');
          const shouldOpenCart = btn.getAttribute('data-open-cart') === 'true';

          ModalManager.close('voiceModal');
          if (view) {
            store.setCurrentView(view);
          }
          if (shouldOpenCart) {
            setTimeout(() => {
              const floatingCartBtn = document.getElementById('floatingCartBtn');
              if (floatingCartBtn) floatingCartBtn.click();
            }, 250);
          }
        });
      });
    } else if (actionsBox) {
      actionsBox.style.display = 'none';
    }

    // 4. Handle Intent Routing or Graceful Fallback
    if (classification.intent === 'UNKNOWN' || !classification.targetView) {
      if (fallbackBox) {
        fallbackBox.style.display = 'block';
        this.renderFallbackOptions();
      }
      this.updateVoiceStatus('FALLBACK');
    } else {
      if (fallbackBox) fallbackBox.style.display = 'none';

      // Apply entity pre-fills before navigation
      this.applyEntities(classification);

      // Auto-navigate after speech begins
      setTimeout(() => {
        if (ModalManager.isOpen('voiceModal')) {
          ModalManager.close('voiceModal');
          store.setCurrentView(classification.targetView);
          Toast.success(`Routed to ${classification.targetView.toUpperCase()} module via Voice`);
        }
      }, 3500);
    }
  }

  applyEntities(classification) {
    const { intent, entities } = classification;

    if (intent === 'BOOK_PESTICIDE' && entities) {
      const acreageInput = document.getElementById('pesticideAcreageInput');
      const methodDrone = document.getElementById('methodDroneBtn');
      const methodTractor = document.getElementById('methodTractorBtn');

      if (acreageInput && entities.acreage) {
        acreageInput.value = entities.acreage;
      }
      if (entities.method === 'tractor' && methodTractor) {
        methodTractor.click();
      } else if (methodDrone) {
        methodDrone.click();
      }
    }

    if (intent === 'IRRIGATION_ADVICE' && entities) {
      setTimeout(() => {
        const cropSelect = document.getElementById('irrigationCropSelect');
        const moistureSlider = document.getElementById('sliderIrrigationMoisture');

        if (cropSelect && entities.crop) {
          cropSelect.value = entities.crop;
          cropSelect.dispatchEvent(new Event('change'));
        }

        if (entities.stage) {
          setTimeout(() => {
            const stageBtn = document.querySelector(`.stage-chip-btn[data-stage-id="${entities.stage}"]`);
            if (stageBtn) stageBtn.click();
          }, 100);
        }

        if (moistureSlider && entities.moisture) {
          moistureSlider.value = entities.moisture;
          moistureSlider.dispatchEvent(new Event('input'));
        }
      }, 300);
    }

    if (classification.openCart) {
      setTimeout(() => {
        const cartBtn = document.getElementById('floatingCartBtn') || document.getElementById('viewCartHeaderBtn');
        if (cartBtn) cartBtn.click();
      }, 400);
    }

    if (intent === 'DETECT_DISEASE' && entities && entities.sampleId) {
      setTimeout(() => {
        const sampleBtn = document.querySelector(`.sample-leaf-btn[data-sample-id="${entities.sampleId}"]`);
        if (sampleBtn) sampleBtn.click();
      }, 300);
    }
  }

  speakResponse(text, lang = 'en') {
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const langCodes = {
      en: 'en-IN',
      hi: 'hi-IN',
      pa: 'pa-IN',
      mr: 'mr-IN'
    };
    utterance.lang = langCodes[lang] || 'en-IN';
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      this.isSpeaking = true;
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.updateVoiceStatus('IDLE');
    };

    utterance.onerror = () => {
      this.isSpeaking = false;
      this.updateVoiceStatus('IDLE');
    };

    window.speechSynthesis.speak(utterance);
  }

  stopSpeaking() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
  }

  updateVoiceStatus(status) {
    const statusPill = document.getElementById('voiceStatusPill');
    const visualizer = document.getElementById('voiceVisualizerWaves');

    if (!statusPill) return;

    const statusMap = {
      READY: { text: 'Ready to Listen', color: '#10b981', waveClass: 'wave-idle' },
      LISTENING: { text: 'Listening to your voice...', color: '#f59e0b', waveClass: 'wave-active' },
      PROCESSING: { text: 'Understanding intent...', color: '#3b82f6', waveClass: 'wave-pulse' },
      SPEAKING: { text: 'AgriVoice is answering...', color: '#10b981', waveClass: 'wave-active' },
      FALLBACK: { text: 'Select an option below', color: '#ef4444', waveClass: 'wave-idle' },
      IDLE: { text: 'Tap mic to speak again', color: '#64748b', waveClass: 'wave-idle' }
    };

    const s = statusMap[status] || statusMap.IDLE;
    statusPill.textContent = s.text;
    statusPill.style.color = s.color;

    if (visualizer) {
      visualizer.className = `audio-visualizer-container ${s.waveClass}`;
    }
  }

  renderSamplePrompts() {
    const currentLang = store.getState().language || 'en';
    const samples = QUICK_VOICE_SAMPLES[currentLang] || QUICK_VOICE_SAMPLES.en;
    const container = document.getElementById('quickVoiceSamplesList');

    if (!container) return;

    container.innerHTML = samples.map(s => `
      <button type="button" class="quick-voice-pill" data-voice-text="${s.text}">
        <span>🗣️</span>
        <span>${s.label}</span>
      </button>
    `).join('');

    container.querySelectorAll('.quick-voice-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = btn.getAttribute('data-voice-text');
        this.processVoiceInput(text);
      });
    });
  }

  renderFallbackOptions() {
    const container = document.getElementById('voiceFallbackCards');
    if (!container) return;

    const options = [
      { icon: '☀️', title: i18n.t('cardWeatherTitle'), view: 'weather' },
      { icon: '🚁', title: i18n.t('cardPesticideTitle'), view: 'pesticide' },
      { icon: '🧪', title: i18n.t('cardSoilTitle'), view: 'soil' },
      { icon: '💧', title: i18n.t('cardIrrigationTitle'), view: 'irrigation' },
      { icon: '🔍', title: i18n.t('cardDiseaseTitle'), view: 'disease' }
    ];

    container.innerHTML = options.map(opt => `
      <button type="button" class="fallback-action-btn" data-fallback-view="${opt.view}">
        <span style="font-size: 1.4rem;">${opt.icon}</span>
        <span style="font-weight: 700; font-size: 0.84rem; text-align: left;">${opt.title}</span>
        <span style="margin-left: auto; color: var(--primary-600);">➔</span>
      </button>
    `).join('');

    container.querySelectorAll('.fallback-action-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const view = btn.getAttribute('data-fallback-view');
        ModalManager.close('voiceModal');
        store.setCurrentView(view);
        Toast.success(`Opened ${view.toUpperCase()} module`);
      });
    });
  }

  startAudioVisualizer() {
    const canvas = document.getElementById('audioWaveCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let step = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;

      const numBars = 24;
      const barWidth = width / numBars - 3;

      for (let i = 0; i < numBars; i++) {
        let barHeight = 6;
        if (this.isListening || this.isSpeaking) {
          barHeight = Math.sin(step + i * 0.4) * 16 + Math.cos(step * 0.7 + i * 0.3) * 12 + 18;
          barHeight = Math.max(6, Math.min(height - 4, barHeight));
        }

        const x = i * (barWidth + 3);
        const y = (height - barHeight) / 2;

        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
        gradient.addColorStop(0, '#10b981');
        gradient.addColorStop(1, '#047857');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 4);
        ctx.fill();
      }

      step += 0.12;
      this.audioWaveAnimId = requestAnimationFrame(draw);
    };

    if (this.audioWaveAnimId) cancelAnimationFrame(this.audioWaveAnimId);
    draw();
  }
}

export const voicePipeline = new VoicePipeline();
