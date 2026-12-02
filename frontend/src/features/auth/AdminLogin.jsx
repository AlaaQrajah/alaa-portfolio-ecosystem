import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { loginFormSchema } from '../../utils/zodSchemas';
import { authApi } from '../../api/authApi';
import { useAppStore } from '../../stores/useAppStore';
import { useDirection } from '../../hooks/useDirection';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import ThemeToggle from '../../components/layout/ThemeToggle';
import LanguageToggle from '../../components/layout/LanguageToggle';

export function AdminLogin() {
  const { t } = useDirection();
  const setAuth = useAppStore((s) => s.setAuth);
  const navigate = useNavigate();

  const isDev = import.meta.env.DEV;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: isDev ? 'alaaqaraja2004@gmail.com' : '',
      password: '',
    },
  });

  const loginMutation = useMutation({
    mutationFn: (creds) => authApi.login(creds),
    onSuccess: (res) => {
      const { token, user } = res.data;
      setAuth(token, user);
      toast.success(t.auth.loginSuccess);
      navigate('/admin', { replace: true });
    },
    onError: (err) => {
      toast.error(err?.message || t.auth.loginError);
    },
  });

  return (
    <div className="min-h-screen flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-cyan-500 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            <span>{t.auth.backToSite}</span>
          </Link>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>

        <Card className="p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/25">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {t.auth.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {t.auth.subtitle}
            </p>
          </div>

          <form
            onSubmit={handleSubmit((data) => loginMutation.mutate(data))}
            className="space-y-4"
            noValidate
          >
            <Input
              id="admin-email"
              type="email"
              label={t.auth.email}
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              id="admin-password"
              type="password"
              label={t.auth.password}
              placeholder="••••••••••"
              error={errors.password?.message}
              {...register('password')}
            />

            <Button
              type="submit"
              size="lg"
              className="w-full"
              isLoading={loginMutation.isPending}
            >
              <Lock className="h-4 w-4" />
              <span>
                {loginMutation.isPending ? t.auth.signingIn : t.auth.signIn}
              </span>
            </Button>
          </form>

          {isDev && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3.5 text-xs text-slate-600 dark:text-slate-400 space-y-1">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                {t.auth.demoHint}
              </p>
              <p dir="ltr" className="font-mono">
                Email: alaaqaraja2004@gmail.com
              </p>
              <p dir="ltr" className="font-mono">
                Pass: Admin@2026!
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default AdminLogin;
