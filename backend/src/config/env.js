import fs from 'node:fs';
import path from 'node:path';

/**
 * Loads .env variables when running standalone Node scripts (e.g., npm run seed)
 * where Next.js automatic env loading is not active.
 */
export function loadLocalEnv() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;

  const content = fs.readFileSync(envPath, 'utf-8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

export function getEnv() {
  return {
    MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/alaa_portfolio',
    JWT_SECRET: process.env.JWT_SECRET || 'alaa_super_secret_key_2026',
    ADMIN_EMAIL: process.env.ADMIN_EMAIL || 'alaaqaraja2004@gmail.com',
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'Admin@2026!',
    FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173',
    DASHBOARD_URL: process.env.DASHBOARD_URL || 'http://localhost:5174',
    CORS_ORIGIN: process.env.CORS_ORIGIN || '',
    RESEND_API_KEY: process.env.RESEND_API_KEY || '',
    NOTIFICATION_EMAIL: process.env.NOTIFICATION_EMAIL || '',
  };
}

export const env = getEnv();
