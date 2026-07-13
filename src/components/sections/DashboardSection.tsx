import React from 'react';
import {
  Users,
  Handshake,
  Tag,
  CreditCard,
  UserPlus,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { PageHeader, StatsCard } from '../common';
import { DashboardOverviewData } from '../../api/dashboard';

interface DashboardProps {
  overview: DashboardOverviewData;
  loading: boolean;
  error: string | null;
  onFetchOverview?: () => void;
}

export const DashboardSection: React.FC<DashboardProps> = ({
  overview,
  loading,
  error,
  onFetchOverview,
}) => {
  React.useEffect(() => {
    if (onFetchOverview) {
      onFetchOverview();
    }
  }, [onFetchOverview]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader
        title="Dashboard Overview"
        description="Monitor your platform's key performance indicators and recent activities."
      />

      {loading && (
        <div className="flex items-center justify-center p-4 bg-brand-pink/5 border border-brand-pink/10 rounded-2xl animate-pulse">
          <Loader2 className="w-5 h-5 text-brand-pink animate-spin mr-2" />
          <span className="text-sm font-semibold text-brand-pink">Refreshing overview data...</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Users"
          value={overview.cards.totalUsers}
          change={overview.cardTrends.totalUsers.label}
          trend={overview.cardTrends.totalUsers.isPositive ? 'up' : 'down'}
          icon={Users}
        />
        <StatsCard
          title="Total Partners"
          value={overview.cards.totalPartners}
          change={overview.cardTrends.totalPartners.label}
          trend={overview.cardTrends.totalPartners.isPositive ? 'up' : 'down'}
          icon={Handshake}
        />
        <StatsCard
          title="Active Offers"
          value={overview.cards.activeOffers}
          change={overview.cardTrends.activeOffers.label}
          trend={overview.cardTrends.activeOffers.isPositive ? 'up' : 'down'}
          icon={Tag}
        />
        <StatsCard
          title="Premium Users"
          value={overview.cards.premiumUsers}
          change={overview.cardTrends.premiumUsers.label}
          trend={overview.cardTrends.premiumUsers.isPositive ? 'up' : 'down'}
          icon={CreditCard}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-4 sm:p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            User Growth
          </h3>
          <div className="h-[240px] sm:h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={overview.userGrowth}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#10b981' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-4 sm:p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Active Users
          </h3>
          <div className="h-[240px] sm:h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={overview.activeUsers}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                  }}
                />
                <Bar
                  dataKey="count"
                  fill="#3b82f6"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-4 sm:p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Recent Activity
            </h3>
            <button className="text-sm font-medium text-brand-pink hover:text-brand-pink/80">
              View All
            </button>
          </div>
          <div className="space-y-6">
            {overview.recentActivity && overview.recentActivity.length > 0 ? (
              overview.recentActivity.slice(0, 5).map((activity, idx) => (
                <div key={idx} className="flex items-start">
                  <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center mr-4 shrink-0">
                    <UserPlus className="w-5 h-5 text-slate-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-900 font-medium">
                      {activity.message}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {activity.created_at ? new Date(activity.created_at).toLocaleString() : 'Just now'} • {activity.city || 'Global'}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300" />
                </div>
              ))
            ) : (
              <div className="text-center py-6 text-slate-400 text-sm">
                No recent activity recorded
              </div>
            )}
          </div>
        </div>

        <div className="p-4 sm:p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Top Partners
          </h3>
          <div className="space-y-6">
            {overview.topPartners && overview.topPartners.length > 0 ? (
              overview.topPartners.slice(0, 5).map((partner) => (
                <div key={partner.id} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-brand-pink/10 text-brand-pink rounded-lg flex items-center justify-center mr-3 font-bold text-xs">
                      {partner.id}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {partner.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {partner.redemptions} redemptions
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-brand-pink">{partner.status}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-6 text-slate-400 text-sm">
                No partners ranked yet
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
