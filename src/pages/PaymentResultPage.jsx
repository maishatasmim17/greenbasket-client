import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Ban, CheckCircle2, XCircle } from 'lucide-react';
import { api, formatCurrency } from '../lib/api';
import { formatDateTime } from '../utils/format';
import { useCart } from '../context/CartContext';

const CONFIG = {
  success: {
    icon: CheckCircle2,
    iconBg: 'bg-emerald-50 text-emerald-600',
    title: 'Payment Successful!',
    description:
      'Thank you for shopping with GreenBasket. Your payment is verified and your store manager is preparing your groceries.',
  },
  fail: {
    icon: XCircle,
    iconBg: 'bg-rose-50 text-rose-600',
    title: 'Payment Failed',
    description:
      'Your payment could not be completed. No charge was finalized. Please try again or choose Cash on Delivery.',
  },
  cancel: {
    icon: Ban,
    iconBg: 'bg-amber-50 text-amber-600',
    title: 'Payment Cancelled',
    description:
      'You cancelled the payment session. Your cart items are still safe if you would like to try again.',
  },
};

export const PaymentResultPage = ({ variant = 'success' }) => {
  const [searchParams] = useSearchParams();
  const tranId = searchParams.get('tran_id');
  const [tx, setTx] = useState(null);
  const { fetchCart } = useCart();

  const cfg = CONFIG[variant] || CONFIG.success;
  const Icon = cfg.icon;

  useEffect(() => {
    if (variant === 'success') {
      fetchCart();
    }
    if (tranId) {
      api
        .get(`/payments/status/${encodeURIComponent(tranId)}`)
        .then(({ data }) => setTx(data?.data || null))
        .catch(() => {});
    }
  }, [tranId, variant, fetchCart]);

  return (
    <div className="gb-container py-16 flex justify-center">
      <div className="gb-card max-w-lg w-full p-8 text-center">
        <div
          className={`w-20 h-20 rounded-full ${cfg.iconBg} flex items-center justify-center mx-auto mb-5`}
        >
          <Icon className="w-10 h-10" />
        </div>
        <h1 className="font-display text-3xl font-extrabold text-slate-900">{cfg.title}</h1>
        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{cfg.description}</p>

        {tx && (
          <div className="mt-6 rounded-2xl bg-canvas border border-slate-100 p-4 text-left text-sm space-y-2">
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Transaction ID</span>
              <span className="font-mono font-bold text-slate-900">{tx.transactionId}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Order Number</span>
              <span className="font-semibold text-slate-900">{tx.orderNumber}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Amount</span>
              <span className="font-bold text-brand-700">{formatCurrency(tx.amount)}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Status</span>
              <span className="font-semibold capitalize">{tx.status}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Date &amp; Time</span>
              <span className="text-slate-700">{formatDateTime(tx.paidAt || tx.createdAt)}</span>
            </div>
          </div>
        )}

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {variant === 'success' ? (
            <Link to="/dashboard/orders" className="gb-btn-primary">
              Track My Orders
            </Link>
          ) : (
            <Link to="/dashboard/cart" className="gb-btn-primary">
              Return to Cart
            </Link>
          )}
          <Link to="/shop" className="gb-btn-secondary">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};
