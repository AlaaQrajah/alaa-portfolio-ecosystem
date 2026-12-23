import { AppProviders } from './core/index.js';
import ThemeProvider from './presentation/components/theme/ThemeProvider.jsx';
import AppRouter from './presentation/routes/AppRouter.jsx';

export function App() {
  return (
    <AppProviders>
      <ThemeProvider>
        <AppRouter />
      </ThemeProvider>
    </AppProviders>
  );
}

export default App;
