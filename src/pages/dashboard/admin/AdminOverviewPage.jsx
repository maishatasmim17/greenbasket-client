import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  DollarSign,
  Package,
  Store,
  UserCheck,
  Users,
} from 'lucide-react';
import { api, formatCurrency } from '../../../lib/api';
import { formatDate } from '../../../utils/format';
import { DashboardSkeleton } from '../../../components/common/Skeletons';
import { StatusBadge } from '../../../components/common/StatusBadge';

export const AdminOverviewPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/analytics/admin')
      .then((res) => setData(res.data?.data || null))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardSkeleton />;

  const s = data?.stats || {};
  const cards = [
    { label: 'Total Customers', value: s.totalCustomers || 0, icon: Users, tint: 'bg-sky-50 text-sky-700' },
    { label: 'Store Managers', value: s.totalStoreManagers || 0, icon: UserCheck, tint: 'bg-indigo-50 text-indigo-700' },
    { label: 'Total Stores', value: s.totalStores || 0, icon: Store, tint: 'bg-brand-50 text-brand-700' },
    { label: 'Total Products', value: s.totalProducts || 0, icon: Package, tint: 'bg-emerald-50 text-emerald-700' },
    { label: 'Total Orders', value: s.totalOrders || 0, icon: ClipboardList, tint: 'bg-violet-50 text-violet-700' },
    { label: 'Pending Orders', value: s.pendingOrders || 0, icon: Clock, tint: 'bg-amber-50 text-amber-700' },
    { label: 'Delivered Orders', value: s.deliveredOrders || 0, icon: CheckCircle2, tint: 'bg-emerald-50 text-emerald-700' },
    { label: 'Total Revenue', value: formatCurrency(s.totalRevenue || 0), icon: DollarSign, tint: 'bg-brand-700 text-white' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Admin Overview
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Real-time platform metrics aggregated directly from MongoDB.
        </p>
      </div>

      {/* 8 Required KPIs */}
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="gb-card p-6">
          <h3 className="font-display text-lg font-bold text-slate-900 mb-4">
            Revenue Trend (Paid Transactions)
          </h3>
          {(data?.monthlyTrend || []).length === 0 ? (
            <p className="text-sm text-slate-500 py-14 text-center">No trend data yet.</p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.monthlyTrend}>
                  <defs>
                    <linearGradient id="adminRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#15803D" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#15803D" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(val) => formatCurrency(val)} />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    name="Revenue"
                    stroke="#14532D"
                    strokeWidth={2.5}
                    fill="url(#adminRev)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="gb-card p-6">
          <h3 className="font-display text-lg font-bold text-slate-900 mb-4">
            Products by Category
          </h3>
          {(data?.categoryBreakdown || []).length === 0 ? (
            <p className="text-sm text-slate-500 py-14 text-center">No category data yet.</p>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.categoryBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="products" name="Products" fill="#16A34A" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="gb-card p-6">
        <h3 className="font-display text-lg font-bold text-slate-900 mb-4">
          Recent Platform Orders
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                <th className="pb-3 pr-4">Order #</th>
                <th className="pb-3 pr-4">Store</th>
                <th className="pb-3 pr-4">Customer</th>
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3 pr-4">Amount</th>
                <th className="pb-3 pr-4">Payment</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(data?.recentOrders || []).map((o) => (
                <tr key={o._id}>
                  <td className="py-3 pr-4 font-mono font-bold">{o.orderNumber}</td>
                  <td className="py-3 pr-4 text-slate-700">{o.storeName}</td>
                  <td className="py-3 pr-4">{o.customer?.name || o.shippingInfo?.name}</td>
                  <td className="py-3 pr-4 text-slate-500">{formatDate(o.createdAt)}</td>
                  <td className="py-3 pr-4 font-bold text-brand-700">{formatCurrency(o.totalAmount)}</td>
                  <td className="py-3 pr-4"><StatusBadge status={o.paymentStatus} /></td>
                  <td className="py-3"><StatusBadge status={o.orderStatus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
