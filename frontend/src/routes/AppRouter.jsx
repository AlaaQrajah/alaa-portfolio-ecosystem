import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AnimatedBackground from '../components/layout/AnimatedBackground';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroSection from '../features/portfolio/HeroSection';
import AboutBento from '../features/portfolio/AboutBento';
import SkillsSection from '../features/portfolio/SkillsSection';
import TimelineSection from '../features/portfolio/TimelineSection';
import ProjectsGallery from '../features/portfolio/ProjectsGallery';
import ContactSection from '../features/portfolio/ContactSection';

const AdminLogin = lazy(() => import('../features/auth/AdminLogin'));
const ProtectedRoute = lazy(() => import('../features/auth/ProtectedRoute'));
const DashboardHome = lazy(() => import('../features/dashboard/DashboardHome'));
const ProjectsCrud = lazy(() => import('../features/dashboard/ProjectsCrud'));
const SkillsCrud = lazy(() => import('../features/dashboard/SkillsCrud'));
const ExperienceCrud = lazy(() => import('../features/dashboard/ExperienceCrud'));
const MessagesInbox = lazy(() => import('../features/dashboard/MessagesInbox'));
const ProfileEditor = lazy(() => import('../features/dashboard/ProfileEditor'));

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
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutBento />
        <SkillsSection />
        <TimelineSection />
        <ProjectsGallery />
        <ContactSection />
      </main>
      <Footer />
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
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedRoute />}>
            <Route index element={<DashboardHome />} />
            <Route path="projects" element={<ProjectsCrud />} />
            <Route path="skills" element={<SkillsCrud />} />
            <Route path="experience" element={<ExperienceCrud />} />
            <Route path="messages" element={<MessagesInbox />} />
            <Route path="profile" element={<ProfileEditor />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default AppRouter;
