import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Copy, Github, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { contactFormSchema } from '../../utils/zodSchemas.js';
import Badge from '../ui/Badge.jsx';
import Card from '../ui/Card.jsx';
import Input from '../ui/Input.jsx';
import Textarea from '../ui/Textarea.jsx';
import Button from '../ui/Button.jsx';

const channelIconMap = {
  email: Mail,
  phone: Phone,
  location: MapPin,
  github: Github,
};

export function ContactView({
  contactCards = [],
  onCopy,
  onOpenLiveChat,
  onSubmitMessage,
  isSubmitting,
  labels,
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: '', email: '', subject: '', message: '', website: '' },
  });

  const handleFormSubmit = async (values) => {
    const succeeded = await onSubmitMessage(values);
    if (succeeded) reset();
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl space-y-2">
        <Badge variant="indigo">{labels.eyebrow}</Badge>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          {labels.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          {labels.subtitle}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {labels.infoTitle}
          </h3>
          {contactCards.map((item) => {
            const Icon = channelIconMap[item.kind] || Mail;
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
                      onClick={() => onCopy(item.value)}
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

          {onOpenLiveChat && (
            <Card className="p-4 border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 via-transparent to-indigo-500/10">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {labels.liveChatTitle}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {labels.liveChatSub}
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  onClick={onOpenLiveChat}
                  className="shrink-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{labels.liveChatBtn}</span>
                </Button>
              </div>
            </Card>
          )}
        </div>

        <Card className="lg:col-span-7">
          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4" noValidate>
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              {...register('website')}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="contact-name"
                label={labels.form.name}
                placeholder={labels.form.namePlaceholder}
                error={errors.name?.message}
                {...register('name')}
              />
              <Input
                id="contact-email"
                type="email"
                label={labels.form.email}
                placeholder={labels.form.emailPlaceholder}
                error={errors.email?.message}
                {...register('email')}
              />
            </div>

            <Input
              id="contact-subject"
              label={labels.form.subject}
              placeholder={labels.form.subjectPlaceholder}
              error={errors.subject?.message}
              {...register('subject')}
            />

            <Textarea
              id="contact-message"
              rows={5}
              label={labels.form.message}
              placeholder={labels.form.messagePlaceholder}
              error={errors.message?.message}
              {...register('message')}
            />

            <Button
              type="submit"
              size="lg"
              className="w-full sm:w-auto"
              isLoading={isSubmitting}
            >
              <Send className="h-4 w-4" />
              <span>{isSubmitting ? labels.form.sending : labels.form.submit}</span>
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
}

export default ContactView;
