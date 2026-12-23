import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore, useMessages } from '../../core/index.js';
import { AdminSidebarPresenter } from './LayoutPresenters.jsx';

export function ProtectedRoutePresenter() {
  const token = useAppStore((s) => s.token);
  const { data: messages = [] } = useMessages();
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const unreadCount = messages.filter((m) => !m.isRead).length;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <AdminSidebarPresenter unreadCount={unreadCount} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-6xl"
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}

export default ProtectedRoutePresenter;
