import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Stores plain serializable UI/auth DTO state only (never domain class instances).
 */
export const useAppStore = create(
  persist(
    (set) => ({
      theme: 'dark',
      lang: 'en',
      token: null,
      adminUser: null,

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

      setAuth: (token, adminUser) => set({ token, adminUser }),
      logout: () => set({ token: null, adminUser: null }),
    }),
    {
      name: 'alaa-portfolio-storage',
      partialize: (state) => ({
        theme: state.theme,
        lang: state.lang,
        token: state.token,
        adminUser: state.adminUser,
      }),
    }
  )
);

export default useAppStore;
