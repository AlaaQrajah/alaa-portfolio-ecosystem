import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AnimatedBackground from '../components/layout/AnimatedBackground.jsx';
import { FooterPresenter, NavbarPresenter } from '../presenters/LayoutPresenters.jsx';
import {
  AboutPresenter,
  ContactPresenter,
  HeroPresenter,
  ProjectsPresenter,
  SkillsPresenter,
  TimelinePresenter,
} from '../presenters/PortfolioPresenters.jsx';

const AdminLoginPresenter = lazy(() => import('../presenters/AdminLoginPresenter.jsx'));
const ProtectedRoutePresenter = lazy(() => import('../presenters/ProtectedRoutePresenter.jsx'));
const DashboardHomePresenter = lazy(() => import('../presenters/DashboardHomePresenter.jsx'));
const ProjectsCrudPresenter = lazy(() => import('../presenters/ProjectsCrudPresenter.jsx'));
const SkillsCrudPresenter = lazy(() => import('../presenters/SkillsCrudPresenter.jsx'));
const ExperienceCrudPresenter = lazy(() => import('../presenters/ExperienceCrudPresenter.jsx'));
const MessagesInboxPresenter = lazy(() => import('../presenters/MessagesInboxPresenter.jsx'));
const ProfileEditorPresenter = lazy(() => import('../presenters/ProfileEditorPresenter.jsx'));

function RouteLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent" />
    </div>
  );
}

function PublicPortfolioPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavbarPresenter />
      <main className="flex-1">
        <HeroPresenter />
        <AboutPresenter />
        <SkillsPresenter />
        <TimelinePresenter />
        <ProjectsPresenter />
        <ContactPresenter />
      </main>
      <FooterPresenter />
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <AnimatedBackground />
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route path="/" element={<PublicPortfolioPage />} />
          <Route path="/admin/login" element={<AdminLoginPresenter />} />
          <Route path="/admin" element={<ProtectedRoutePresenter />}>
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
    </BrowserRouter>
  );
}

export default AppRouter;
