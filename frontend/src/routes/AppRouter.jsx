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
import AdminLogin from '../features/auth/AdminLogin';
import ProtectedRoute from '../features/auth/ProtectedRoute';
import DashboardHome from '../features/dashboard/DashboardHome';
import ProjectsCrud from '../features/dashboard/ProjectsCrud';
import SkillsCrud from '../features/dashboard/SkillsCrud';
import ExperienceCrud from '../features/dashboard/ExperienceCrud';
import MessagesInbox from '../features/dashboard/MessagesInbox';
import ProfileEditor from '../features/dashboard/ProfileEditor';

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
    </BrowserRouter>
  );
}

export default AppRouter;
