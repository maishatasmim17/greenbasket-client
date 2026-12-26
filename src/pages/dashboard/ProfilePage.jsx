import { useState } from 'react';
import toast from 'react-hot-toast';
import { Loader2, Save, Shield, Store } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getErrorMessage } from '../../lib/api';

export const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    photoURL: user?.photoURL || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(form);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Profile Management
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          View and keep your personal contact details up to date.
        </p>
      </div>

      <div className="gb-card p-6 flex flex-col sm:flex-row items-center gap-5">
        <img
          src={
            form.photoURL ||
            user?.photoURL ||
            'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&h=160&fit=crop'
          }
          alt={user?.name}
          className="w-20 h-20 rounded-2xl object-cover border-2 border-brand-100"
        />
        <div className="text-center sm:text-left">
          <h3 className="font-display text-xl font-bold text-slate-900">{user?.name}</h3>
          <p className="text-sm text-slate-500">{user?.email}</p>
          <div className="mt-2 flex flex-wrap justify-center sm:justify-start gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold border border-brand-100 capitalize">
              <Shield className="w-3 h-3" /> {user?.role}
            </span>
            {user?.storeId?.name && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-harvest-50 text-harvest-700 text-xs font-semibold border border-harvest-100">
                <Store className="w-3 h-3" /> {user.storeId.name}
              </span>
            )}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="gb-card p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="gb-label">Full Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="gb-input"
            />
          </div>
          <div>
            <label className="gb-label">Email Address (Read-only)</label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="gb-input bg-slate-50 text-slate-500 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="gb-label">Phone Number</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              placeholder="+880 17XX-XXXXXX"
              className="gb-input"
            />
          </div>
          <div>
            <label className="gb-label">Profile Photo URL</label>
            <input
              type="url"
              value={form.photoURL}
              onChange={(e) => setForm((f) => ({ ...f, photoURL: e.target.value }))}
              placeholder="https://..."
              className="gb-input"
            />
          </div>
        </div>

        <div>
          <label className="gb-label">Default Delivery Address</label>
          <textarea
            rows={3}
            value={form.address}
            onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
            placeholder="House, road, area, city..."
            className="gb-input"
          />
        </div>

        <div className="pt-2">
          <button type="submit" disabled={saving} className="gb-btn-primary">
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" /> Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
