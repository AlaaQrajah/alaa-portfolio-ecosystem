import { Navigate, Outlet } from 'react-router-dom';
import { useAppStore, useMessages } from '../../core/index.js';
import { AdminSidebarPresenter } from './LayoutPresenters.jsx';

export function ProtectedRoutePresenter() {
  const token = useAppStore((s) => s.token);
  const { data: messages = [] } = useMessages();

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  const unreadCount = messages.filter((m) => !m.isRead).length;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <AdminSidebarPresenter unreadCount={unreadCount} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
        <div className="mx-auto max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default ProtectedRoutePresenter;
