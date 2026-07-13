import React, { useEffect } from 'react';
import {
  Cpu,
  Eye,
  MessageSquare,
  Send,
  UserCheck,
  Ban,
  Star,
  MapPin,
  Phone,
  Globe,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { Modal, PageHeader } from '../common';
import { DetectedSalon, DetectedSalonStatus, Notification } from '../../types';

interface AISalonDetectionProps {
  detectedSalons: DetectedSalon[];
  isScanning: boolean;
  onScan: () => void;
  onUpdateSalonStatus: (id: string, status: DetectedSalonStatus) => void;
  onIgnoreSalon: (id: string) => void;
  onUpdateSalonNotes: (id: string, notes: string) => void;
  isSalonDetailsOpen: boolean;
  selectedSalonId: string | null;
  onOpenSalonDetails: (salonId: string) => void;
  onCloseSalonDetails: () => void;
  onFetchDetectedSalons: () => void;
  loading?: boolean;
  error?: string | null;
}

export const AISalonDetectionSection: React.FC<AISalonDetectionProps> = ({
  detectedSalons,
  isScanning,
  onScan,
  onUpdateSalonStatus,
  onIgnoreSalon,
  onUpdateSalonNotes,
  isSalonDetailsOpen,
  selectedSalonId,
  onOpenSalonDetails,
  onCloseSalonDetails,
  onFetchDetectedSalons,
  loading = false,
  error = null,
}) => {
  useEffect(() => {
    onFetchDetectedSalons();
  }, [onFetchDetectedSalons]);

  const selectedSalon =
    detectedSalons.find((salon) => salon.id === selectedSalonId) || null;

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <PageHeader
          title="AI Salon Detection"
          description="Simulated AI system detecting new beauty salons for partnership outreach."
        />
        <button
          onClick={onScan}
          disabled={isScanning}
          className={cn(
            'flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 disabled:opacity-70 disabled:cursor-not-allowed',
            isScanning && 'animate-pulse'
          )}
        >
          <Cpu className={cn('w-5 h-5 mr-2', isScanning && 'animate-spin')} />
          {isScanning ? 'Scanning for Salons...' : 'Scan for New Salons'}
        </button>
      </div>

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
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-bottom border-slate-200">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Salon Name
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  City
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Detected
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
              {detectedSalons.map((salon) => (
                <tr key={salon.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-slate-900">
                      {salon.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate max-w-[200px]">
                      {salon.address}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {salon.city}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-amber-500">
                      <Star className="w-4 h-4 fill-current mr-1" />
                      <span className="text-sm font-bold">{salon.rating}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {salon.detectionDate}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        'px-2 py-1 text-[10px] font-bold uppercase rounded-md',
                        salon.status === 'New'
                          ? 'bg-blue-50 text-blue-700'
                          : salon.status === 'Contacted'
                          ? 'bg-amber-50 text-amber-700'
                          : salon.status === 'Invited'
                          ? 'bg-purple-50 text-purple-700'
                          : 'bg-brand-pink/10 text-brand-pink'
                      )}
                    >
                      {salon.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          onOpenSalonDetails(salon.id);
                        }}
                        className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {salon.status === 'New' && (
                        <button
                          onClick={() =>
                            onUpdateSalonStatus(salon.id, 'Contacted')
                          }
                          className="p-2 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-amber-50"
                          title="Mark as Contacted"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </button>
                      )}
                      {(salon.status === 'New' ||
                        salon.status === 'Contacted') && (
                        <button
                          onClick={() =>
                            onUpdateSalonStatus(salon.id, 'Invited')
                          }
                          className="p-2 text-slate-400 hover:text-purple-600 rounded-lg hover:bg-purple-50"
                          title="Send Partnership Invite"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      )}
                      {salon.status === 'Invited' && (
                        <button
                          onClick={() =>
                            onUpdateSalonStatus(salon.id, 'Partnered')
                          }
                          className="p-2 text-slate-400 hover:text-brand-pink rounded-lg hover:bg-brand-pink/5"
                          title="Mark as Partnered"
                        >
                          <UserCheck className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => onIgnoreSalon(salon.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                        title="Ignore"
                      >
                        <Ban className="w-4 h-4" />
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

      {/* Salon Details Modal */}
      <Modal
        isOpen={isSalonDetailsOpen}
        onClose={onCloseSalonDetails}
        title="Salon Details"
      >
        {selectedSalon && (
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {selectedSalon.name}
                </h2>
                <div className="flex items-center text-amber-500 mt-1">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  <span className="text-sm font-bold">
                    {selectedSalon.rating} Google Rating
                  </span>
                </div>
              </div>
              <span
                className={cn(
                  'px-3 py-1 text-xs font-bold uppercase rounded-full',
                  selectedSalon.status === 'New'
                    ? 'bg-blue-50 text-blue-700'
                    : selectedSalon.status === 'Contacted'
                    ? 'bg-amber-50 text-amber-700'
                    : selectedSalon.status === 'Invited'
                    ? 'bg-purple-50 text-purple-700'
                    : 'bg-brand-pink/10 text-brand-pink'
                )}
              >
                {selectedSalon.status}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Address
                  </p>
                  <p className="text-sm text-slate-900">
                    {selectedSalon.address}, {selectedSalon.city}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                  <Phone className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase">
                      Phone
                    </p>
                    <p className="text-sm text-slate-900">
                      {selectedSalon.phone}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                  <Globe className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase">
                      Website
                    </p>
                    <a
                      href={selectedSalon.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-brand-pink hover:underline truncate block max-w-[120px]"
                    >
                      {selectedSalon.website.replace('https://', '')}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border border-slate-200 rounded-2xl">
              <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-brand-pink" />
                Map Preview
              </h4>
              <div className="aspect-video bg-slate-100 rounded-xl flex items-center justify-center border border-slate-200 overflow-hidden relative group">
                <img
                  src={`https://picsum.photos/seed/${selectedSalon.id}/600/400`}
                  alt="Map Preview"
                  className="w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/40 backdrop-blur-[2px]">
                  <MapPin className="w-8 h-8 text-rose-500 mb-2" />
                  <p className="text-xs font-bold text-slate-900">
                    Map location for {selectedSalon.city}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                Internal Notes
              </label>
              <textarea
                value={selectedSalon.notes || ''}
                onChange={(e) =>
                  onUpdateSalonNotes(selectedSalon.id, e.target.value)
                }
                placeholder="Add notes about this salon..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-pink/50 min-h-[100px] text-sm"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={onCloseSalonDetails}
                className="flex-1 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
