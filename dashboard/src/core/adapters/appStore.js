import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Standalone Admin Dashboard serializable store.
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
      name: 'alaa-dashboard-storage',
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
