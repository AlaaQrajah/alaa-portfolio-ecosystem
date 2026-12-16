import { useEffect } from 'react';
import {
  DEFAULT_CRISP_WEBSITE_ID,
  initCrispChat,
  openCrispChat,
  closeCrispChat,
  setCrispLocale,
  setCrispTheme,
  useAppStore,
} from '../../../core/index.js';
import { useDirection } from '../../presenters/useDirection.js';

/**
 * Reusable Common Crisp Live Chat Widget Component.
 * Invoke anywhere as <CrispChat /> or <CrispChat websiteId="..." />.
 */
export function CrispChat({ websiteId }) {
  const { lang } = useDirection();
  const theme = useAppStore((s) => s.theme);
  const mode = useAppStore((s) => s.mode);
  const resolvedId =
    websiteId || import.meta.env.VITE_CRISP_WEBSITE_ID || DEFAULT_CRISP_WEBSITE_ID;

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
