import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Activity, ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { loginFormSchema } from '../../utils/zodSchemas.js';
import Badge from '../ui/Badge.jsx';
import Input from '../ui/Input.jsx';
import ThemeToggle from '../layout/ThemeToggle.jsx';
import LanguageToggle from '../layout/LanguageToggle.jsx';
import { SidebarThemeTrigger } from '../theme/ThemeSwitcher.jsx';
import Spotlight from '../ui/effects/Spotlight.jsx';
import HeroHighlight from '../ui/effects/HeroHighlight.jsx';
import MovingBorderContainer, { MagicButton } from '../ui/effects/MovingBorder.jsx';

export function AdminLoginView({
  isDev,
  defaultEmail,
  portfolioUrl,
  onSubmitLogin,
  isSubmitting,
  health,
  apiUrl,
  labels,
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
    <div className="relative min-h-screen flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-8 overflow-x-clip">
      <Spotlight className="-top-40 -start-10 md:start-20" opacity={0.22} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 mx-auto w-full max-w-md space-y-6"
      >
        <div className="flex items-center justify-between">
          {portfolioUrl ? (
            <a
              href={portfolioUrl}
              style={{ color: 'var(--text-secondary)' }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:brightness-125 theme-transition"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              <span>{labels.backToSite}</span>
            </a>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-2">
            <LanguageToggle lang={lang} onToggle={onToggleLang} />
            <ThemeToggle />
            <SidebarThemeTrigger />
          </div>
        </div>

        <MovingBorderContainer duration={4800} className="p-8 space-y-6">
          <div className="text-center space-y-2">
            <div
              className="mx-auto flex h-14 w-14 items-center justify-center shadow-lg theme-transition"
              style={{
                borderRadius: 'var(--radius-card)',
                background: 'var(--btn-bg)',
                color: 'var(--btn-text)',
                boxShadow: '0 10px 24px -8px var(--ambient-glow-color)',
              }}
            >
              <ShieldCheck className="h-7 w-7" />
            </div>
            <HeroHighlight>
              <h1 className="font-heading text-2xl font-extrabold gradient-text">
                {labels.title}
              </h1>
            </HeroHighlight>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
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
              <p dir="ltr" className="text-[11px] font-mono text-rose-400">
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

            <MagicButton type="submit" isLoading={isSubmitting} className="w-full">
              <Lock className="h-4 w-4" />
              <span>{isSubmitting ? labels.signingIn : labels.signIn}</span>
            </MagicButton>
          </form>

          {isDev && (
            <div className="theme-surface-soft p-3.5 text-xs space-y-1" style={{ color: 'var(--text-secondary)' }}>
              <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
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
        </MovingBorderContainer>
      </motion.div>
    </div>
  );
}

export default AdminLoginView;
