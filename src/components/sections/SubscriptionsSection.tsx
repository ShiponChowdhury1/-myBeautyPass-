import React, { useEffect, useState } from 'react';
import { TrendingUp, Loader2, AlertCircle, Check, Edit } from 'lucide-react';
import { Modal, PageHeader } from '../common';
import { Subscription, AnalyticsData, SubscriptionPlan } from '../../types';
import { cn } from '../../lib/utils';

interface SubscriptionsProps {
  subscriptions: Subscription[];
  analytics: AnalyticsData[];
  subscriptionPlans: SubscriptionPlan[];
  monthlyRevenue: number;
  conversionRate: number;
  loadingInsights?: boolean;
  errorInsights?: string | null;
  loadingPlans?: boolean;
  errorPlans?: string | null;
  onFetchInsights: () => void;
  onFetchPlans: () => void;
  onUpdatePlan: (payload: { id: string; price: string; discountText: string; isPopular: boolean }) => void;
}

export const SubscriptionsSection: React.FC<SubscriptionsProps> = ({
  subscriptions,
  analytics,
  subscriptionPlans,
  monthlyRevenue,
  conversionRate,
  loadingInsights = false,
  errorInsights = null,
  loadingPlans = false,
  errorPlans = null,
  onFetchInsights,
  onFetchPlans,
  onUpdatePlan,
}) => {
  useEffect(() => {
    onFetchInsights();
    onFetchPlans();
  }, [onFetchInsights, onFetchPlans]);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <PageHeader
        title="Subscription Insights"
        description="Analyze premium subscription trends and revenue performance."
      />

      {loadingInsights && (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 text-brand-pink animate-spin" />
        </div>
      )}

      {errorInsights && !loadingInsights && (
        <div className="flex items-center gap-3 p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{errorInsights}</span>
        </div>
      )}

      {!loadingInsights && !errorInsights && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-brand-pink rounded-2xl text-white shadow-lg shadow-brand-pink/20">
              <p className="text-brand-pink/10 text-sm font-medium">
                Monthly Revenue
              </p>
              <h2 className="text-3xl font-bold mt-1">€{monthlyRevenue}</h2>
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
        </>
      )}

      {/* Subscription Plans Section */}
      <div className="space-y-6 pt-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Available Subscription Plans</h3>
          <p className="text-sm text-slate-500 mt-1">Configure and manage active pricing models and features offered to users.</p>
        </div>

        {loadingPlans && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 text-brand-pink animate-spin" />
          </div>
        )}

        {errorPlans && !loadingPlans && (
          <div className="flex items-center gap-3 p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{errorPlans}</span>
          </div>
        )}

        {!loadingPlans && !errorPlans && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subscriptionPlans.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  "relative p-6 rounded-2xl border transition-all hover:shadow-lg",
                  plan.isPopular
                    ? "bg-white border-brand-pink/50 shadow-md shadow-brand-pink/5"
                    : "bg-white border-slate-200"
                )}
              >
                {plan.isPopular && (
                  <span className="absolute -top-3 right-12 px-3 py-1 bg-brand-pink text-white text-[10px] font-bold uppercase rounded-full tracking-wider">
                    Popular
                  </span>
                )}

                <button
                  onClick={() => {
                    setSelectedPlan(plan);
                    setIsEditModalOpen(true);
                  }}
                  className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-brand-pink rounded-lg hover:bg-brand-pink/5 transition-colors"
                  title="Edit Plan"
                >
                  <Edit className="w-4 h-4" />
                </button>
                
                <div className="space-y-2">
                  <span
                    className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                    style={{ backgroundColor: `${plan.themeColor}15`, color: plan.themeColor }}
                  >
                    {plan.displayName}
                  </span>
                  <div className="flex items-baseline mt-2">
                    <span className="text-3xl font-black text-slate-900">€{plan.price}</span>
                    <span className="text-xs text-slate-500 ml-1 font-semibold">/{plan.billingCycle}</span>
                  </div>
                  <p className="text-xs font-medium text-slate-500 mt-1">
                    {plan.discountText}
                  </p>
                </div>

                <hr className="my-5 border-slate-100" />

                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                      <Check className="w-3.5 h-3.5 mt-0.5 text-brand-pink flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedPlan(null);
        }}
        title={`Edit Plan - ${selectedPlan?.displayName}`}
      >
        {selectedPlan && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              onUpdatePlan({
                id: selectedPlan.id,
                price: String(formData.get('price') || ''),
                discountText: String(formData.get('discountText') || ''),
                isPopular: formData.get('isPopular') === 'on',
              });
              setIsEditModalOpen(false);
              setSelectedPlan(null);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Price (€)
              </label>
              <input
                name="price"
                type="text"
                required
                defaultValue={selectedPlan.price}
                placeholder="e.g. 29.90"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-pink/50 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                Discount Text
              </label>
              <input
                name="discountText"
                type="text"
                required
                defaultValue={selectedPlan.discountText}
                placeholder="e.g. Up To 20% discount"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-pink/50 text-slate-800"
              />
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                name="isPopular"
                id="isPopularPlan"
                defaultChecked={selectedPlan.isPopular}
                className="w-4 h-4 text-brand-pink rounded border-slate-300"
              />
              <label htmlFor="isPopularPlan" className="ml-2 text-sm text-slate-600 font-semibold">
                Mark as Popular
              </label>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={() => {
                  setIsEditModalOpen(false);
                  setSelectedPlan(null);
                }}
                className="flex-1 py-2 bg-slate-100 text-slate-600 font-semibold rounded-lg hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2 bg-brand-pink text-white font-semibold rounded-lg hover:bg-brand-pink/90 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

