import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Package,
  XCircle,
} from 'lucide-react';
import { api, formatCurrency } from '../../../lib/api';
import { formatDate } from '../../../utils/format';
import { DashboardSkeleton } from '../../../components/common/Skeletons';
import { StatusBadge } from '../../../components/common/StatusBadge';
import { EmptyState } from '../../../components/common/EmptyState';

export const CustomerOverviewPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/analytics/customer')
      .then((res) => setData(res.data?.data || null))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardSkeleton />;

  const stats = data?.stats || {};
  const recentOrders = data?.recentOrders || [];
  const spendingTrend = data?.spendingTrend || [];

  const cards = [
    { label: 'Total Orders', value: stats.totalOrders || 0, icon: Package, tint: 'bg-brand-50 text-brand-700' },
    { label: 'Pending Orders', value: stats.pendingOrders || 0, icon: Clock, tint: 'bg-amber-50 text-amber-700' },
    { label: 'Completed Orders', value: stats.completedOrders || 0, icon: CheckCircle2, tint: 'bg-emerald-50 text-emerald-700' },
    { label: 'Cancelled Orders', value: stats.cancelledOrders || 0, icon: XCircle, tint: 'bg-rose-50 text-rose-700' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Customer Overview
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Track your grocery orders, spending summary, and active deliveries.
          </p>
        </div>
        <Link to="/shop" className="gb-btn-primary">
          Order Fresh Groceries <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="gb-stat-card">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {c.label}
                </p>
                <p className="mt-2 font-display text-3xl font-extrabold text-slate-900">
                  {c.value}
                </p>
              </div>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${c.tint}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart */}
      <div className="gb-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Monthly Grocery Spending
          </h3>
          <span className="text-xs font-semibold text-brand-700 bg-brand-50 px-3 py-1 rounded-full">
            Total Spent: {formatCurrency(stats.totalSpent || 0)}
          </span>
        </div>
        {spendingTrend.length === 0 ? (
          <p className="text-sm text-slate-500 py-10 text-center">
            Place your first order to see your monthly grocery spending chart.
          </p>
        ) : (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={spendingTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(val) => formatCurrency(val)} />
                <Bar dataKey="spent" name="Spent" fill="#15803D" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Recent Orders */}
      <div className="gb-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-lg font-bold text-slate-900">Recent Orders</h3>
          <Link to="/dashboard/orders" className="text-xs font-bold text-brand-700 hover:underline">
            View All Orders
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <EmptyState
            title="No orders yet"
            description="Your grocery order history will appear here once you place an order."
            actionLabel="Start Shopping"
            actionTo="/shop"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                  <th className="pb-3 pr-4">Order #</th>
                  <th className="pb-3 pr-4">Store</th>
                  <th className="pb-3 pr-4">Date</th>
                  <th className="pb-3 pr-4">Total</th>
                  <th className="pb-3 pr-4">Payment</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentOrders.map((o) => (
                  <tr key={o._id}>
                    <td className="py-3.5 pr-4 font-mono font-bold text-slate-900">{o.orderNumber}</td>
                    <td className="py-3.5 pr-4 text-slate-700">{o.storeName}</td>
                    <td className="py-3.5 pr-4 text-slate-500">{formatDate(o.createdAt)}</td>
                    <td className="py-3.5 pr-4 font-bold text-brand-700">{formatCurrency(o.totalAmount)}</td>
                    <td className="py-3.5 pr-4"><StatusBadge status={o.paymentStatus} /></td>
                    <td className="py-3.5"><StatusBadge status={o.orderStatus} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
