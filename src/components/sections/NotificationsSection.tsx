import React from 'react';
import { Plus } from 'lucide-react';
import { Modal, PageHeader } from '../common';
import { Notification, NotificationInput } from '../../types';

interface NotificationsProps {
  notifications: Notification[];
  onSendNotification: (data: NotificationInput) => void;
  isNotificationModalOpen: boolean;
  onNotificationModalChange: (open: boolean) => void;
}

export const NotificationsSection: React.FC<NotificationsProps> = ({
  notifications,
  onSendNotification,
  isNotificationModalOpen,
  onNotificationModalChange,
}) => {
  const sendNotification = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newData: NotificationInput = {
      title: String(formData.get('title') || ''),
      message: String(formData.get('message') || ''),
      targetAudience: (formData.get('target') as Notification['targetAudience']) || 'All Users',
    };
    onSendNotification(newData);
    onNotificationModalChange(false);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <PageHeader
        title="Notification Center"
        description="Compose and send targeted notifications to your user base."
      />

      <div className="flex justify-end">
        <button
          onClick={() => onNotificationModalChange(true)}
          className="flex items-center justify-center w-full sm:w-auto px-4 py-2 bg-brand-pink text-white rounded-xl hover:bg-brand-pink/90 transition-all shadow-lg shadow-brand-pink/20"
        >
          <Plus className="w-4 h-4 mr-2" />
          Compose Notification
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-bottom border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Audience
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Sent At
              </th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Open Rate
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {notifications.map((notif) => (
              <tr key={notif.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-slate-900">
                    {notif.title}
                  </p>
                  <p className="text-xs text-slate-500 truncate max-w-xs">
                    {notif.message}
                  </p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {notif.targetAudience}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {notif.sentAt}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mr-3 max-w-[100px]">
                      <div
                        className="bg-brand-pink h-1.5 rounded-full"
                        style={{ width: `${notif.openRate}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-semibold text-slate-700">
                      {notif.openRate}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={isNotificationModalOpen}
        onClose={() => onNotificationModalChange(false)}
        title="Compose Notification"
      >
        <form onSubmit={sendNotification} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Title
            </label>
            <input
              name="title"
              required
              placeholder="e.g. Weekend Special Offer!"
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-pink/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Message
            </label>
            <textarea
              name="message"
              rows={3}
              required
              placeholder="Write your notification message here..."
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-pink/50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
              Target Audience
            </label>
            <select
              name="target"
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
            >
              <option value="All Users">All Users</option>
              <option value="Premium Users">Premium Users</option>
              <option value="Specific City">Specific City</option>
            </select>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              type="button"
              onClick={() => onNotificationModalChange(false)}
              className="flex-1 py-2 bg-slate-100 text-slate-600 font-semibold rounded-lg hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 bg-brand-pink text-white font-semibold rounded-lg hover:bg-brand-pink/90 transition-colors"
            >
              Send Notification
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
