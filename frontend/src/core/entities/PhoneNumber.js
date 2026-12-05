/**
 * Pure PhoneNumber value object converting raw numbers into WhatsApp URLs.
 */
export class PhoneNumber {
  constructor(raw) {
    const trimmed = String(raw ?? '').trim();
    const digits = trimmed.replace(/\D/g, '');
    if (digits.length < 5) {
      throw new Error('Phone number must contain at least 5 digits');
    }
    this.raw = trimmed;
    this.digits = digits;
    Object.freeze(this);
  }

  toWhatsAppUrl() {
    return `https://wa.me/${this.digits}`;
  }

  static toWhatsAppUrlSafe(raw) {
    const digits = String(raw ?? '').replace(/\D/g, '');
    return digits ? `https://wa.me/${digits}` : '';
  }
}

export default PhoneNumber;
