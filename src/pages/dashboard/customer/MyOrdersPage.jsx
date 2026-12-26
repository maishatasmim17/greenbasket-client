import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { ClipboardList, Store, XCircle } from 'lucide-react';
import { api, formatCurrency, getErrorMessage } from '../../../lib/api';
import { formatDateTime } from '../../../utils/format';
import { StatusBadge } from '../../../components/common/StatusBadge';
import { EmptyState } from '../../../components/common/EmptyState';
import { DashboardSkeleton } from '../../../components/common/Skeletons';

const TRACK_STEPS = [
  'pending',
  'confirmed',
  'processing',
  'ready_for_delivery',
  'out_for_delivery',
  'delivered',
];

export const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const loadOrders = () => {
    setLoading(true);
    api
      .get('/orders/my-orders')
      .then((res) => setOrders(res.data?.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleCancel = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    setCancellingId(orderId);
    try {
      const { data } = await api.patch(`/orders/${orderId}/cancel`, {
        reason: 'Cancelled by customer from dashboard.',
      });
      toast.success(data?.message || 'Order cancelled.');
      loadOrders();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">My Orders</h2>
        <p className="text-sm text-slate-500 mt-1">
          Track live delivery progress and view your past grocery orders.
        </p>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No orders have been placed yet"
          description="Once you place an order, you can track its delivery status right here."
          actionLabel="Browse Shop"
          actionTo="/shop"
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const stepIndex = TRACK_STEPS.indexOf(order.orderStatus);
            const canCancel = ['pending', 'confirmed'].includes(order.orderStatus);

            return (
              <div key={order._id} className="gb-card p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-bold text-slate-900">
                        {order.orderNumber}
                      </span>
                      <StatusBadge status={order.orderStatus} />
                      <StatusBadge status={order.paymentStatus} />
                    </div>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                      <Store className="w-3.5 h-3.5 text-brand-600" />
                      {order.storeName} · {formatDateTime(order.createdAt)} ·{' '}
                      <span className="uppercase">{order.paymentMethod}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-[11px] text-slate-400">Total Amount</p>
                      <p className="font-display text-xl font-extrabold text-brand-700">
                        {formatCurrency(order.totalAmount)}
                      </p>
                    </div>
                    {canCancel && (
                      <button
                        type="button"
                        disabled={cancellingId === order._id}
                        onClick={() => handleCancel(order._id)}
                        className="gb-btn-danger py-2 px-3 text-xs"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        {cancellingId === order._id ? 'Cancelling...' : 'Cancel'}
                      </button>
                    )}
                  </div>
                </div>

                {/* Progress Stepper */}
                {order.orderStatus !== 'cancelled' && (
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 py-1">
                    {TRACK_STEPS.map((st, idx) => {
                      const done = idx <= stepIndex;
                      return (
                        <div key={st} className="text-center">
                          <div
                            className={`h-1.5 rounded-full mb-1.5 ${
                              done ? 'bg-brand-500' : 'bg-slate-200'
                            }`}
                          />
                          <p
                            className={`text-[10px] font-semibold capitalize ${
                              done ? 'text-brand-700' : 'text-slate-400'
                            }`}
                          >
                            {st.replace(/_/g, ' ')}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {order.items?.map((it, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 rounded-xl bg-canvas p-2 border border-slate-100"
                    >
                      <img
                        src={it.image}
                        alt={it.name}
                        className="w-11 h-11 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{it.name}</p>
                        <p className="text-[11px] text-slate-500">
                          {it.quantity} × {formatCurrency(it.unitPrice)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
