import { useMemo } from 'react';
import {
  computeTopSkills,
  countSkillsByCategory,
  useAdminMutations,
  useExperience,
  useHealth,
  useMessages,
  useProjects,
  useSkills,
} from '../../core/index.js';
import { useDirection } from './useDirection.js';
import DashboardOverviewView from '../components/dashboard/DashboardOverviewView.jsx';

export function DashboardHomePresenter() {
  const { t } = useDirection();
  const { data: projects = [] } = useProjects();
  const { data: skills = [] } = useSkills();
  const { data: experiences = [] } = useExperience();
  const { data: messages = [] } = useMessages();
  const { data: health } = useHealth();
  const { seedDatabase } = useAdminMutations();

  const unreadCount = useMemo(
    () => messages.filter((m) => !m.isRead).length,
    [messages]
  );

  const topSkillsData = useMemo(
    () =>
      computeTopSkills(skills, 7).map((s) => ({
        name: s.name,
        proficiency: s.proficiency,
      })),
    [skills]
  );

  const categoryData = useMemo(() => {
    const counts = countSkillsByCategory(skills);
    return [
      { name: 'Frontend', value: counts.frontend },
      { name: 'Backend', value: counts.backend },
      { name: 'Tools', value: counts.tools },
    ];
  }, [skills]);

  const kpis = [
    { label: t.admin.overview.kpis.projects, value: projects.length },
    { label: t.admin.overview.kpis.skills, value: skills.length },
    { label: t.admin.overview.kpis.experience, value: experiences.length },
    { label: t.admin.overview.kpis.unread, value: unreadCount },
  ];

  const isHealthy = health?.status === 'healthy' && health?.database === 'connected';

  return (
    <DashboardOverviewView
      kpis={kpis}
      topSkillsData={topSkillsData}
      categoryData={categoryData}
      health={health}
      isHealthy={isHealthy}
      isSeeding={seedDatabase.isPending}
      onSeedDatabase={() => seedDatabase.mutate()}
      labels={t.admin.overview}
    />
  );
}

export default DashboardHomePresenter;
