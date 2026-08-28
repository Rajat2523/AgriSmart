/**
 * AgriSmart - Central Reactive Store
 * Manages global application state (Auth, Profile, Language, Active View, Telemetry)
 */

class AppStore {
  constructor() {
    const savedUser = localStorage.getItem('agrismart_user');
    const savedProfile = localStorage.getItem('agrismart_profile');
    const savedLang = localStorage.getItem('agrismart_lang');

    this.state = {
      language: savedLang || 'en', // 'en', 'hi', 'pa', 'mr'
      isAuthenticated: !!savedUser,
      user: savedUser ? JSON.parse(savedUser) : {
        phone: '+91 98765 43210',
        name: 'Ramesh Patel',
        isMock: true
      },
      profile: savedProfile ? JSON.parse(savedProfile) : {
        name: 'Ramesh Patel',
        phone: '+91 98765 43210',
        location: 'Ludhiana, Punjab',
        state: 'Punjab',
        district: 'Ludhiana',
        village: 'Samrala',
        farmSize: '12.5',
        soilType: 'Alluvial (दोमट)',
        crops: ['Wheat', 'Rice', 'Mustard'],
        primaryCrop: 'Wheat'
      },
      currentView: 'home', // 'home', 'weather', 'soil', 'irrigation', 'disease', 'pesticide', 'profile'
      activeModal: null,
      theme: 'light'
    };

    this.listeners = [];
  }

  getState() {
    return this.state;
  }

  setState(partialState) {
    this.state = { ...this.state, ...partialState };
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(listener => listener(this.state));
  }

  setLanguage(lang) {
    this.state.language = lang;
    localStorage.setItem('agrismart_lang', lang);
    this.notify();
  }

  setUser(user) {
    this.state.user = user;
    this.state.isAuthenticated = !!user;
    if (user) {
      localStorage.setItem('agrismart_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('agrismart_user');
    }
    this.notify();
  }

  updateProfile(profileData) {
    this.state.profile = { ...this.state.profile, ...profileData };
    if (this.state.user) {
      this.state.user.name = this.state.profile.name;
    }
    localStorage.setItem('agrismart_profile', JSON.stringify(this.state.profile));
    this.notify();
  }

  setCurrentView(viewId) {
    this.state.currentView = viewId;
    this.notify();
  }
}

export const store = new AppStore();
