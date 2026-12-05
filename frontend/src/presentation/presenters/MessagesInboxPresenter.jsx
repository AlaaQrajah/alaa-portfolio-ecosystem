import { useMemo, useState } from 'react';
import { useAdminMutations, useMessages } from '../../core/index.js';
import { formatReadableDate, formatRelativeTime } from '../utils/formatDate.js';
import { useDirection } from './useDirection.js';
import MessagesInboxView from '../components/dashboard/MessagesInboxView.jsx';

export function MessagesInboxPresenter() {
  const { lang, t } = useDirection();
  const { data: messages = [], isLoading, error, refetch } = useMessages();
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
    <MessagesInboxView
      messages={visibleMessages}
      activeMessage={activeMessage}
      filterUnread={filterUnread}
      isLoading={isLoading}
      errorMessage={error?.message || ''}
      onRetry={() => refetch()}
      onToggleFilterUnread={setFilterUnread}
      onSelectMessage={setSelectedId}
      onToggleRead={handleToggleRead}
      onDeleteMessage={handleDelete}
      formatRelative={(d) => formatRelativeTime(d, lang)}
      formatReadable={(d) => formatReadableDate(d, lang)}
      labels={t.admin.messages}
      noDataText={t.admin.common.noData}
    />
  );
}

export default MessagesInboxPresenter;
