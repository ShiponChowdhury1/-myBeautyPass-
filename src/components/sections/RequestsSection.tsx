import React from 'react';
import { PageHeader } from '../common';
import { PartnershipRequest, RequestStatus } from '../../types';
import { cn } from '../../lib/utils';

interface RequestsProps {
  requests: PartnershipRequest[];
  onHandleRequest: (id: string, status: RequestStatus) => void;
}

export const RequestsSection: React.FC<RequestsProps> = ({
  requests,
  onHandleRequest,
}) => {
  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <PageHeader
        title="Partnership Requests"
        description="Review and process new partnership applications from businesses."
      />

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
    </div>
  );
};
