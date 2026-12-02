import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Copy, Github, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useDirection } from '../../hooks/useDirection';
import { useProfile } from '../../hooks/usePortfolioData';
import { buildWhatsAppUrl, pickLocalized } from '../../lib/utils';
import { contactFormSchema } from '../../utils/zodSchemas';
import { messagesApi } from '../../api/messagesApi';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';

export function ContactSection() {
  const { lang, t } = useDirection();
  const { data: profile } = useProfile();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: '', email: '', subject: '', message: '' },
  });

  const sendMutation = useMutation({
    mutationFn: (payload) => messagesApi.send(payload),
    onSuccess: () => {
      toast.success(t.contact.form.success);
      reset();
    },
    onError: () => {
      toast.error(t.contact.form.error);
    },
  });

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(t.contact.copySuccess);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const contactCards = [
    {
      label: t.contact.emailLabel,
      value: profile?.email || 'alaaqaraja2004@gmail.com',
      href: `mailto:${profile?.email || 'alaaqaraja2004@gmail.com'}`,
      icon: Mail,
      copyable: true,
    },
    {
      label: t.contact.phoneLabel,
      value: profile?.phone || '+31616671557',
      href: buildWhatsAppUrl(profile?.phone || '+31616671557'),
      icon: Phone,
      copyable: true,
    },
    {
      label: t.contact.locationLabel,
      value: pickLocalized(profile?.location, lang),
      icon: MapPin,
      copyable: false,
    },
    {
      label: t.contact.githubLabel,
      value: 'github.com/AlaaQrajah',
      href: profile?.github || 'https://github.com/AlaaQrajah',
      icon: Github,
      copyable: false,
    },
  ];

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl space-y-2">
        <Badge variant="indigo">{t.contact.eyebrow}</Badge>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          {t.contact.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          {t.contact.subtitle}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct Channels */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {t.contact.infoTitle}
          </h3>
          {contactCards.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.label} hoverable className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                        aria-label={item.label}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/20 transition-colors"
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                        <Icon className="h-5 w-5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                          dir="ltr"
                          className="block truncate text-sm font-bold text-slate-900 dark:text-white hover:text-cyan-500 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                  {item.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.value)}
                      aria-label="Copy"
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cyan-500 transition-colors cursor-pointer"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Contact Form */}
        <Card className="lg:col-span-7">
          <form
            onSubmit={handleSubmit((data) => sendMutation.mutate(data))}
            className="space-y-4"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="contact-name"
                label={t.contact.form.name}
                placeholder={t.contact.form.namePlaceholder}
                error={errors.name?.message}
                {...register('name')}
              />
              <Input
                id="contact-email"
                type="email"
                label={t.contact.form.email}
                placeholder={t.contact.form.emailPlaceholder}
                error={errors.email?.message}
                {...register('email')}
              />
            </div>

            <Input
              id="contact-subject"
              label={t.contact.form.subject}
              placeholder={t.contact.form.subjectPlaceholder}
              error={errors.subject?.message}
              {...register('subject')}
            />

            <Textarea
              id="contact-message"
              rows={5}
              label={t.contact.form.message}
              placeholder={t.contact.form.messagePlaceholder}
              error={errors.message?.message}
              {...register('message')}
            />

            <Button
              type="submit"
              size="lg"
              className="w-full sm:w-auto"
              isLoading={sendMutation.isPending}
            >
              <Send className="h-4 w-4" />
              <span>
                {sendMutation.isPending ? t.contact.form.sending : t.contact.form.submit}
              </span>
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
}

export default ContactSection;
