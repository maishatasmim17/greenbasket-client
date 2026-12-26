import { useEffect, useState } from 'react';
import { CreditCard, Search } from 'lucide-react';
import { api, formatCurrency } from '../../../lib/api';
import { formatDateTime } from '../../../utils/format';
import { DashboardSkeleton } from '../../../components/common/Skeletons';
import { StatusBadge } from '../../../components/common/StatusBadge';
import { EmptyState } from '../../../components/common/EmptyState';

export const ManageTransactionsPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [status, setStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (status !== 'all') params.set('status', status);
    if (search.trim()) params.set('search', search.trim());

    setLoading(true);
    api
      .get(`/payments/transactions?${params.toString()}`)
      .then((res) => setTransactions(res.data?.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [status, search]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Manage Transactions
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Audit SSLCommerz and Cash on Delivery payment records across the platform.
        </p>
      </div>

      {/* Filters */}
      <div className="gb-card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transaction or order #..."
            className="gb-input pl-10"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="gb-input sm:w-48"
        >
          <option value="all">All Payment Statuses</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {loading ? (
        <DashboardSkeleton />
      ) : transactions.length === 0 ? (
        <EmptyState
          icon={CreditCard}
          title="No payment transactions found"
          description="Try clearing the payment status filter or wait for customer orders."
        />
      ) : (
        <div className="gb-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-canvas border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="py-3.5 px-4">Transaction ID</th>
                  <th className="py-3.5 px-4">Order #</th>
                  <th className="py-3.5 px-4">Customer</th>
                  <th className="py-3.5 px-4">Gateway</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.map((t) => (
                  <tr key={t._id} className="hover:bg-brand-50/30">
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                      {t.transactionId}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-700">{t.orderNumber}</td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-900">{t.customer?.name || '—'}</p>
                      <p className="text-xs text-slate-500">{t.customer?.email}</p>
                    </td>
                    <td className="py-3.5 px-4 uppercase text-xs font-bold text-slate-600">
                      {t.gateway}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-brand-700">
                      {formatCurrency(t.amount)}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={t.status} />
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 text-xs">
                      {formatDateTime(t.paidAt || t.createdAt)}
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
