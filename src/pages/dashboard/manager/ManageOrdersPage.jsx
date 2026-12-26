import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { ClipboardList } from 'lucide-react';
import { api, formatCurrency, getErrorMessage } from '../../../lib/api';
import { formatDate, ORDER_STATUS_OPTIONS } from '../../../utils/format';
import { StatusBadge } from '../../../components/common/StatusBadge';
import { DashboardSkeleton } from '../../../components/common/Skeletons';
import { EmptyState } from '../../../components/common/EmptyState';

export const ManageOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const loadOrders = () => {
    setLoading(true);
    const query = statusFilter !== 'all' ? `?status=${statusFilter}` : '';
    api
      .get(`/orders/store-orders${query}`)
      .then((res) => setOrders(res.data?.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOrders();
  }, [statusFilter]);

  const handleStatusChange = async (orderId, nextStatus) => {
    try {
      const { data } = await api.patch(`/orders/${orderId}/status`, {
        orderStatus: nextStatus,
      });
      toast.success(data?.message || 'Order status updated!');
      loadOrders();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Manage Store Orders
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Confirm incoming orders, prepare groceries, and update delivery statuses.
          </p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="gb-input w-48"
        >
          <option value="all">All Statuses</option>
          {ORDER_STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No store orders found"
          description="Incoming customer orders assigned to your store will appear here."
        />
      ) : (
        <div className="gb-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-canvas border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3.5 px-4">Order #</th>
                  <th className="py-3.5 px-4">Customer</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Items</th>
                  <th className="py-3.5 px-4">Total</th>
                  <th className="py-3.5 px-4">Payment</th>
                  <th className="py-3.5 px-4">Order Status</th>
                  <th className="py-3.5 px-4">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((o) => (
                  <tr key={o._id} className="hover:bg-brand-50/30">
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                      {o.orderNumber}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-900">
                        {o.shippingInfo?.name || o.customer?.name}
                      </p>
                      <p className="text-xs text-slate-500">{o.shippingInfo?.phone}</p>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">{formatDate(o.createdAt)}</td>
                    <td className="py-3.5 px-4 text-slate-700">{o.items?.length || 0} item(s)</td>
                    <td className="py-3.5 px-4 font-bold text-brand-700">
                      {formatCurrency(o.totalAmount)}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={o.paymentStatus} />
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={o.orderStatus} />
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={o.orderStatus}
                        onChange={(e) => handleStatusChange(o._id, e.target.value)}
                        className="gb-input py-1.5 text-xs min-w-[155px]"
                      >
                        {ORDER_STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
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
