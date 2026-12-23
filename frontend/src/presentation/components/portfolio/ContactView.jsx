import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Copy, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons.jsx';
import { contactFormSchema } from '../../utils/zodSchemas.js';
import Badge from '../ui/Badge.jsx';
import Card from '../ui/Card.jsx';
import Input from '../ui/Input.jsx';
import Textarea from '../ui/Textarea.jsx';
import Button from '../ui/Button.jsx';
import ConfettiBurst from '../ui/effects/ConfettiBurst.jsx';
import { MagicButton } from '../ui/effects/MovingBorder.jsx';

const channelIconMap = {
  email: Mail,
  phone: Phone,
  location: MapPin,
  github: GithubIcon,
  linkedin: LinkedinIcon,
};

export function ContactView({
  contactCards = [],
  onCopy,
  onOpenLiveChat,
  onSubmitMessage,
  isSubmitting,
  labels,
}) {
  const [confettiKey, setConfettiKey] = useState(0);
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

  const handleCopyValue = (val) => {
    setConfettiKey((k) => k + 1);
    onCopy(val);
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl 2xl:max-w-[1400px] px-4 py-16 sm:py-20 sm:px-6 lg:px-8"
    >
      <ConfettiBurst triggerKey={confettiKey} />
      <div className="mb-10 max-w-2xl space-y-2">
        <Badge variant="indigo">{labels.eyebrow}</Badge>
        <h2
          className="font-heading text-2xl xs:text-3xl font-extrabold sm:text-4xl"
          style={{ color: 'var(--text-primary)' }}
        >
          {labels.title}
        </h2>
        <p className="text-sm sm:text-base opacity-90" style={{ color: 'var(--text-secondary)' }}>
          {labels.subtitle}
        </p>
      </div>

      <div className="grid gap-6 lg:gap-8 grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-heading text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            {labels.infoTitle}
          </h3>
          <div className="grid gap-4 grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-1">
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
                        style={{
                          borderRadius: 'var(--radius-button)',
                          backgroundColor:
                            'color-mix(in srgb, var(--accent-primary) 20%, transparent)',
                          color: 'var(--accent-secondary)',
                        }}
                        className="flex h-11 w-11 shrink-0 items-center justify-center hover:brightness-125 theme-transition"
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    ) : (
                      <div
                        style={{
                          borderRadius: 'var(--radius-button)',
                          backgroundColor:
                            'color-mix(in srgb, var(--accent-primary) 20%, transparent)',
                          color: 'var(--accent-secondary)',
                        }}
                        className="flex h-11 w-11 shrink-0 items-center justify-center"
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-medium opacity-80" style={{ color: 'var(--text-secondary)' }}>
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                          dir="ltr"
                          style={{ color: 'var(--text-primary)' }}
                          className="block truncate text-sm font-bold hover:brightness-125 theme-transition"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="truncate text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                  {item.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopyValue(item.value)}
                      aria-label="Copy"
                      style={{
                        borderRadius: 'var(--radius-button)',
                        color: 'var(--text-secondary)',
                      }}
                      className="p-2 hover:brightness-125 theme-transition cursor-pointer"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  )}
                  </div>
                </Card>
              );
            })}
          </div>

          {onOpenLiveChat && (
            <Card
              className="p-4"
              style={{
                borderColor: 'var(--accent-primary)',
                background:
                  'linear-gradient(135deg, color-mix(in srgb, var(--accent-primary) 16%, transparent), color-mix(in srgb, var(--bg-surface) 38%, transparent))',
              }}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="font-heading text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                    {labels.liveChatTitle}
                  </p>
                  <p className="text-xs opacity-90" style={{ color: 'var(--text-secondary)' }}>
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
            <div className="grid gap-4 grid-cols-1 xs:grid-cols-2">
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

            <MagicButton
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              <Send className="h-4 w-4" />
              <span>{isSubmitting ? labels.form.sending : labels.form.submit}</span>
            </MagicButton>
          </form>
        </Card>
      </div>
    </section>
  );
}

export default ContactView;
