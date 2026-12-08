import { getEnv } from '../config/env.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Sends an optional notification email via Resend when a visitor submits
 * a contact message. Silently no-ops when RESEND_API_KEY is not configured.
 */
export async function sendNewMessageNotification({ name, email, subject, message }) {
  const { RESEND_API_KEY, NOTIFICATION_EMAIL, ADMIN_EMAIL } = getEnv();
  if (!RESEND_API_KEY) return { skipped: true };

  const recipient = NOTIFICATION_EMAIL || ADMIN_EMAIL;
  if (!recipient) return { skipped: true };

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [recipient],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        html: `
          <div style="font-family: sans-serif; line-height: 1.6; color: #0f172a;">
            <h2>New Portfolio Message</h2>
            <p><strong>From:</strong> ${safeName} (${safeEmail})</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <hr />
            <p>${safeMessage}</p>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.warn('[emailNotifier] Resend returned non-OK:', response.status, errorText);
      return { sent: false, status: response.status };
    }

    return { sent: true };
  } catch (err) {
    console.warn('[emailNotifier] Failed to dispatch notification:', err?.message || err);
    return { sent: false };
  }
}
