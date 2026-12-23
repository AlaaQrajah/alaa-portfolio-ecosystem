import { resolveActiveThemeSpec } from '../entities/ThemeEntity.js';

export const DEFAULT_CRISP_WEBSITE_ID = '04f9cc01-d113-43e4-b5bc-a1e11a139934';
const CRISP_SCRIPT_ID = 'crisp-chat-sdk';
const CRISP_SCRIPT_SRC = 'https://client.crisp.chat/l.js';

let crispLoadFailed = false;

function hasCrispQueue() {
  return typeof window !== 'undefined' && typeof window.$crisp?.push === 'function';
}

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

  crispLoadFailed = false;
  const script = document.createElement('script');
  script.id = CRISP_SCRIPT_ID;
  script.src = CRISP_SCRIPT_SRC;
  script.async = true;
  script.onerror = () => {
    crispLoadFailed = true;
  };
  script.onload = () => {
    crispLoadFailed = false;
  };
  document.getElementsByTagName('head')[0].appendChild(script);
}

export function setCrispLocale(lang = 'en') {
  if (!hasCrispQueue()) return;
  window.$crisp.push(['config', 'locale', lang === 'ar' ? 'ar' : 'en']);
}

export function setCrispTheme(themeId = 'default', mode = 'dark') {
  if (!hasCrispQueue()) return;
  const theme = resolveActiveThemeSpec(themeId, mode);
  window.$crisp.push(['config', 'color:theme', theme.crispColor || 'blue']);
}

export function openCrispChat(websiteId = DEFAULT_CRISP_WEBSITE_ID) {
  if (typeof window === 'undefined') return { opened: false, blocked: true };

  document.body?.classList?.remove('theme-studio-open');
  if (!hasCrispQueue()) {
    initCrispChat(websiteId);
  }

  if (crispLoadFailed) {
    return { opened: false, blocked: true };
  }

  if (hasCrispQueue()) {
    window.$crisp.push(['do', 'chat:show']);
    window.$crisp.push(['do', 'chat:open']);
    return { opened: true, blocked: false };
  }

  return { opened: false, blocked: false };
}

export function closeCrispChat() {
  if (!hasCrispQueue()) return;
  window.$crisp.push(['do', 'chat:close']);
}
