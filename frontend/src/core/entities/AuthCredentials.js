import { Email } from './Email.js';

export class AuthCredentials {
  constructor({ email, password }) {
    this.email = new Email(email).toString();
    const rawPassword = String(password ?? '');
    if (rawPassword.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
    this.password = rawPassword;
    Object.freeze(this);
  }
}

export default AuthCredentials;
