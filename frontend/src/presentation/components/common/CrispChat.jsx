import { useEffect } from 'react';
import {
  DEFAULT_CRISP_WEBSITE_ID,
  initCrispChat,
  openCrispChat,
  closeCrispChat,
  setCrispLocale,
} from '../../../core/index.js';
import { useDirection } from '../../presenters/useDirection.js';

/**
 * Reusable Common Crisp Live Chat Widget Component.
 * Invoke anywhere as <CrispChat /> or <CrispChat websiteId="..." />.
 */
export function CrispChat({ websiteId }) {
  const { lang } = useDirection();
  const resolvedId =
    websiteId || import.meta.env.VITE_CRISP_WEBSITE_ID || DEFAULT_CRISP_WEBSITE_ID;

  useEffect(() => {
    initCrispChat(resolvedId, lang);
  }, [resolvedId]);

  useEffect(() => {
    setCrispLocale(lang);
  }, [lang]);

  return null;
}

export { openCrispChat, closeCrispChat };
export default CrispChat;
