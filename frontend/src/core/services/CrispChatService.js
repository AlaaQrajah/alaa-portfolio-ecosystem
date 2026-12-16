import { resolveActiveThemeSpec } from '../entities/ThemeEntity.js';

export const DEFAULT_CRISP_WEBSITE_ID = '04f9cc01-d113-43e4-b5bc-a1e11a139934';
const CRISP_SCRIPT_ID = 'crisp-chat-sdk';
const CRISP_SCRIPT_SRC = 'https://client.crisp.chat/l.js';

export function initCrispChat(websiteId = DEFAULT_CRISP_WEBSITE_ID, lang = 'en') {
  if (typeof window === 'undefined' || !websiteId) return;

  window.$crisp = window.$crisp || [];
  window.CRISP_WEBSITE_ID = websiteId;
  window.CRISP_RUNTIME_CONFIG = {
    locale: lang === 'ar' ? 'ar' : 'en',
  };

  if (document.getElementById(CRISP_SCRIPT_ID)) {
    return;
  }

  const script = document.createElement('script');
  script.id = CRISP_SCRIPT_ID;
  script.src = CRISP_SCRIPT_SRC;
  script.async = true;
  document.getElementsByTagName('head')[0].appendChild(script);
}

export function setCrispLocale(lang = 'en') {
  if (typeof window === 'undefined' || !Array.isArray(window.$crisp)) return;
  window.$crisp.push(['config', 'locale', lang === 'ar' ? 'ar' : 'en']);
}

export function setCrispTheme(themeId = 'default', mode = 'dark') {
  if (typeof window === 'undefined' || !Array.isArray(window.$crisp)) return;
  const theme = resolveActiveThemeSpec(themeId, mode);
  window.$crisp.push(['config', 'color:theme', theme.crispColor || 'blue']);
}

export function openCrispChat() {
  if (typeof window === 'undefined' || !Array.isArray(window.$crisp)) return;
  window.$crisp.push(['do', 'chat:show']);
  window.$crisp.push(['do', 'chat:open']);
}

export function closeCrispChat() {
  if (typeof window === 'undefined' || !Array.isArray(window.$crisp)) return;
  window.$crisp.push(['do', 'chat:close']);
}
