import { useEffect } from 'react';
import {
  DEFAULT_CRISP_WEBSITE_ID,
  initCrispChat,
  openCrispChat,
  closeCrispChat,
  setCrispLocale,
  setCrispTheme,
  useAppStore,
  useProfile,
} from '../../../core/index.js';
import { useDirection } from '../../presenters/useDirection.js';

/**
 * Reusable Common Crisp Live Chat Widget Component.
 * Reads optional websiteId from Dashboard Profile settings or env fallback.
 */
export function CrispChat({ websiteId }) {
  const { lang } = useDirection();
  const theme = useAppStore((s) => s.theme);
  const mode = useAppStore((s) => s.mode);
  const { data: profile } = useProfile();

  const resolvedId =
    websiteId ||
    profile?.crispWebsiteId ||
    import.meta.env.VITE_CRISP_WEBSITE_ID ||
    DEFAULT_CRISP_WEBSITE_ID;

  useEffect(() => {
    initCrispChat(resolvedId, lang);
  }, [resolvedId]);

  useEffect(() => {
    setCrispLocale(lang);
  }, [lang]);

  useEffect(() => {
    setCrispTheme(theme, mode);
  }, [theme, mode]);

  return null;
}

export { openCrispChat, closeCrispChat };
export default CrispChat;
