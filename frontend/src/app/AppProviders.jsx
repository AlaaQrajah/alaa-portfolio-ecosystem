import { useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { queryClient } from '../lib/queryClient';
import { useAppStore } from '../stores/useAppStore';

export function AppProviders({ children }) {
  const theme = useAppStore((s) => s.theme);
  const lang = useAppStore((s) => s.lang);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    const isRtl = lang === 'ar';
    root.setAttribute('lang', lang);
    root.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.title = isRtl
      ? 'علاء قراجة | مطور واجهات أمامية وطالب هندسة معلوماتية'
      : 'Alaa Qrajah | Front-End Developer & Informatics Engineer';
  }, [lang]);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster
        theme={theme}
        position={lang === 'ar' ? 'bottom-left' : 'bottom-right'}
        richColors
        closeButton
      />
    </QueryClientProvider>
  );
}

export default AppProviders;
