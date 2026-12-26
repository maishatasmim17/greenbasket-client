import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Power, Store, Users } from 'lucide-react';
import { api, getErrorMessage } from '../../../lib/api';
import { formatDate } from '../../../utils/format';
import { DashboardSkeleton } from '../../../components/common/Skeletons';
import { StatusBadge } from '../../../components/common/StatusBadge';
import { EmptyState } from '../../../components/common/EmptyState';

export const ManageManagersPage = () => {
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadManagers = () => {
    setLoading(true);
    api
      .get('/admin/managers')
      .then((res) => setManagers(res.data?.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadManagers();
  }, []);

  const toggleStatus = async (manager) => {
    try {
      const { data } = await api.patch(`/admin/managers/${manager._id}/status`, {
        isActive: !manager.isActive,
      });
      toast.success(data?.message || 'Status updated.');
      loadManagers();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Manage Store Managers
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          View all registered store managers and activate or deactivate their accounts.
        </p>
      </div>

      {managers.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No store managers registered yet"
          description="Registered store managers will appear here for approval and monitoring."
        />
      ) : (
        <div className="gb-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-canvas border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3.5 px-4">Manager</th>
                  <th className="py-3.5 px-4">Assigned Store</th>
                  <th className="py-3.5 px-4">Products</th>
                  <th className="py-3.5 px-4">Joined</th>
                  <th className="py-3.5 px-4">Account Status</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {managers.map((m) => (
                  <tr key={m._id} className="hover:bg-brand-50/30">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={m.photoURL}
                          alt={m.name}
                          className="w-10 h-10 rounded-xl object-cover"
                        />
                        <div>
                          <p className="font-bold text-slate-900">{m.name}</p>
                          <p className="text-xs text-slate-500">{m.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                        <Store className="w-4 h-4 text-brand-600" />
                        {m.storeId?.name || 'Unassigned'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-700">
                      {m.productCount || 0}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">{formatDate(m.createdAt)}</td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={m.isActive ? 'active' : 'inactive'} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => toggleStatus(m)}
                        className={m.isActive ? 'gb-btn-danger py-1.5 px-3 text-xs' : 'gb-btn-accent py-1.5 px-3 text-xs'}
                      >
                        <Power className="w-3.5 h-3.5" />
                        {m.isActive ? 'Deactivate' : 'Activate'}
                      </button>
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
