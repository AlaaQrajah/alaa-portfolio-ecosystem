import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AmbientBackdrop from '../components/theme/AmbientBackdrop.jsx';
import ThemeSwitcher from '../components/theme/ThemeSwitcher.jsx';
import Skeleton from '../components/ui/Skeleton.jsx';

const AdminLoginPresenter = lazy(() => import('../presenters/AdminLoginPresenter.jsx'));
const ProtectedRoutePresenter = lazy(() => import('../presenters/ProtectedRoutePresenter.jsx'));
const DashboardHomePresenter = lazy(() => import('../presenters/DashboardHomePresenter.jsx'));
const ProjectsCrudPresenter = lazy(() => import('../presenters/ProjectsCrudPresenter.jsx'));
const SkillsCrudPresenter = lazy(() => import('../presenters/SkillsCrudPresenter.jsx'));
const ExperienceCrudPresenter = lazy(() => import('../presenters/ExperienceCrudPresenter.jsx'));
const MessagesInboxPresenter = lazy(() => import('../presenters/MessagesInboxPresenter.jsx'));
const ProfileEditorPresenter = lazy(() => import('../presenters/ProfileEditorPresenter.jsx'));

function RouteSkeletonLoader() {
  return (
    <div className="min-h-screen p-6 sm:p-10 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-10 w-32" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-28 w-full" />
      </div>
      <div className="grid gap-6 lg:grid-cols-12">
        <Skeleton className="h-72 lg:col-span-8" />
        <Skeleton className="h-72 lg:col-span-4" />
      </div>
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <AmbientBackdrop />
      <Suspense fallback={<RouteSkeletonLoader />}>
        <Routes>
          <Route path="/login" element={<AdminLoginPresenter />} />
          <Route path="/" element={<ProtectedRoutePresenter />}>
            <Route index element={<DashboardHomePresenter />} />
            <Route path="projects" element={<ProjectsCrudPresenter />} />
            <Route path="skills" element={<SkillsCrudPresenter />} />
            <Route path="experience" element={<ExperienceCrudPresenter />} />
            <Route path="messages" element={<MessagesInboxPresenter />} />
            <Route path="profile" element={<ProfileEditorPresenter />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <ThemeSwitcher />
    </BrowserRouter>
  );
}

export default AppRouter;
