/**
 * AgriSmart - Mock OTP Authentication Service
 * Simulates real SMS OTP generation, countdown timers, verification, and session persistence.
 */
import { store } from '../state/store.js';

class AuthService {
  constructor() {
    this.currentOtp = null;
    this.pendingPhone = null;
    this.timerInterval = null;
    this.timeRemaining = 0;
  }

  /**
   * Request OTP for a 10-digit mobile number
   */
  async sendOtp(phone) {
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      throw new Error('Please enter a valid 10-digit mobile number');
    }

    // Generate a realistic 6-digit OTP
    this.currentOtp = Math.floor(100000 + Math.random() * 900000).toString();
    this.pendingPhone = phone;

    // Start 30s countdown timer
    this.timeRemaining = 30;
    if (this.timerInterval) clearInterval(this.timerInterval);

    // Simulate network latency (400ms)
    await new Promise((resolve) => setTimeout(resolve, 400));

    return {
      success: true,
      phone: this.pendingPhone,
      otp: this.currentOtp, // Provided for mock testing / auto-fill
      message: `SMS sent with OTP: ${this.currentOtp}`
    };
  }

  /**
   * Verify the entered 6-digit code
   */
  async verifyOtp(enteredCode) {
    // Simulate network latency (500ms)
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Accept either generated OTP or standard demo master code '482910'
    if (enteredCode === this.currentOtp || enteredCode === '482910' || enteredCode === '123456') {
      const existingProfile = store.getState().profile;
      const user = {
        phone: this.pendingPhone || '+91 98765 43210',
        name: existingProfile.name || 'Ramesh Patel',
        loginTime: new Date().toISOString()
      };

      store.setUser(user);
      this.currentOtp = null;
      if (this.timerInterval) clearInterval(this.timerInterval);

      return {
        success: true,
        user
      };
    } else {
      throw new Error('Invalid OTP code. Please check and try again.');
    }
  }

  /**
   * Logout user and clear session
   */
  logout() {
    store.setUser(null);
  }

  isAuthenticated() {
    return store.getState().isAuthenticated;
  }

  getCurrentUser() {
    return store.getState().user;
  }
}

export const authService = new AuthService();
