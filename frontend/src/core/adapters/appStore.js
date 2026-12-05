import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Public Portfolio UI store (theme and language only; zero admin auth state).
 */
export const useAppStore = create(
  persist(
    (set) => ({
      theme: 'dark',
      lang: 'en',

      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'dark' ? 'light' : 'dark',
        })),

      setLang: (lang) => set({ lang }),
      toggleLang: () =>
        set((state) => ({
          lang: state.lang === 'en' ? 'ar' : 'en',
        })),
    }),
    {
      name: 'alaa-portfolio-storage',
      partialize: (state) => ({
        theme: state.theme,
        lang: state.lang,
      }),
    }
  )
);

export default useAppStore;
