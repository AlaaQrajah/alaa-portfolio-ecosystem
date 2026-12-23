import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  DEFAULT_THEME_ID,
  normalizeColorMode,
  normalizeThemeId,
} from '../entities/ThemeEntity.js';

/**
 * Standalone Admin Dashboard serializable store:
 * - Preserves JWT auth (`token`, `adminUser`) and language (`lang`).
 * - Supports Classic Dark/Light default + 10 Visual Art Direction themes in both Dark & Light modes.
 */
export const useAppStore = create(
  persist(
    (set) => ({
      theme: DEFAULT_THEME_ID,
      mode: 'dark',
      lang: 'en',
      token: null,
      adminUser: null,
      isThemeStudioOpen: false,

      setTheme: (theme) => set({ theme: normalizeThemeId(theme) }),
      setMode: (mode) => set({ mode: normalizeColorMode(mode) }),
      toggleMode: () =>
        set((state) => ({
          mode: state.mode === 'dark' ? 'light' : 'dark',
        })),
      toggleTheme: () =>
        set((state) => ({
          mode: state.mode === 'dark' ? 'light' : 'dark',
        })),
      resetAppearance: () => set({ theme: DEFAULT_THEME_ID, mode: 'dark' }),

      openThemeStudio: () => set({ isThemeStudioOpen: true }),
      closeThemeStudio: () => set({ isThemeStudioOpen: false }),
      toggleThemeStudio: () =>
        set((state) => ({ isThemeStudioOpen: !state.isThemeStudioOpen })),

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
        theme: normalizeThemeId(state.theme),
        mode: normalizeColorMode(state.mode),
        lang: state.lang,
        token: state.token,
        adminUser: state.adminUser,
      }),
      merge: (persistedState, currentState) => {
        const legacyMode =
          persistedState?.theme === 'light' || persistedState?.theme === 'dark'
            ? persistedState.theme
            : persistedState?.mode;
        return {
          ...currentState,
          ...persistedState,
          theme: normalizeThemeId(persistedState?.theme),
          mode: normalizeColorMode(legacyMode),
        };
      },
    }
  )
);

export default useAppStore;
