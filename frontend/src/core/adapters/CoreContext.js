import { createContext, useContext } from 'react';

export const CoreUseCasesContext = createContext(null);

export function useCoreUseCases() {
  const ctx = useContext(CoreUseCasesContext);
  if (!ctx) {
    throw new Error('useCoreUseCases must be used inside CoreUseCasesContext.Provider');
  }
  return ctx;
}
