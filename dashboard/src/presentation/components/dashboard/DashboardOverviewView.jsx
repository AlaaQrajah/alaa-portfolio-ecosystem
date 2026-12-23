import { motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Activity,
  Briefcase,
  Database,
  FolderKanban,
  Mail,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { resolveActiveThemeSpec, useAppStore } from '../../../core/index.js';
import Card from '../ui/Card.jsx';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';
import CountUpStat from '../ui/CountUpStat.jsx';
import Meteors from '../ui/effects/Meteors.jsx';
import MovingBorderContainer from '../ui/effects/MovingBorder.jsx';

const kpiIcons = [FolderKanban, Sparkles, Briefcase, Mail];

export function DashboardOverviewView({
  kpis = [],
  topSkillsData = [],
  categoryData = [],
  health,
  isHealthy,
  isSeeding,
  onSeedDatabase,
  labels,
}) {
  const themeId = useAppStore((s) => s.theme);
  const mode = useAppStore((s) => s.mode);
  const activeSpec = resolveActiveThemeSpec(themeId, mode);
  const isLight = mode === 'light';

  const primaryBarColor = isLight ? activeSpec.shades[2] : activeSpec.shades[3];
  const pieColors = [
    activeSpec.shades[3],
    activeSpec.shades[4],
    activeSpec.shades[2],
  ];
  const axisColor = isLight ? activeSpec.shades[1] : activeSpec.shades[4];
  const tooltipStyle = {
    backgroundColor: isLight ? '#FFFFFF' : activeSpec.shades[0],
    border: `1px solid ${activeSpec.shades[3]}`,
    borderRadius: activeSpec.geometry.buttonRadius,
    color: isLight ? activeSpec.shades[0] : activeSpec.shades[5],
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1
            className="font-heading text-2xl font-extrabold sm:text-3xl gradient-text"
          >
            {labels.title}
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {labels.subtitle}
          </p>
        </div>

        <Button onClick={onSeedDatabase} isLoading={isSeeding} variant="secondary">
          <RefreshCw className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
          <span>{isSeeding ? labels.seeding : labels.seedBtn}</span>
        </Button>
      </div>

      {/* Animated Status Banner with Meteors & Moving Border */}
      <MovingBorderContainer duration={5200} className="relative overflow-hidden p-5">
        <Meteors number={12} />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center"
              style={{
                borderRadius: 'var(--radius-button)',
                backgroundColor: 'color-mix(in srgb, var(--accent-primary) 18%, transparent)',
                color: 'var(--accent-secondary)',
              }}
            >
              <Database className="h-5 w-5" />
            </div>
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-secondary)' }}
              >
                {labels.apiStatus}
              </p>
              <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                API: {health?.status || 'checking...'} • MongoDB: {health?.database || 'checking...'}
              </p>
            </div>
          </div>
          <Badge variant={isHealthy ? 'emerald' : 'amber'}>
            <Activity className="h-3.5 w-3.5" />
            {isHealthy ? 'Connected & Ready' : 'Fallback / Connecting'}
          </Badge>
        </div>
      </MovingBorderContainer>

      {/* Animated KPI Cards with CanvasReveal & CountUpStat */}
      <div className="grid gap-4 grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpiIcons[idx % kpiIcons.length];
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: idx * 0.06 }}
            >
              <Card hoverable revealOnHover className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {kpi.label}
                    </p>
                    <p
                      className="font-heading mt-2 text-3xl font-extrabold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      <CountUpStat value={kpi.value} />
                    </p>
                  </div>
                  <div
                    className="flex h-12 w-12 items-center justify-center"
                    style={{
                      borderRadius: 'var(--radius-button)',
                      backgroundColor: 'color-mix(in srgb, var(--accent-primary) 18%, transparent)',
                      color: 'var(--accent-secondary)',
                    }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Theme-Adaptive Charts */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card hoverable className="lg:col-span-8 space-y-4">
          <h2 className="font-heading text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            {labels.chartSkills}
          </h2>
          <div dir="ltr" className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topSkillsData} margin={{ top: 10, right: 16, left: -12, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: axisColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: axisColor, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="proficiency" radius={[8, 8, 0, 0]} fill={primaryBarColor} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card hoverable className="lg:col-span-4 space-y-4">
          <h2 className="font-heading text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            {labels.chartCategories}
          </h2>
          <div dir="ltr" className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={4}
                >
                  {categoryData.map((entry, idx) => (
                    <Cell key={entry.name} fill={pieColors[idx % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-xs">
            {categoryData.map((c, idx) => (
              <span
                key={c.name}
                className="inline-flex items-center gap-1.5"
                style={{ color: 'var(--text-secondary)' }}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: pieColors[idx % pieColors.length] }}
                />
                {c.name} ({c.value})
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default DashboardOverviewView;
