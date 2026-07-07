import React from 'react';
import {
  Users,
  Handshake,
  Tag,
  CreditCard,
  UserPlus,
  ArrowRight,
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
import { User, Partner, Offer, AnalyticsData } from '../../types';

interface DashboardProps {
  users: User[];
  partners: Partner[];
  offers: Offer[];
  analytics: AnalyticsData[];
  onFetchUsers?: () => void;
}

export const DashboardSection: React.FC<DashboardProps> = ({
  users,
  partners,
  offers,
  analytics,
  onFetchUsers,
}) => {
  React.useEffect(() => {
    if (onFetchUsers) {
      onFetchUsers();
    }
  }, [onFetchUsers]);

  const premiumUsers = users.filter((u) => u.subscriptionStatus === 'Premium');

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <PageHeader
        title="Dashboard Overview"
        description="Monitor your platform's key performance indicators and recent activities."
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Users"
          value={users.length}
          change="+12%"
          trend="up"
          icon={Users}
        />
        <StatsCard
          title="Total Partners"
          value={partners.length}
          change="+5%"
          trend="up"
          icon={Handshake}
        />
        <StatsCard
          title="Active Offers"
          value={offers.length}
          change="-2%"
          trend="down"
          icon={Tag}
        />
        <StatsCard
          title="Premium Users"
          value={premiumUsers.length}
          change="+18%"
          trend="up"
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
              <LineChart data={analytics}>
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
                  dataKey="newUsers"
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
              <BarChart data={analytics}>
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
                  dataKey="activeUsers"
                  fill="#3b82f6"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-4 sm:p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Revenue Growth
          </h3>
          <div className="h-[240px] sm:h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics}>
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
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-4 sm:p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            User Acquisition
          </h3>
          <div className="h-[240px] sm:h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics}>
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
                  dataKey="newUsers"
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
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-start">
                <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center mr-4 shrink-0">
                  <UserPlus className="w-5 h-5 text-slate-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-900 font-medium">
                    New user registered:{' '}
                    <span className="text-brand-pink">Sarah Connor</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    2 hours ago • New York
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300" />
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">
            Top Partners
          </h3>
          <div className="space-y-6">
            {partners.slice(0, 3).map((p, i) => (
              <div key={p.id} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-brand-pink/10 text-brand-pink rounded-lg flex items-center justify-center mr-3 font-bold text-xs">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {p.businessName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {p.metrics.redemptions} redemptions
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-brand-pink">Active</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
