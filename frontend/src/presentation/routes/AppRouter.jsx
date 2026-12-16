import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AmbientBackdrop from '../components/theme/AmbientBackdrop.jsx';
import ThemeSwitcher from '../components/theme/ThemeSwitcher.jsx';
import ScrollProgress from '../components/layout/ScrollProgress.jsx';
import AuroraDivider from '../components/layout/AuroraDivider.jsx';
import CrispChat from '../components/common/CrispChat.jsx';
import {
  FloatingActionsPresenter,
  FooterPresenter,
  NavbarPresenter,
} from '../presenters/LayoutPresenters.jsx';
import {
  AboutPresenter,
  ContactPresenter,
  HeroPresenter,
  ProjectsPresenter,
  SkillsPresenter,
  TimelinePresenter,
} from '../presenters/PortfolioPresenters.jsx';

function PublicPortfolioPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgress />
      <NavbarPresenter />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <HeroPresenter />
        <AuroraDivider />
        <AboutPresenter />
        <AuroraDivider />
        <SkillsPresenter />
        <AuroraDivider />
        <TimelinePresenter />
        <AuroraDivider />
        <ProjectsPresenter />
        <AuroraDivider />
        <ContactPresenter />
      </main>
      <FooterPresenter />
      <FloatingActionsPresenter />
      <ThemeSwitcher />
      <CrispChat />
    </div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <AmbientBackdrop />
      <Routes>
        <Route path="/" element={<PublicPortfolioPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
