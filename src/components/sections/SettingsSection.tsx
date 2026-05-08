import React from 'react';
import {
  UserIcon,
  Lock,
  Info,
  Shield,
  FileText,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { PageHeader } from '../common';
import { SystemSettings } from '../../types';

interface SettingsSectionProps {
  onUpdateSettings: (settings: SystemSettings) => void;
  settingsTab: string;
  settingsDraft: SystemSettings;
  onSettingsTabChange: (tab: string) => void;
  onSettingsDraftChange: (field: keyof SystemSettings, value: string) => void;
  settingsSaving?: boolean;
  settingsError?: string | null;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({
  onUpdateSettings,
  settingsTab,
  settingsDraft,
  onSettingsTabChange,
  onSettingsDraftChange,
  settingsSaving,
  settingsError,
}) => {
  const handleSettingsChange = (field: keyof SystemSettings, value: string) => {
    onSettingsDraftChange(field, value);
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-12">
      <PageHeader
        title="Settings"
        description="Manage your profile, security, and application content."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Sidebar for Settings */}
        <div className="lg:col-span-1">
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0 no-scrollbar">
            <button
            onClick={() => onSettingsTabChange('Profile')}
            className={cn(
              'flex items-center w-full lg:w-full min-w-40 lg:min-w-0 px-4 py-3 text-sm font-bold rounded-xl transition-all',
              settingsTab === 'Profile'
                ? 'text-brand-pink bg-brand-pink/10'
                : 'text-slate-600 hover:bg-slate-50'
            )}
          >
            <UserIcon className="w-5 h-5 mr-3" />
            Admin Profile
            </button>
            <button
            onClick={() => onSettingsTabChange('Security')}
            className={cn(
              'flex items-center w-full lg:w-full min-w-40 lg:min-w-0 px-4 py-3 text-sm font-bold rounded-xl transition-all',
              settingsTab === 'Security'
                ? 'text-brand-pink bg-brand-pink/10'
                : 'text-slate-600 hover:bg-slate-50'
            )}
          >
            <Lock className="w-5 h-5 mr-3" />
            Password & Security
            </button>
            <button
            onClick={() => onSettingsTabChange('About')}
            className={cn(
              'flex items-center w-full lg:w-full min-w-40 lg:min-w-0 px-4 py-3 text-sm font-bold rounded-xl transition-all',
              settingsTab === 'About'
                ? 'text-brand-pink bg-brand-pink/10'
                : 'text-slate-600 hover:bg-slate-50'
            )}
          >
            <Info className="w-5 h-5 mr-3" />
            About Us
            </button>
            <button
            onClick={() => onSettingsTabChange('Privacy')}
            className={cn(
              'flex items-center w-full lg:w-full min-w-40 lg:min-w-0 px-4 py-3 text-sm font-bold rounded-xl transition-all',
              settingsTab === 'Privacy'
                ? 'text-brand-pink bg-brand-pink/10'
                : 'text-slate-600 hover:bg-slate-50'
            )}
          >
            <Shield className="w-5 h-5 mr-3" />
            Privacy Policy
            </button>
            <button
            onClick={() => onSettingsTabChange('Terms')}
            className={cn(
              'flex items-center w-full lg:w-full min-w-40 lg:min-w-0 px-4 py-3 text-sm font-bold rounded-xl transition-all',
              settingsTab === 'Terms'
                ? 'text-brand-pink bg-brand-pink/10'
                : 'text-slate-600 hover:bg-slate-50'
            )}
          >
            <FileText className="w-5 h-5 mr-3" />
            Terms of Service
            </button>
          </div>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Profile Section */}
          {settingsTab === 'Profile' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                <UserIcon className="w-5 h-5 mr-2 text-brand-pink" />
                Admin Profile
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.adminName}
                      onChange={(e) =>
                        handleSettingsChange('adminName', e.target.value)
                      }
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-pink/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={settingsDraft.adminEmail}
                      onChange={(e) =>
                        handleSettingsChange('adminEmail', e.target.value)
                      }
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-pink/50"
                    />
                  </div>
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => onUpdateSettings(settingsDraft)}
                    className="px-6 py-2 bg-brand-pink text-white font-bold rounded-lg hover:bg-brand-pink/90 transition-colors"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Password Section */}
          {settingsTab === 'Security' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                <Lock className="w-5 h-5 mr-2 text-brand-pink" />
                Change Password
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                    Current Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-pink/50"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      New Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-pink/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-brand-pink/50"
                    />
                  </div>
                </div>
                <div className="pt-4">
                  <button className="px-6 py-2 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-colors">
                    Update Password
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* About Us Section */}
          {settingsTab === 'About' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                <Info className="w-5 h-5 mr-2 text-brand-pink" />
                About Us Content
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                    About Us Description
                  </label>
                  <textarea
                    rows={8}
                    value={settingsDraft.aboutUs}
                    onChange={(e) =>
                      handleSettingsChange('aboutUs', e.target.value)
                    }
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-pink/50 text-sm"
                  />
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => onUpdateSettings(settingsDraft)}
                    className="w-full py-3 bg-brand-pink text-white font-bold rounded-xl hover:bg-brand-pink/90 transition-colors shadow-lg shadow-brand-pink/20"
                  >
                    Save About Us
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Privacy Policy Section */}
          {settingsTab === 'Privacy' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                <Shield className="w-5 h-5 mr-2 text-brand-pink" />
                Privacy Policy
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                    Privacy Policy Content
                  </label>
                  <textarea
                    rows={12}
                    value={settingsDraft.privacyPolicy}
                    onChange={(e) =>
                      handleSettingsChange('privacyPolicy', e.target.value)
                    }
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-pink/50 text-sm"
                  />
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => onUpdateSettings(settingsDraft)}
                    className="w-full py-3 bg-brand-pink text-white font-bold rounded-xl hover:bg-brand-pink/90 transition-colors shadow-lg shadow-brand-pink/20"
                  >
                    Save Privacy Policy
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Terms of Service Section */}
          {settingsTab === 'Terms' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-brand-pink" />
                Terms of Service
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                    Terms of Service Content
                  </label>
                  <textarea
                    rows={12}
                    value={settingsDraft.termsOfService}
                    onChange={(e) =>
                      handleSettingsChange('termsOfService', e.target.value)
                    }
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-pink/50 text-sm"
                  />
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => onUpdateSettings(settingsDraft)}
                    className="w-full py-3 bg-brand-pink text-white font-bold rounded-xl hover:bg-brand-pink/90 transition-colors shadow-lg shadow-brand-pink/20"
                  >
                    Save Terms of Service
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
