import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  CreditCard,
  Loader2,
  MapPin,
  ShieldCheck,
  Tag,
  Truck,
} from 'lucide-react';
import { api, formatCurrency, getErrorMessage } from '../../../lib/api';
import { useAuth } from '../../../context/AuthContext';
import { useCart } from '../../../context/CartContext';
import { EmptyState } from '../../../components/common/EmptyState';

export const CheckoutPage = () => {
  const { user } = useAuth();
  const { cart, clearCartState } = useCart();
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    note: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [applyingCoupon, setApplyingCoupon] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [demoModal, setDemoModal] = useState(null);

  if (!cart.items || cart.items.length === 0) {
    return (
      <EmptyState
        title="No items ready for checkout"
        description="Your shopping cart is empty. Add groceries before checking out."
        actionLabel="Go to Shop"
        actionTo="/shop"
      />
    );
  }

  const discount = appliedCoupon?.discountAmount || 0;
  const payableTotal = Math.max(0, cart.subtotal - discount + cart.deliveryCharge);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setApplyingCoupon(true);
    try {
      const { data } = await api.post('/coupons/validate', {
        code: couponCode.trim(),
        subtotal: cart.subtotal,
      });
      setAppliedCoupon(data.data);
      toast.success(data.message);
    } catch (err) {
      setAppliedCoupon(null);
      toast.error(getErrorMessage(err));
    } finally {
      setApplyingCoupon(false);
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!shipping.name.trim() || !shipping.phone.trim() || !shipping.address.trim()) {
      toast.error('Please fill out your full delivery address information.');
      return;
    }

    setPlacing(true);
    try {
      if (paymentMethod === 'cod') {
        const { data } = await api.post('/orders', {
          shippingInfo: shipping,
          couponCode: appliedCoupon?.code || undefined,
        });
        toast.success(data?.message || 'Order placed successfully!');
        clearCartState();
        navigate('/dashboard/orders');
      } else if (paymentMethod === 'stripe') {
        const { data } = await api.post('/payments/stripe/create-checkout-session', {
          shippingInfo: shipping,
          couponCode: appliedCoupon?.code || undefined,
        });
        if (data?.sandboxConfigured && data?.url) {
          window.location.href = data.url;
        } else {
          setDemoModal({ ...data, label: 'Stripe Test Mode' });
        }
      } else {
        const { data } = await api.post('/payments/sslcommerz/init', {
          shippingInfo: shipping,
          couponCode: appliedCoupon?.code || undefined,
        });
        if (data?.sandboxConfigured && data?.gatewayUrl) {
          window.location.href = data.gatewayUrl;
        } else {
          // Graceful sandbox demo modal when SSLCommerz env keys aren't configured yet
          setDemoModal({ ...data, label: 'SSLCommerz Sandbox Mode' });
        }
      }
    } catch (err) {
      toast.error(getErrorMessage(err, 'Checkout failed. Please review your details.'));
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">Checkout</h2>
        <p className="text-sm text-slate-500 mt-1">
          Enter your delivery address and choose your preferred payment method.
        </p>
      </div>

      <form onSubmit={handleCheckout} className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Delivery + Payment */}
        <div className="xl:col-span-7 space-y-6">
          {/* Delivery Address */}
          <div className="gb-card p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-brand-600" /> Delivery Address Form
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="gb-label">Customer Name *</label>
                <input
                  type="text"
                  required
                  value={shipping.name}
                  onChange={(e) => setShipping((s) => ({ ...s, name: e.target.value }))}
                  placeholder="Full name"
                  className="gb-input"
                />
              </div>
              <div>
                <label className="gb-label">Contact Number *</label>
                <input
                  type="tel"
                  required
                  value={shipping.phone}
                  onChange={(e) => setShipping((s) => ({ ...s, phone: e.target.value }))}
                  placeholder="+880 17XX-XXXXXX"
                  className="gb-input"
                />
              </div>
            </div>
            <div>
              <label className="gb-label">Full Delivery Address *</label>
              <textarea
                rows={3}
                required
                value={shipping.address}
                onChange={(e) => setShipping((s) => ({ ...s, address: e.target.value }))}
                placeholder="House, Road, Floor, Area, City..."
                className="gb-input"
              />
            </div>
            <div>
              <label className="gb-label">Delivery Instructions (Optional)</label>
              <input
                type="text"
                value={shipping.note}
                onChange={(e) => setShipping((s) => ({ ...s, note: e.target.value }))}
                placeholder="e.g., Leave at reception or call upon arrival"
                className="gb-input"
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="gb-card p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-brand-600" /> Payment Method
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-brand-700 bg-brand-50/70'
                    : 'border-slate-200 hover:border-brand-200'
                }`}
              >
                <Truck className="w-5 h-5 text-brand-700 mb-2" />
                <p className="font-bold text-slate-900 text-sm">Cash on Delivery</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Pay in cash when groceries arrive.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('stripe')}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  paymentMethod === 'stripe'
                    ? 'border-brand-700 bg-brand-50/70'
                    : 'border-slate-200 hover:border-brand-200'
                }`}
              >
                <CreditCard className="w-5 h-5 text-indigo-600 mb-2" />
                <p className="font-bold text-slate-900 text-sm">Stripe Card Pay</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Visa, Mastercard &amp; global cards.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('sslcommerz')}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  paymentMethod === 'sslcommerz'
                    ? 'border-brand-700 bg-brand-50/70'
                    : 'border-slate-200 hover:border-brand-200'
                }`}
              >
                <ShieldCheck className="w-5 h-5 text-emerald-600 mb-2" />
                <p className="font-bold text-slate-900 text-sm">SSLCommerz Online</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  bKash, Nagad &amp; local banking.
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="xl:col-span-5 gb-card p-6 space-y-5 sticky top-24">
          <h3 className="font-display text-xl font-bold text-slate-900">Order Summary</h3>

          <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
            {cart.items.map((it) => (
              <div key={it.productId} className="flex items-center gap-3 text-sm">
                <img
                  src={it.image}
                  alt={it.name}
                  className="w-11 h-11 rounded-lg object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 truncate">{it.name}</p>
                  <p className="text-xs text-slate-500">
                    {it.quantity} × {formatCurrency(it.unitPrice)}
                  </p>
                </div>
                <span className="font-bold text-slate-800">{formatCurrency(it.lineTotal)}</span>
              </div>
            ))}
          </div>

          {/* Coupon Input */}
          <div className="pt-3 border-t border-slate-100">
            <label className="text-xs font-bold text-slate-600 flex items-center gap-1 mb-1.5">
              <Tag className="w-3.5 h-3.5 text-brand-600" /> Promo / Coupon Code (try FRESH10)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                placeholder="Enter code"
                className="gb-input py-2 uppercase"
              />
              <button
                type="button"
                disabled={applyingCoupon}
                onClick={handleApplyCoupon}
                className="gb-btn-secondary py-2 px-4 shrink-0"
              >
                {applyingCoupon ? '...' : 'Apply'}
              </button>
            </div>
            {appliedCoupon && (
              <p className="mt-1.5 text-xs font-semibold text-emerald-600">
                Coupon {appliedCoupon.code} applied (-{formatCurrency(appliedCoupon.discountAmount)})
              </p>
            )}
          </div>

          <div className="space-y-2 text-sm border-t border-slate-100 pt-4">
            <div className="flex justify-between">
              <span className="text-slate-500">Subtotal</span>
              <span className="font-semibold">{formatCurrency(cart.subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Coupon Discount</span>
                <span>-{formatCurrency(discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-slate-500">Delivery Charge</span>
              <span className="font-semibold">{formatCurrency(cart.deliveryCharge)}</span>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-slate-100">
              <span className="font-bold text-slate-900">Final Payable</span>
              <span className="font-display text-2xl font-extrabold text-brand-700">
                {formatCurrency(payableTotal)}
              </span>
            </div>
          </div>

          <button type="submit" disabled={placing} className="gb-btn-primary w-full py-3.5">
            {placing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Processing...
              </>
            ) : paymentMethod === 'cod' ? (
              `Place Order (${formatCurrency(payableTotal)})`
            ) : paymentMethod === 'stripe' ? (
              `Pay with Stripe (${formatCurrency(payableTotal)})`
            ) : (
              `Pay with SSLCommerz (${formatCurrency(payableTotal)})`
            )}
          </button>
        </div>
      </form>

      {/* Sandbox Callback Simulator Modal (only shown when gateway env keys aren't configured yet) */}
      {demoModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="gb-card max-w-md w-full p-6 space-y-4">
            <span className="gb-eyebrow">{demoModal.label || 'Payment Sandbox Mode'}</span>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Simulate Payment Result
            </h3>
            <p className="text-sm text-slate-600">
              {demoModal.message}
            </p>
            <div className="rounded-xl bg-canvas p-3 text-xs space-y-1 border border-slate-100">
              <p><strong>Transaction ID:</strong> {demoModal.transactionId}</p>
              <p><strong>Amount:</strong> {formatCurrency(demoModal.amount)}</p>
            </div>
            <div className="grid grid-cols-1 gap-2 pt-2">
              <a href={demoModal.demoSuccessUrl} className="gb-btn-accent w-full">
                Confirm Success Payment
              </a>
              <a href={demoModal.demoFailUrl} className="gb-btn-danger w-full">
                Simulate Failed Payment
              </a>
              <a href={demoModal.demoCancelUrl} className="gb-btn-secondary w-full">
                Cancel Payment
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
