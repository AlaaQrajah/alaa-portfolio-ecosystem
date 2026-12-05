import { Email } from './Email.js';

export function validateMessageEntity(input) {
  const name = String(input?.name ?? '').trim();
  if (name.length < 2) {
    throw new Error('Name must be at least 2 characters');
  }

  const email = new Email(input?.email).toString();

  const subject = String(input?.subject ?? '').trim();
  if (subject.length < 2) {
    throw new Error('Subject is required');
  }

  const message = String(input?.message ?? '').trim();
  if (message.length < 5) {
    throw new Error('Message must be at least 5 characters');
  }

  return { name, email, subject, message };
}
