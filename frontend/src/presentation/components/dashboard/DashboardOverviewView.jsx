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
import Card from '../ui/Card.jsx';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';

const PIE_COLORS = ['#06B6D4', '#6366F1', '#10B981'];
const kpiIcons = [FolderKanban, Sparkles, Briefcase, Mail];
const kpiAccents = [
  'text-cyan-500 bg-cyan-500/10',
  'text-indigo-500 bg-indigo-500/10',
  'text-blue-500 bg-blue-500/10',
  'text-emerald-500 bg-emerald-500/10',
];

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
  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
            {labels.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {labels.subtitle}
          </p>
        </div>

        <Button onClick={onSeedDatabase} isLoading={isSeeding} variant="secondary">
          <RefreshCw className="h-4 w-4 text-cyan-500" />
          <span>{isSeeding ? labels.seeding : labels.seedBtn}</span>
        </Button>
      </div>

      <Card className="p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500">
            <Database className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {labels.apiStatus}
            </p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              API: {health?.status || 'checking...'} • MongoDB: {health?.database || 'checking...'}
            </p>
          </div>
        </div>
        <Badge variant={isHealthy ? 'emerald' : 'amber'}>
          <Activity className="h-3.5 w-3.5" />
          {isHealthy ? 'Connected & Ready' : 'Fallback / Connecting'}
        </Badge>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpiIcons[idx % kpiIcons.length];
          return (
            <Card key={kpi.label} hoverable className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {kpi.label}
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
                    {kpi.value}
                  </p>
                </div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${kpiAccents[idx % kpiAccents.length]}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-8 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {labels.chartSkills}
          </h2>
          <div dir="ltr" className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topSkillsData} margin={{ top: 10, right: 16, left: -12, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#94A3B8', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: '#94A3B8', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    border: '1px solid rgba(6,182,212,0.35)',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                  }}
                />
                <Bar dataKey="proficiency" radius={[8, 8, 0, 0]} fill="#06B6D4" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-4 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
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
                    <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    border: '1px solid rgba(99,102,241,0.35)',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 text-xs">
            {categoryData.map((c, idx) => (
              <span
                key={c.name}
                className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-300"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: PIE_COLORS[idx] }}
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
