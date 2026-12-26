import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Tag, Trash2 } from 'lucide-react';
import { api, formatCurrency, getErrorMessage } from '../../../lib/api';
import { formatDate } from '../../../utils/format';

export const ManageCouponsPage = () => {
  const [coupons, setCoupons] = useState([]);
  const [form, setForm] = useState({
    code: '',
    description: '',
    discountType: 'percent',
    discountValue: '10',
    minOrderAmount: '500',
    usageLimit: '100',
    expiresAt: '',
  });

  const loadCoupons = () => {
    api
      .get('/coupons')
      .then((res) => setCoupons(res.data?.data || []))
      .catch(() => {});
  };

  useEffect(() => {
    loadCoupons();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/coupons', form);
      toast.success('Coupon created!');
      setForm({
        code: '',
        description: '',
        discountType: 'percent',
        discountValue: '10',
        minOrderAmount: '500',
        usageLimit: '100',
        expiresAt: '',
      });
      loadCoupons();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this coupon?')) return;
    await api.delete(`/coupons/${id}`);
    toast.success('Coupon removed.');
    loadCoupons();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Coupon &amp; Discount Manager
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Create promo codes validated securely on the backend during checkout.
        </p>
      </div>

      <form onSubmit={handleCreate} className="gb-card p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="gb-label">Coupon Code *</label>
            <input
              type="text"
              required
              value={form.code}
              onChange={(e) => setForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))}
              placeholder="SAVE20"
              className="gb-input uppercase"
            />
          </div>
          <div>
            <label className="gb-label">Type</label>
            <select
              value={form.discountType}
              onChange={(e) => setForm((f) => ({ ...f, discountType: e.target.value }))}
              className="gb-input"
            >
              <option value="percent">Percentage (%)</option>
              <option value="fixed">Fixed Amount (৳)</option>
            </select>
          </div>
          <div>
            <label className="gb-label">Discount Value *</label>
            <input
              type="number"
              required
              min="1"
              value={form.discountValue}
              onChange={(e) => setForm((f) => ({ ...f, discountValue: e.target.value }))}
              className="gb-input"
            />
          </div>
          <div>
            <label className="gb-label">Min Order (৳)</label>
            <input
              type="number"
              min="0"
              value={form.minOrderAmount}
              onChange={(e) => setForm((f) => ({ ...f, minOrderAmount: e.target.value }))}
              className="gb-input"
            />
          </div>
          <div>
            <label className="gb-label">Usage Limit</label>
            <input
              type="number"
              min="1"
              value={form.usageLimit}
              onChange={(e) => setForm((f) => ({ ...f, usageLimit: e.target.value }))}
              className="gb-input"
            />
          </div>
          <div>
            <label className="gb-label">Expiry Date *</label>
            <input
              type="date"
              required
              value={form.expiresAt}
              onChange={(e) => setForm((f) => ({ ...f, expiresAt: e.target.value }))}
              className="gb-input"
            />
          </div>
        </div>
        <button type="submit" className="gb-btn-primary">
          <Plus className="w-4 h-4" /> Create Coupon
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map((c) => (
          <div key={c._id} className="gb-card p-5 space-y-2 relative">
            <button
              type="button"
              onClick={() => handleDelete(c._id)}
              className="absolute top-4 right-4 text-slate-400 hover:text-rose-600"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-harvest-100 text-harvest-700 font-mono font-bold text-xs">
              <Tag className="w-3.5 h-3.5" /> {c.code}
            </span>
            <p className="font-display text-xl font-extrabold text-slate-900">
              {c.discountType === 'percent' ? `${c.discountValue}% OFF` : `${formatCurrency(c.discountValue)} OFF`}
            </p>
            <p className="text-xs text-slate-500">
              Min order {formatCurrency(c.minOrderAmount)} · Used {c.usedCount}/{c.usageLimit}
            </p>
            <p className="text-xs text-slate-400">Expires: {formatDate(c.expiresAt)}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
