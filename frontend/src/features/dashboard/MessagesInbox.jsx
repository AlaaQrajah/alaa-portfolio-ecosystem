import { useMemo, useState } from 'react';
import { CheckCheck, Mail, MailOpen, Trash2 } from 'lucide-react';
import { useDirection } from '../../hooks/useDirection';
import { useMessages } from '../../hooks/usePortfolioData';
import { useAdminMutations } from '../../hooks/useAdminMutations';
import { formatRelativeTime, formatReadableDate } from '../../utils/formatDate';
import { cn } from '../../lib/utils';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

export function MessagesInbox() {
  const { lang, t } = useDirection();
  const { data: messages = [] } = useMessages();
  const { toggleMessageRead, deleteMessage } = useAdminMutations();
  const [filterUnread, setFilterUnread] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const visibleMessages = useMemo(() => {
    if (!filterUnread) return messages;
    return messages.filter((m) => !m.isRead);
  }, [messages, filterUnread]);

  const activeMessage =
    visibleMessages.find((m) => m._id === selectedId) || visibleMessages[0] || null;

  const handleToggleRead = (msg) => {
    toggleMessageRead.mutate({ id: msg._id, isRead: !msg.isRead });
  };

  const handleDelete = (msg) => {
    if (window.confirm(t.admin.common.confirmDelete)) {
      deleteMessage.mutate(msg._id);
      if (selectedId === msg._id) setSelectedId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t.admin.messages.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.admin.messages.subtitle}
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant={!filterUnread ? 'primary' : 'secondary'}
            onClick={() => setFilterUnread(false)}
          >
            {t.admin.messages.allMessages}
          </Button>
          <Button
            size="sm"
            variant={filterUnread ? 'primary' : 'secondary'}
            onClick={() => setFilterUnread(true)}
          >
            {t.admin.messages.unreadOnly}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* List */}
        <Card className="lg:col-span-5 p-3 space-y-2 max-h-[540px] overflow-y-auto">
          {visibleMessages.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-500">
              {t.admin.common.noData}
            </p>
          ) : (
            visibleMessages.map((msg) => {
              const isSelected = activeMessage?._id === msg._id;
              return (
                <button
                  key={msg._id}
                  type="button"
                  onClick={() => setSelectedId(msg._id)}
                  className={cn(
                    'w-full text-start rounded-xl border p-3.5 transition-all cursor-pointer',
                    isSelected
                      ? 'border-cyan-500/50 bg-cyan-500/10'
                      : 'border-transparent hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-slate-900 dark:text-white truncate">
                      {msg.name}
                    </span>
                    {!msg.isRead && (
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-500" />
                    )}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-cyan-600 dark:text-cyan-400 truncate">
                    {msg.subject}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {formatRelativeTime(msg.createdAt, lang)}
                  </p>
                </button>
              );
            })
          )}
        </Card>

        {/* Detail Viewer */}
        <Card className="lg:col-span-7 flex flex-col justify-between min-h-[340px]">
          {!activeMessage ? (
            <div className="flex flex-1 flex-col items-center justify-center text-center text-slate-400 py-12">
              <Mail className="h-10 w-10 mb-3 opacity-50" />
              <p className="text-sm">{t.admin.messages.selectPrompt}</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      {activeMessage.subject}
                    </h2>
                    <Badge variant={activeMessage.isRead ? 'default' : 'cyan'}>
                      {activeMessage.isRead ? 'Read' : 'New'}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {activeMessage.name} &bull;{' '}
                    <a
                      href={`mailto:${activeMessage.email}`}
                      dir="ltr"
                      className="text-cyan-600 dark:text-cyan-400 hover:underline"
                    >
                      {activeMessage.email}
                    </a>
                  </p>
                  <p className="text-xs text-slate-400">
                    {formatReadableDate(activeMessage.createdAt, lang)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleToggleRead(activeMessage)}
                  >
                    {activeMessage.isRead ? (
                      <>
                        <MailOpen className="h-3.5 w-3.5" />
                        <span>{t.admin.messages.markUnread}</span>
                      </>
                    ) : (
                      <>
                        <CheckCheck className="h-3.5 w-3.5 text-emerald-500" />
                        <span>{t.admin.messages.markRead}</span>
                      </>
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(activeMessage)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200 whitespace-pre-wrap">
                {activeMessage.message}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default MessagesInbox;
