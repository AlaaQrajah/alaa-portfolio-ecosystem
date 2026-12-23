import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { queryClient } from '../adapters/queryClient.js';
import { useAppStore } from '../adapters/appStore.js';
import { CoreUseCasesContext } from '../adapters/CoreContext.js';
import { coreContainer } from './container.js';

export function AppProviders({ children }) {
  const mode = useAppStore((s) => s.mode);
  const lang = useAppStore((s) => s.lang);

  return (
    <CoreUseCasesContext.Provider value={coreContainer.useCases}>
      <QueryClientProvider client={queryClient}>
        {children}
        <Toaster
          theme={mode === 'light' ? 'light' : 'dark'}
          position={lang === 'ar' ? 'bottom-left' : 'bottom-right'}
          richColors
          closeButton
        />
      </QueryClientProvider>
    </CoreUseCasesContext.Provider>
  );
}

export default AppProviders;
