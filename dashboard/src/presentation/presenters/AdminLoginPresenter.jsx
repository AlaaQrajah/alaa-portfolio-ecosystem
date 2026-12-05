import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAdminLogin, useAppStore, useHealth } from '../../core/index.js';
import { useDirection } from './useDirection.js';
import AdminLoginView from '../components/dashboard/AdminLoginView.jsx';

export function AdminLoginPresenter() {
  const { lang, t, toggleLang } = useDirection();
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const loginMutation = useAdminLogin();
  const { data: health } = useHealth();
  const navigate = useNavigate();
  const isDev = import.meta.env.DEV;
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const portfolioUrl =
    import.meta.env.VITE_PORTFOLIO_URL ||
    (import.meta.env.DEV ? 'http://localhost:5173' : '');

  const handleLogin = async (creds) => {
    try {
      await loginMutation.mutateAsync(creds);
      toast.success(t.auth.loginSuccess);
      navigate('/', { replace: true });
    } catch (err) {
      toast.error(err?.message || t.auth.loginError);
    }
  };

  return (
    <AdminLoginView
      isDev={isDev}
      defaultEmail={isDev ? 'alaaqaraja2004@gmail.com' : ''}
      portfolioUrl={portfolioUrl}
      onSubmitLogin={handleLogin}
      isSubmitting={loginMutation.isPending}
      health={health}
      apiUrl={apiUrl}
      labels={t.auth}
      theme={theme}
      onToggleTheme={toggleTheme}
      lang={lang}
      onToggleLang={toggleLang}
    />
  );
}

export default AdminLoginPresenter;
