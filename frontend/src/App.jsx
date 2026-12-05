import { AppProviders } from './core/index.js';
import AppRouter from './presentation/routes/AppRouter.jsx';

export function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
}

export default App;
