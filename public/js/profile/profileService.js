/**
 * AgriSmart - Farmer Profile Service
 * Manages farmer personal details, farm location, crop portfolio, and soil characteristics.
 */
import { store } from '../state/store.js';

export const AVAILABLE_CROPS = [
  { id: 'Wheat', label: 'Wheat (गेंहू / ਕਣਕ)', icon: '🌾' },
  { id: 'Rice', label: 'Rice / Paddy (धान / ਝੋਨਾ)', icon: '🌱' },
  { id: 'Cotton', label: 'Cotton (कपास / ਨਰਮਾ)', icon: '☁️' },
  { id: 'Mustard', label: 'Mustard (सरसों / ਸਰ੍ਹੋਂ)', icon: '🌼' },
  { id: 'Sugarcane', label: 'Sugarcane (गन्ना / ਗੰਨਾ)', icon: '🎋' },
  { id: 'Tomato', label: 'Tomato (टमाटर / ਟਮਾਟਰ)', icon: '🍅' },
  { id: 'Maize', label: 'Maize / Corn (मक्का / ਮੱਕੀ)', icon: '🌽' },
  { id: 'Soybean', label: 'Soybean (सोयाबीन)', icon: '🫘' },
  { id: 'Potato', label: 'Potato (आलू / ਆਲੂ)', icon: '🥔' }
];

export const SOIL_TYPES = [
  'Alluvial (दोमट मिट्टी)',
  'Black Cotton (काली मिट्टी)',
  'Red Soil (लाल मिट्टी)',
  'Sandy Loam (बलुई दोमट)',
  'Clay Loam (मटियार मिट्टी)'
];

class ProfileService {
  getProfile() {
    return store.getState().profile;
  }

  saveProfile(profileData) {
    store.updateProfile(profileData);
    return {
      success: true,
      profile: store.getState().profile
    };
  }

  toggleCrop(cropId) {
    const current = [...store.getState().profile.crops];
    const index = current.indexOf(cropId);
    if (index > -1) {
      if (current.length > 1) { // keep at least 1 crop
        current.splice(index, 1);
      }
    } else {
      current.push(cropId);
    }
    store.updateProfile({ crops: current });
    return current;
  }
}

export const profileService = new ProfileService();
