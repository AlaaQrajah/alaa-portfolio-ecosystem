import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  DEFAULT_THEME_ID,
  normalizeColorMode,
  normalizeThemeId,
} from '../entities/ThemeEntity.js';

/**
 * Public Portfolio UI store:
 * - `mode`: 'dark' | 'light' applies to whichever color theme is active (Default OR any of the 10 palettes).
 * - `theme`: 'default' (on initial load) OR any of the 10 Art Direction theme IDs.
 */
export const useAppStore = create(
  persist(
    (set) => ({
      theme: DEFAULT_THEME_ID,
      mode: 'dark',
      lang: 'en',
      isThemeStudioOpen: false,

      setTheme: (theme) => set({ theme: normalizeThemeId(theme) }),
      setMode: (mode) => set({ mode: normalizeColorMode(mode) }),
      toggleMode: () =>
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
    }),
    {
      name: 'alaa-portfolio-storage',
      partialize: (state) => ({
        theme: normalizeThemeId(state.theme),
        mode: normalizeColorMode(state.mode),
        lang: state.lang,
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
