import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Activity, ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { loginFormSchema } from '../../utils/zodSchemas.js';
import Badge from '../ui/Badge.jsx';
import Card from '../ui/Card.jsx';
import Input from '../ui/Input.jsx';
import Button from '../ui/Button.jsx';
import ThemeToggle from '../layout/ThemeToggle.jsx';
import LanguageToggle from '../layout/LanguageToggle.jsx';

export function AdminLoginView({
  isDev,
  defaultEmail,
  portfolioUrl,
  onSubmitLogin,
  isSubmitting,
  health,
  apiUrl,
  labels,
  theme,
  onToggleTheme,
  lang,
  onToggleLang,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: defaultEmail,
      password: '',
    },
  });

  const apiOnline = health?.status === 'healthy';
  const dbOnline = health?.database === 'connected';

  return (
    <div className="min-h-screen flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          {portfolioUrl ? (
            <a
              href={portfolioUrl}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-cyan-500 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              <span>{labels.backToSite}</span>
            </a>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-2">
            <LanguageToggle lang={lang} onToggle={onToggleLang} />
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>

        <Card className="p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/25">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {labels.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {labels.subtitle}
            </p>
            <div className="pt-1 flex flex-wrap justify-center gap-2">
              <Badge variant={apiOnline ? 'emerald' : 'rose'}>
                <Activity className="h-3 w-3" />
                API: {apiOnline ? 'Online' : 'Offline'}
              </Badge>
              <Badge variant={dbOnline ? 'cyan' : 'amber'}>
                DB: {health?.database || 'offline'}
              </Badge>
            </div>
            {!apiOnline && (
              <p dir="ltr" className="text-[11px] font-mono text-rose-500 dark:text-rose-400">
                Target API unreachable: {apiUrl}
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit(onSubmitLogin)} className="space-y-4" noValidate>
            <Input
              id="admin-email"
              type="email"
              label={labels.email}
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              id="admin-password"
              type="password"
              label={labels.password}
              placeholder="••••••••••"
              error={errors.password?.message}
              {...register('password')}
            />

            <Button type="submit" size="lg" className="w-full" isLoading={isSubmitting}>
              <Lock className="h-4 w-4" />
              <span>{isSubmitting ? labels.signingIn : labels.signIn}</span>
            </Button>
          </form>

          {isDev && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3.5 text-xs text-slate-600 dark:text-slate-400 space-y-1">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                {labels.demoHint}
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

export default AdminLoginView;
