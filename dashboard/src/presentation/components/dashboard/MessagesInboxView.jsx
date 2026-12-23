import { AlertCircle, CheckCheck, Mail, MailOpen, RefreshCw, Trash2 } from 'lucide-react';
import { cn } from '../../lib/utils.js';
import Card from '../ui/Card.jsx';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';

export function MessagesInboxView({
  messages = [],
  activeMessage,
  filterUnread,
  isLoading,
  errorMessage,
  onRetry,
  onToggleFilterUnread,
  onSelectMessage,
  onToggleRead,
  onDeleteMessage,
  formatRelative,
  formatReadable,
  labels,
  noDataText,
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-extrabold gradient-text">
            {labels.title}
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {labels.subtitle}
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant={!filterUnread ? 'primary' : 'secondary'}
            onClick={() => onToggleFilterUnread(false)}
          >
            {labels.allMessages}
          </Button>
          <Button
            size="sm"
            variant={filterUnread ? 'primary' : 'secondary'}
            onClick={() => onToggleFilterUnread(true)}
          >
            {labels.unreadOnly}
          </Button>
        </div>
      </div>

      {errorMessage && (
        <Card className="border-rose-500/30 bg-rose-500/5 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm text-rose-600 dark:text-rose-400">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <Button size="sm" variant="secondary" onClick={onRetry}>
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Retry</span>
          </Button>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5 p-3 space-y-2 max-h-[540px] overflow-y-auto">
          {isLoading ? (
            <p className="py-12 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
              Loading messages...
            </p>
          ) : messages.length === 0 ? (
            <p className="py-12 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
              {noDataText}
            </p>
          ) : (
            messages.map((msg) => {
              const isSelected = activeMessage?._id === msg._id;
              return (
                <button
                  key={msg._id}
                  type="button"
                  onClick={() => onSelectMessage(msg._id)}
                  style={{
                    borderRadius: 'var(--radius-button)',
                    borderColor: isSelected ? 'var(--accent-primary)' : 'transparent',
                    backgroundColor: isSelected
                      ? 'color-mix(in srgb, var(--accent-primary) 16%, transparent)'
                      : 'transparent',
                  }}
                  className={cn(
                    'w-full text-start border p-3.5 theme-transition hover:bg-white/[0.04] cursor-pointer'
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-bold text-sm truncate"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {msg.name}
                    </span>
                    {!msg.isRead && (
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--accent-secondary)' }}
                      />
                    )}
                  </div>
                  <p
                    className="mt-1 text-xs font-semibold truncate"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    {msg.subject}
                  </p>
                  <p className="mt-1 text-xs opacity-80" style={{ color: 'var(--text-secondary)' }}>
                    {formatRelative(msg.createdAt)}
                  </p>
                </button>
              );
            })
          )}
        </Card>

        <Card className="lg:col-span-7 flex flex-col justify-between min-h-[340px]">
          {!activeMessage ? (
            <div
              className="flex flex-1 flex-col items-center justify-center text-center py-12 opacity-75"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Mail className="h-10 w-10 mb-3 opacity-50" />
              <p className="text-sm">{labels.selectPrompt}</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div
                className="flex flex-wrap items-start justify-between gap-4 border-b pb-4"
                style={{ borderColor: 'var(--card-border)' }}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h2
                      className="font-heading text-xl font-bold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {activeMessage.subject}
                    </h2>
                    <Badge variant={activeMessage.isRead ? 'default' : 'cyan'}>
                      {activeMessage.isRead ? 'Read' : 'New'}
                    </Badge>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {activeMessage.name} &bull;{' '}
                    <a
                      href={`mailto:${activeMessage.email}`}
                      dir="ltr"
                      style={{ color: 'var(--accent-secondary)' }}
                      className="hover:underline"
                    >
                      {activeMessage.email}
                    </a>
                  </p>
                  <p className="text-xs opacity-75" style={{ color: 'var(--text-secondary)' }}>
                    {formatReadable(activeMessage.createdAt)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => onToggleRead(activeMessage)}
                  >
                    {activeMessage.isRead ? (
                      <>
                        <MailOpen className="h-3.5 w-3.5" />
                        <span>{labels.markUnread}</span>
                      </>
                    ) : (
                      <>
                        <CheckCheck className="h-3.5 w-3.5 text-emerald-500" />
                        <span>{labels.markRead}</span>
                      </>
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => onDeleteMessage(activeMessage)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              <div
                className="theme-surface-soft p-5 text-sm sm:text-base leading-relaxed whitespace-pre-wrap"
                style={{ color: 'var(--text-primary)' }}
              >
                {activeMessage.message}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default MessagesInboxView;
