// Two-Factor Authentication implementation
import CryptoJS from 'crypto-js';

interface TwoFactorConfig {
  enabled: boolean;
  secret: string;
  backupCodes: string[];
  lastUsed?: string;
}

class TwoFactorAuth {
  private static instance: TwoFactorAuth;
  private config: TwoFactorConfig | null = null;

  private constructor() {}

  static getInstance(): TwoFactorAuth {
    if (!TwoFactorAuth.instance) {
      TwoFactorAuth.instance = new TwoFactorAuth();
    }
    return TwoFactorAuth.instance;
  }

  // Generate a secret key for 2FA
  generateSecret(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    let secret = '';
    for (let i = 0; i < 32; i++) {
      secret += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return secret;
  }

  // Generate backup codes
  generateBackupCodes(): string[] {
    const codes: string[] = [];
    for (let i = 0; i < 10; i++) {
      const code = Math.random().toString(36).substring(2, 10).toUpperCase();
      codes.push(code);
    }
    return codes;
  }

  // Generate TOTP code (Time-based One-Time Password)
  generateTOTP(secret: string, timeStep: number = 30): string {
    const epoch = Math.round(new Date().getTime() / 1000.0);
    const time = Math.floor(epoch / timeStep);
    
    const timeHex = time.toString(16).padStart(16, '0');
    const timeBytes = CryptoJS.enc.Hex.parse(timeHex);
    
    // Convert secret from base32 to bytes
    const secretBytes = this.base32Decode(secret);
    const key = CryptoJS.enc.Hex.parse(secretBytes);
    
    // Generate HMAC-SHA1
    const hmac = CryptoJS.HmacSHA1(timeBytes, key);
    const hash = hmac.toString(CryptoJS.enc.Hex);
    
    // Extract 4-byte dynamic binary code
    const offset = parseInt(hash.substring(hash.length - 1), 16);
    const binary = parseInt(hash.substring(offset * 2, offset * 2 + 8), 16);
    
    // Generate 6-digit code
    const code = (binary & 0x7fffffff) % 1000000;
    return code.toString().padStart(6, '0');
  }

  // Verify TOTP code
  verifyTOTP(secret: string, code: string, window: number = 1): boolean {
    const epoch = Math.round(new Date().getTime() / 1000.0);
    const timeStep = 30;
    
    for (let i = -window; i <= window; i++) {
      const time = Math.floor(epoch / timeStep) + i;
      const expectedCode = this.generateTOTPForTime(secret, time);
      if (expectedCode === code) {
        return true;
      }
    }
    return false;
  }

  private generateTOTPForTime(secret: string, time: number): string {
    const timeHex = time.toString(16).padStart(16, '0');
    const timeBytes = CryptoJS.enc.Hex.parse(timeHex);
    
    const secretBytes = this.base32Decode(secret);
    const key = CryptoJS.enc.Hex.parse(secretBytes);
    
    const hmac = CryptoJS.HmacSHA1(timeBytes, key);
    const hash = hmac.toString(CryptoJS.enc.Hex);
    
    const offset = parseInt(hash.substring(hash.length - 1), 16);
    const binary = parseInt(hash.substring(offset * 2, offset * 2 + 8), 16);
    
    const code = (binary & 0x7fffffff) % 1000000;
    return code.toString().padStart(6, '0');
  }

  private base32Decode(str: string): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    let bits = '';
    
    for (let i = 0; i < str.length; i++) {
      const char = str.charAt(i).toUpperCase();
      const index = chars.indexOf(char);
      if (index === -1) continue;
      bits += index.toString(2).padStart(5, '0');
    }
    
    let result = '';
    for (let i = 0; i < bits.length; i += 8) {
      const byte = bits.substring(i, i + 8);
      if (byte.length === 8) {
        const hex = parseInt(byte, 2).toString(16).padStart(2, '0');
        result += hex;
      }
    }
    
    return result;
  }

  // Setup 2FA for user
  setup2FA(): { secret: string; backupCodes: string[]; qrCodeUrl: string } {
    const secret = this.generateSecret();
    const backupCodes = this.generateBackupCodes();
    
    this.config = {
      enabled: false,
      secret,
      backupCodes,
    };
    
    // Generate QR code URL for authenticator apps
    const qrCodeUrl = `otpauth://totp/Hardware%20Nation?secret=${secret}&issuer=Hardware%20Nation`;
    
    return {
      secret,
      backupCodes,
      qrCodeUrl,
    };
  }

  // Enable 2FA after verification
  enable2FA(secret: string, verificationCode: string): boolean {
    if (this.verifyTOTP(secret, verificationCode)) {
      if (this.config) {
        this.config.enabled = true;
        this.config.secret = secret;
        this.saveConfig();
        return true;
      }
    }
    return false;
  }

  // Verify 2FA code or backup code
  verify2FA(code: string): boolean {
    if (!this.config || !this.config.enabled) {
      return false;
    }
    
    // Check if it's a backup code
    const backupIndex = this.config.backupCodes.indexOf(code.toUpperCase());
    if (backupIndex !== -1) {
      // Remove used backup code
      this.config.backupCodes.splice(backupIndex, 1);
      this.saveConfig();
      return true;
    }
    
    // Verify as TOTP code
    return this.verifyTOTP(this.config.secret, code);
  }

  // Check if 2FA is enabled
  isEnabled(): boolean {
    return this.config?.enabled || false;
  }

  // Get remaining backup codes
  getBackupCodes(): string[] {
    return this.config?.backupCodes || [];
  }

  // Disable 2FA
  disable2FA(): void {
    this.config = null;
    this.saveConfig();
  }

  private saveConfig(): void {
    if (this.config) {
      localStorage.setItem('hn_2fa_config', JSON.stringify(this.config));
    } else {
      localStorage.removeItem('hn_2fa_config');
    }
  }

  // Load config from storage
  loadConfig(): void {
    try {
      const stored = localStorage.getItem('hn_2fa_config');
      if (stored) {
        this.config = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load 2FA config:', error);
    }
  }
}

export const twoFactorAuth = TwoFactorAuth.getInstance();
