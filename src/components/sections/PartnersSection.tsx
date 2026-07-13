import React, { useEffect } from 'react';
import { CheckCircle, XCircle, Trash2, Loader2, AlertCircle } from 'lucide-react';
import { cn } from '../../lib/utils';
import { PageHeader } from '../common';
import { Partner, PartnerStatus } from '../../types';

interface PartnersProps {
  partners: Partner[];
  onDeletePartner: (id: string) => void;
  onTogglePartnerStatus: (id: string, status: PartnerStatus) => void;
  onFetchPartners: () => void;
  loading?: boolean;
  error?: string | null;
}

export const PartnersSection: React.FC<PartnersProps> = ({
  partners,
  onDeletePartner,
  onTogglePartnerStatus,
  onFetchPartners,
  loading = false,
  error = null,
}) => {
  useEffect(() => {
    onFetchPartners();
  }, [onFetchPartners]);

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <PageHeader
        title="Partner Directory"
        description="Manage your business partnerships and monitor their performance metrics."
      />

      {loading && (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-8 h-8 text-brand-pink animate-spin" />
        </div>
      )}

      {error && !loading && (
        <div className="flex items-center gap-3 p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {!loading && !error && (
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-bottom border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Business Name
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                City
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Performance
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {partners.map((partner) => (
              <tr key={partner.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {partner.businessName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {partner.contactName}
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {partner.city}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-xs font-bold text-slate-900">
                        {partner.metrics.clicks}
                      </p>
                      <p className="text-[10px] text-slate-500 uppercase">
                        Clicks
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-bold text-slate-900">
                        {partner.metrics.redemptions}
                      </p>
                      <p className="text-[10px] text-slate-500 uppercase">
                        Used
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={cn(
                      'px-2 py-1 text-xs font-medium rounded-full',
                      partner.status === 'Active'
                        ? 'bg-brand-pink/10 text-brand-pink'
                        : 'bg-slate-100 text-slate-600'
                    )}
                  >
                    {partner.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() =>
                        onTogglePartnerStatus(
                          partner.id,
                          partner.status === 'Active' ? 'Inactive' : 'Active'
                        )
                      }
                      className="p-2 text-slate-400 hover:text-brand-pink rounded-lg hover:bg-brand-pink/5"
                    >
                      {partner.status === 'Active' ? (
                        <XCircle className="w-4 h-4" />
                      ) : (
                        <CheckCircle className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => onDeletePartner(partner.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </div>
      )}
    </div>
  );
};
