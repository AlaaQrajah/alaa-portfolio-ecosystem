const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Pure Email value object enforcing format invariants with zero external dependencies.
 */
export class Email {
  constructor(value) {
    const normalized = String(value ?? '').trim().toLowerCase();
    if (!normalized || !EMAIL_REGEX.test(normalized)) {
      throw new Error('Please provide a valid email address');
    }
    this.value = normalized;
    Object.freeze(this);
  }

  static tryCreate(value) {
    try {
      return { ok: true, value: new Email(value), error: null };
    } catch (err) {
      return { ok: false, value: null, error: err.message };
    }
  }

  toString() {
    return this.value;
  }
}

export default Email;
