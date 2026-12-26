import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  Clock,
  DollarSign,
  Package,
  PackageCheck,
  PackageX,
} from 'lucide-react';
import { api, formatCurrency } from '../../../lib/api';
import { formatDate } from '../../../utils/format';
import { DashboardSkeleton } from '../../../components/common/Skeletons';
import { StatusBadge } from '../../../components/common/StatusBadge';
import { useAuth } from '../../../context/AuthContext';

const PIE_COLORS = ['#15803D', '#F59E0B', '#3B82F6', '#8B5CF6', '#EC4899', '#EF4444'];

export const ManagerOverviewPage = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/analytics/manager')
      .then((res) => setData(res.data?.data || null))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardSkeleton />;

  const s = data?.stats || {};
  const cards = [
    { label: 'Total Products', value: s.totalProducts || 0, icon: Package, tint: 'bg-brand-50 text-brand-700' },
    { label: 'Available Products', value: s.availableProducts || 0, icon: PackageCheck, tint: 'bg-emerald-50 text-emerald-700' },
    { label: 'Low Stock (≤10)', value: s.lowStockProducts || 0, icon: AlertTriangle, tint: 'bg-amber-50 text-amber-700' },
    { label: 'Out of Stock', value: s.outOfStockProducts || 0, icon: PackageX, tint: 'bg-rose-50 text-rose-700' },
    { label: 'Total Orders', value: s.totalOrders || 0, icon: ClipboardList, tint: 'bg-sky-50 text-sky-700' },
    { label: 'Pending Orders', value: s.pendingOrders || 0, icon: Clock, tint: 'bg-orange-50 text-orange-700' },
    { label: 'Completed Orders', value: s.completedOrders || 0, icon: CheckCircle2, tint: 'bg-emerald-50 text-emerald-700' },
    { label: 'Total Sales', value: formatCurrency(s.totalSales || 0), icon: DollarSign, tint: 'bg-brand-700 text-white' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Store Manager Overview
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Live inventory health and sales analytics for{' '}
          <strong className="text-brand-700">{user?.storeId?.name || 'your store'}</strong>.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="gb-stat-card">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {c.label}
                </p>
                <p className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {c.value}
                </p>
              </div>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${c.tint}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 gb-card p-6">
          <h3 className="font-display text-lg font-bold text-slate-900 mb-4">
            Monthly Store Sales
          </h3>
          {(data?.monthlySales || []).length === 0 ? (
            <p className="text-sm text-slate-500 py-14 text-center">No sales data yet.</p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.monthlySales}>
                  <defs>
                    <linearGradient id="mgrSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#16A34A" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(val) => formatCurrency(val)} />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    name="Sales"
                    stroke="#15803D"
                    strokeWidth={2.5}
                    fill="url(#mgrSales)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="gb-card p-6">
          <h3 className="font-display text-lg font-bold text-slate-900 mb-4">
            Order Status Split
          </h3>
          {(data?.statusBreakdown || []).length === 0 ? (
            <p className="text-sm text-slate-500 py-14 text-center">No orders yet.</p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.statusBreakdown}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={78}
                    paddingAngle={3}
                  >
                    {data.statusBreakdown.map((_, idx) => (
                      <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Recent Store Orders */}
      <div className="gb-card p-6">
        <h3 className="font-display text-lg font-bold text-slate-900 mb-4">Recent Store Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                <th className="pb-3 pr-4">Order #</th>
                <th className="pb-3 pr-4">Customer</th>
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3 pr-4">Total</th>
                <th className="pb-3 pr-4">Payment</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(data?.recentOrders || []).length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No incoming orders yet.
                  </td>
                </tr>
              ) : (
                data.recentOrders.map((o) => (
                  <tr key={o._id}>
                    <td className="py-3 pr-4 font-mono font-bold text-slate-900">{o.orderNumber}</td>
                    <td className="py-3 pr-4">{o.customer?.name || o.shippingInfo?.name}</td>
                    <td className="py-3 pr-4 text-slate-500">{formatDate(o.createdAt)}</td>
                    <td className="py-3 pr-4 font-bold text-brand-700">{formatCurrency(o.totalAmount)}</td>
                    <td className="py-3 pr-4"><StatusBadge status={o.paymentStatus} /></td>
                    <td className="py-3"><StatusBadge status={o.orderStatus} /></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
