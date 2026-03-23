import React from 'react';
import { TrendingUp } from 'lucide-react';
import { PageHeader } from '../common';
import { Subscription, AnalyticsData } from '../../types';
import { cn } from '../../lib/utils';

interface SubscriptionsProps {
  subscriptions: Subscription[];
  analytics: AnalyticsData[];
}

export const SubscriptionsSection: React.FC<SubscriptionsProps> = ({
  subscriptions,
  analytics,
}) => {
  const monthlyRevenue = 12450;
  const conversionRate = 24.8;

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <PageHeader
        title="Subscription Insights"
        description="Analyze premium subscription trends and revenue performance."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-brand-pink rounded-2xl text-white shadow-lg shadow-brand-pink/20">
          <p className="text-brand-pink/10 text-sm font-medium">
            Monthly Revenue
          </p>
          <h2 className="text-3xl font-bold mt-1">${monthlyRevenue}</h2>
          <div className="mt-4 flex items-center text-brand-pink/10 text-xs">
            <TrendingUp className="w-3 h-3 mr-1" />
            <span>+15% from last month</span>
          </div>
        </div>

        <div className="p-6 bg-slate-900 rounded-2xl text-white shadow-lg shadow-slate-200">
          <p className="text-slate-400 text-sm font-medium">
            Premium Conversion
          </p>
          <h2 className="text-3xl font-bold mt-1">{conversionRate}%</h2>
          <div className="mt-4 flex items-center text-slate-400 text-xs">
            <TrendingUp className="w-3 h-3 mr-1" />
            <span>+2.4% from last month</span>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-bottom border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                User
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Plan
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Start Date
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                End Date
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {subscriptions.map((sub) => (
              <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-slate-900">
                  {sub.userName}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{sub.plan}</td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {sub.startDate}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {sub.endDate}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={cn(
                      'px-2 py-1 text-xs font-medium rounded-full',
                      sub.status === 'Active'
                        ? 'bg-brand-pink/10 text-brand-pink'
                        : 'bg-rose-50 text-rose-700'
                    )}
                  >
                    {sub.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
