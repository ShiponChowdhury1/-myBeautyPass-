import React from 'react';
import { Search, CreditCard, Trash2, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { PageHeader } from '../common';
import { User, SubscriptionStatus } from '../../types';

interface UsersProps {
  users: User[];
  onDeleteUser: (id: string) => void;
  onTogglePremium: (id: string, status: SubscriptionStatus) => void;
  searchValue: string;
  cityFilter: string;
  subFilter: string;
  onSearchChange: (value: string) => void;
  onCityFilterChange: (value: string) => void;
  onSubFilterChange: (value: string) => void;
  onFetchUsers?: (params?: { search?: string; city?: string; status?: string }) => void;
  loading?: boolean;
  error?: string | null;
}

export const UsersSection: React.FC<UsersProps> = ({
  users,
  onDeleteUser,
  onTogglePremium,
  searchValue,
  cityFilter,
  subFilter,
  onSearchChange,
  onCityFilterChange,
  onSubFilterChange,
  onFetchUsers,
  loading,
  error,
}) => {
  React.useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (onFetchUsers) {
        onFetchUsers({
          search: searchValue,
          city: cityFilter,
          status: subFilter,
        });
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchValue, cityFilter, subFilter, onFetchUsers]);

  const filteredUsers = onFetchUsers
    ? users
    : users.filter((u) => {
        const matchesSearch =
          u.name.toLowerCase().includes(searchValue.toLowerCase()) ||
          u.email.toLowerCase().includes(searchValue.toLowerCase());
        const matchesCity = cityFilter === 'All' || u.city === cityFilter;
        const matchesSub = subFilter === 'All' || u.subscriptionStatus === subFilter;
        return matchesSearch && matchesCity && matchesSub;
      });

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <PageHeader
        title="User Management"
        description="View, manage, and update subscription statuses for all registered users."
      />

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-pink/50 outline-none"
          />
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
          <select
            value={cityFilter}
            onChange={(e) => onCityFilterChange(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none w-full sm:w-auto"
          >
            <option value="All">All Cities</option>
            <option value="New York">New York</option>
            <option value="Los Angeles">Los Angeles</option>
            <option value="Chicago">Chicago</option>
          </select>
          <select
            value={subFilter}
            onChange={(e) => onSubFilterChange(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none w-full sm:w-auto"
          >
            <option value="All">All Status</option>
            <option value="Premium">Premium</option>
            <option value="Free">Free</option>
            <option value="Expired">Expired</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-500">
              <Loader2 className="w-8 h-8 animate-spin text-brand-pink mb-2" />
              <span>Loading users...</span>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-12 text-rose-500">
              <span>Error: {error}</span>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-500">
              <span>No users found.</span>
            </div>
          ) : (
            <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-bottom border-slate-200">
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Email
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
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center mr-3 text-slate-600 font-bold text-xs">
                        {user.name.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-slate-900">
                        {user.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {user.city}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        'px-2 py-1 text-xs font-medium rounded-full',
                        user.subscriptionStatus === 'Premium'
                          ? 'bg-brand-purple/10 text-brand-purple'
                          : user.subscriptionStatus === 'Free'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-slate-100 text-slate-600'
                      )}
                    >
                      {user.subscriptionStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() =>
                          onTogglePremium(
                            user.id,
                            user.subscriptionStatus === 'Premium'
                              ? 'Free'
                              : 'Premium'
                          )
                        }
                        className="p-2 text-slate-400 hover:text-brand-pink rounded-lg hover:bg-brand-pink/5"
                        title="Toggle Premium"
                      >
                        <CreditCard className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteUser(user.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                        title="Delete User"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
