import { useAuthStore } from '@/stores/auth.store';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import Badge from '@/components/shared/Badge';
import PageHeader from '@/components/shared/PageHeader';
import StatCard from '@/components/shared/StatCard';
import ProgressBar from '@/components/shared/ProgressBar';
import TextClamp from '@/components/shared/TextClamp';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

import {
  STATS_BY_ROLE,
  MONTHLY_PERFORMANCE,
  EXAM_CATEGORIES,
  RECENT_ACTIVITY,
  LEADERBOARD,
  ROLE_LABELS,
  ROLE_BADGE_STYLES,
  STATUS_STYLES,
} from '@/data/dashboard.data';

// ---------------------------------------------------------------------------

export default function DashboardPage() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const role = user?.role ?? 'student';
  const stats = STATS_BY_ROLE[role];
  const chartData = MONTHLY_PERFORMANCE[role];
  const categoryData = EXAM_CATEGORIES[role];
  const activityData = RECENT_ACTIVITY[role];

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title={t('dashboard.title')}
        description={t('dashboard.welcome', { name: user?.name ?? 'User' })}
        badge={
          <Badge
            {...ROLE_BADGE_STYLES[role]}
            text={ROLE_LABELS[role]}
            className="uppercase tracking-wide"
          />
        }
      />

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            helperText={stat.helperText}
            icon={stat.icon}
            accent={
              stat.trend ? (
                <TextClamp
                  text={`${stat.trend.value} ${t('dashboard.trendText', { value: stat.trend.value }).split(stat.trend.value + ' ')[1]}`}
                  maxLines={1}
                  showToggle={false}
                  lineHeight={16}
                  font="600 12px Inter"
                  textClassName={cn('!text-xs !font-semibold !leading-4', stat.trend.positive ? '!text-success-600' : '!text-error-600')}
                />
              ) : undefined
            }
          />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Area chart — 2/3 */}
        <div className="lg:col-span-2 rounded-2xl border border-white-100 bg-white-00 p-6 shadow-sm">
          <TextClamp
            text={role === 'student' ? t('dashboard.chartTitleStudent') : t('dashboard.chartTitleDefault')}
            maxLines={1}
            showToggle={false}
            lineHeight={24}
            font="600 16px Inter"
            textClassName="!text-base !font-semibold !text-black-900"
            className="mb-1"
          />
          <TextClamp text={t('dashboard.chartSubtitle')} maxLines={1} showToggle={false} lineHeight={16} font="400 12px Inter" textClassName="!text-xs !text-white-400" className="mb-4" />
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="gradNilai" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-primary-500)" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="var(--color-primary-500)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-white-100)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--color-white-400)' }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: 'var(--color-white-400)' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid var(--color-white-100)', fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,.08)' }}
                labelStyle={{ fontWeight: 600 }}
              />
              <Area type="monotone" dataKey="nilai" stroke="var(--color-primary-500)" strokeWidth={2} fillOpacity={1} fill="url(#gradNilai)" name={t('dashboard.chartScore')} />
              <Area type="monotone" dataKey="target" stroke="var(--color-warning-400)" strokeWidth={2} strokeDasharray="6 3" fill="none" name={t('dashboard.chartTarget')} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Donut chart — 1/3 */}
        <div className="rounded-2xl border border-white-100 bg-white-00 p-6 shadow-sm flex flex-col">
          <TextClamp
            text={role === 'student' ? t('dashboard.donutTitleStudent') : t('dashboard.donutTitleDefault')}
            maxLines={1}
            showToggle={false}
            lineHeight={24}
            font="600 16px Inter"
            textClassName="!text-base !font-semibold !text-black-900"
            className="mb-1"
          />
          <TextClamp
            text={role === 'student' ? t('dashboard.donutSubtitleStudent') : t('dashboard.donutSubtitleDefault')}
            maxLines={1}
            showToggle={false}
            lineHeight={16}
            font="400 12px Inter"
            textClassName="!text-xs !text-white-400"
            className="mb-4"
          />
          <div className="flex-1 min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: '1px solid var(--color-white-100)', fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,.08)' }}
                  formatter={(value, name) => [`${value} ${t('dashboard.examUnit')}`, name]}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => <span className="text-xs text-white-500 ml-1">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom row: activity table + leaderboard / schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Activity table — 2/3 */}
        <div className="lg:col-span-2 rounded-2xl border border-white-100 bg-white-00 shadow-sm overflow-hidden">
          <div className="px-6 pt-5 pb-3">
            <TextClamp
              text={role === 'student' ? t('dashboard.activityTitleStudent') : t('dashboard.activityTitleDefault')}
              maxLines={1}
              showToggle={false}
              lineHeight={24}
              font="600 16px Inter"
              textClassName="!text-base !font-semibold !text-black-900"
            />
            <TextClamp text={t('dashboard.activitySubtitle')} maxLines={1} showToggle={false} lineHeight={16} font="400 12px Inter" textClassName="!text-xs !text-white-400" className="mt-0.5" />
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-y border-white-100 bg-white-50 text-xs uppercase tracking-wide text-white-400">
                  <th className="py-2.5 px-6 text-left font-semibold">{t('dashboard.colTitle')}</th>
                  <th className="py-2.5 px-6 text-left font-semibold">{t('dashboard.colSubject')}</th>
                  <th className="py-2.5 px-6 text-left font-semibold">{t('dashboard.colDate')}</th>
                  <th className="py-2.5 px-6 text-left font-semibold">{t('dashboard.colStatus')}</th>
                </tr>
              </thead>
              <tbody>
                {activityData.map((row) => (
                  <tr key={row.id} className="border-b border-white-50 hover:bg-white-50 transition-colors">
                    <td className="py-3 px-6 max-w-[240px]">
                      <TextClamp text={row.title} maxLines={1} showToggle={false} lineHeight={20} font="500 14px Inter" textClassName="!font-medium !text-black-900" />
                    </td>
                    <td className="py-3 px-6 max-w-[180px]">
                      <TextClamp text={row.subject} maxLines={1} showToggle={false} lineHeight={20} textClassName="!text-white-500" />
                    </td>
                    <td className="py-3 px-6 text-white-500">{row.date}</td>
                    <td className="py-3 px-6">
                      <span className={cn('inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold', STATUS_STYLES[row.status])}>
                        {row.statusLabel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right panel — 1/3 */}
        <div className="rounded-2xl border border-white-100 bg-white-00 p-6 shadow-sm">
          {role === 'student' ? (
            // Student: progress summary
            <>
              <TextClamp text={t('dashboard.progressTitle')} maxLines={1} showToggle={false} lineHeight={24} font="600 16px Inter" textClassName="!text-base !font-semibold !text-black-900" className="mb-1" />
              <TextClamp text={t('dashboard.progressSubtitle')} maxLines={1} showToggle={false} lineHeight={16} font="400 12px Inter" textClassName="!text-xs !text-white-400" className="mb-5" />
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-medium text-black-800">{t('dashboard.examsCompleted')}</span>
                    <span className="text-white-400">8 / 12</span>
                  </div>
                  <ProgressBar progress={67} />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-medium text-black-800">{t('dashboard.averageScore')}</span>
                    <span className="text-white-400">85 / 100</span>
                  </div>
                  <ProgressBar progress={85} />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-medium text-black-800">{t('dashboard.examAttendance')}</span>
                    <span className="text-white-400">8 / 8</span>
                  </div>
                  <ProgressBar progress={100} />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-medium text-black-800">{t('dashboard.passTarget')}</span>
                    <span className="text-white-400">6 / 8 {t('dashboard.passTargetCount', { count: 6 }).split('6 ')[1]}</span>
                  </div>
                  <ProgressBar progress={75} />
                </div>
              </div>
            </>
          ) : (
            // Admin & Teacher: leaderboard
            <>
              <TextClamp text={t('dashboard.leaderboardTitle')} maxLines={1} showToggle={false} lineHeight={24} font="600 16px Inter" textClassName="!text-base !font-semibold !text-black-900" className="mb-1" />
              <TextClamp text={t('dashboard.leaderboardSubtitle')} maxLines={1} showToggle={false} lineHeight={16} font="400 12px Inter" textClassName="!text-xs !text-white-400" className="mb-5" />
              <div className="space-y-3">
                {LEADERBOARD.map((entry) => (
                  <div key={entry.rank} className="flex items-center gap-3">
                    <span className={cn(
                      'flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold',
                      entry.rank <= 3
                        ? 'bg-secondary-100 text-secondary-700'
                        : 'bg-white-100 text-white-500',
                    )}>
                      {entry.rank}
                    </span>
                    <div className="flex-1 min-w-0">
                      <TextClamp text={entry.name} maxLines={1} showToggle={false} lineHeight={20} font="500 14px Inter" textClassName="!text-sm !font-medium !text-black-900" />
                      <TextClamp text={t('dashboard.examsCount', { count: entry.exams })} maxLines={1} showToggle={false} lineHeight={14} font="400 11px Inter" textClassName="!text-[11px] !text-white-400" />
                    </div>
                    <span className="text-sm font-bold text-primary-600">{entry.score}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
