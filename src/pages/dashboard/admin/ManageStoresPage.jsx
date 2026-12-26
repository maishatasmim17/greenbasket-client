import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { MapPin, Power, Store } from 'lucide-react';
import { api, formatCurrency, getErrorMessage } from '../../../lib/api';
import { DashboardSkeleton } from '../../../components/common/Skeletons';
import { StatusBadge } from '../../../components/common/StatusBadge';

export const ManageStoresPage = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadStores = () => {
    setLoading(true);
    api
      .get('/stores?includeInactive=true')
      .then((res) => setStores(res.data?.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadStores();
  }, []);

  const toggleActive = async (store) => {
    try {
      await api.patch(`/stores/${store._id}`, { isActive: !store.isActive });
      toast.success(`Store ${!store.isActive ? 'activated' : 'paused'}.`);
      loadStores();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Partner Grocery Stores
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Monitor active marketplace stores, assigned managers, and product counts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {stores.map((s) => (
          <div key={s._id} className="gb-card overflow-hidden flex flex-col">
            <div className="h-32 bg-brand-900 relative overflow-hidden">
              <img src={s.banner || s.logo} alt={s.name} className="w-full h-full object-cover opacity-80" />
              <div className="absolute top-3 right-3">
                <StatusBadge status={s.isActive ? 'active' : 'inactive'} />
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <img
                  src={s.logo}
                  alt={s.name}
                  className="w-12 h-12 rounded-xl object-cover border border-brand-100 -mt-9 relative bg-white shadow"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-lg font-bold text-slate-900 truncate">{s.name}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-500" /> {s.address}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-600 line-clamp-2">{s.description}</p>
              <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-600 pt-2 border-t border-slate-100">
                <span className="inline-flex items-center gap-1">
                  <Store className="w-3.5 h-3.5 text-brand-600" /> {s.productCount || 0} products
                </span>
                <span>Delivery: {formatCurrency(s.deliveryFee)}</span>
                <span>Manager: {s.managerId?.name || 'Unassigned'}</span>
              </div>
              <div className="mt-auto pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => toggleActive(s)}
                  className={s.isActive ? 'gb-btn-danger py-1.5 px-3 text-xs' : 'gb-btn-accent py-1.5 px-3 text-xs'}
                >
                  <Power className="w-3.5 h-3.5" /> {s.isActive ? 'Pause Store' : 'Activate Store'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
