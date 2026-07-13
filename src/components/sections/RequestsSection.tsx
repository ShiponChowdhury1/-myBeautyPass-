import React, { useEffect } from 'react';
import { PageHeader } from '../common';
import { PartnershipRequest, RequestStatus } from '../../types';
import { cn } from '../../lib/utils';
import { Loader2, AlertCircle } from 'lucide-react';

interface RequestsProps {
  requests: PartnershipRequest[];
  onHandleRequest: (id: string, status: RequestStatus) => void;
  onFetchRequests: () => void;
  loading?: boolean;
  error?: string | null;
}

export const RequestsSection: React.FC<RequestsProps> = ({
  requests,
  onHandleRequest,
  onFetchRequests,
  loading = false,
  error = null,
}) => {
  useEffect(() => {
    onFetchRequests();
  }, [onFetchRequests]);

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <PageHeader
        title="Partnership Requests"
        description="Review and process new partnership applications from businesses."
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
                Business
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Contact
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                City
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
            {requests.map((req) => (
              <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-slate-900">
                  {req.businessName}
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-slate-600">{req.contactName}</p>
                  <p className="text-xs text-slate-400">{req.email}</p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {req.city}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={cn(
                      'px-2 py-1 text-xs font-medium rounded-full',
                      req.status === 'Pending'
                        ? 'bg-amber-50 text-amber-700'
                        : req.status === 'Approved'
                        ? 'bg-brand-pink/10 text-brand-pink'
                        : 'bg-rose-50 text-rose-700'
                    )}
                  >
                    {req.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  {req.status === 'Pending' && (
                    <div className="flex items-center justify-end gap-2 flex-wrap sm:flex-nowrap">
                      <button
                        onClick={() => onHandleRequest(req.id, 'Approved')}
                        className="px-3 py-1 bg-brand-pink text-white text-xs font-semibold rounded-lg hover:bg-brand-pink/90 transition-colors w-full sm:w-auto"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => onHandleRequest(req.id, 'Rejected')}
                        className="px-3 py-1 bg-rose-50 text-rose-700 text-xs font-semibold rounded-lg hover:bg-rose-100 transition-colors w-full sm:w-auto"
                      >
                        Reject
                      </button>
                    </div>
                  )}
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
