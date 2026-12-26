import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Image,
  Loader2,
  Lock,
  Mail,
  Store,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../lib/api';
import { validatePassword } from '../utils/format';
import { isFirebaseConfigured, signInWithGooglePopup } from '../lib/firebase';
import { BrandLogo } from '../components/common/BrandLogo';

export const RegisterPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    photoURL: '',
    password: '',
    role: 'customer',
    storeName: '',
  });
  const [showPwd, setShowPwd] = useState(false);
  const [pwdErrors, setPwdErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const { register, googleLogin } = useAuth();
  const navigate = useNavigate();

  const handlePasswordChange = (value) => {
    setForm((f) => ({ ...f, password: value }));
    setPwdErrors(validatePassword(value));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validatePassword(form.password);
    if (errors.length > 0) {
      setPwdErrors(errors);
      toast.error(errors[0]);
      return;
    }

    setSubmitting(true);
    try {
      await register(form);
      navigate('/login');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Registration failed. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleRegister = async () => {
    try {
      if (!isFirebaseConfigured) {
        toast.error('Add Firebase keys in client .env to enable Google popup login.');
        return;
      }
      const gUser = await signInWithGooglePopup();
      await googleLogin({ ...gUser, role: form.role });
      navigate('/dashboard');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Google authentication failed.'));
    }
  };

  const checks = [
    { label: 'At least 6 characters', ok: form.password.length >= 6 },
    { label: 'At least one uppercase letter (A-Z)', ok: /[A-Z]/.test(form.password) },
    { label: 'At least one lowercase letter (a-z)', ok: /[a-z]/.test(form.password) },
  ];

  return (
    <div className="min-h-[calc(100vh-72px)] grid grid-cols-1 lg:grid-cols-2">
      {/* Left Visual */}
      <div className="hidden lg:flex relative bg-brand-900 text-white p-12 flex-col justify-between overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506617420156-8e4536971650?w=1200&h=1400&fit=crop"
          alt="Fresh grocery store"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/60 to-transparent" />
        <div className="relative z-10">
          <BrandLogo light size="lg" showTagline />
        </div>
        <div className="relative z-10 max-w-md space-y-3">
          <h2 className="font-display text-4xl font-extrabold leading-tight">
            Shop fresh or grow your grocery store online.
          </h2>
          <p className="text-brand-100/90 text-sm leading-relaxed">
            Register as a Normal User to order groceries effortlessly, or choose Store Manager to
            list products, manage stock, and fulfill neighborhood orders.
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex items-center justify-center p-6 sm:p-10 bg-canvas">
        <div className="w-full max-w-md gb-card p-7 sm:p-9">
          <div className="mb-6">
            <h1 className="font-display text-3xl font-extrabold text-slate-900">
              Create your account
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Join GreenBasket in seconds.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selection */}
            <div>
              <label className="gb-label">Register As</label>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { value: 'customer', label: 'Normal User', icon: User },
                  { value: 'manager', label: 'Store Manager', icon: Store },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = form.role === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, role: opt.value }))}
                      className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-semibold transition-all ${
                        active
                          ? 'bg-brand-700 text-white border-brand-700 shadow-soft'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="gb-label">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your full name"
                  className="gb-input pl-10"
                />
              </div>
            </div>

            {form.role === 'manager' && (
              <div>
                <label className="gb-label">Grocery Store Name</label>
                <div className="relative">
                  <Store className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={form.storeName}
                    onChange={(e) => setForm((f) => ({ ...f, storeName: e.target.value }))}
                    placeholder="e.g., Fresh Leaf Organics"
                    className="gb-input pl-10"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="gb-label">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="gb-input pl-10"
                />
              </div>
            </div>

            <div>
              <label className="gb-label">Photo URL (optional)</label>
              <div className="relative">
                <Image className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="url"
                  value={form.photoURL}
                  onChange={(e) => setForm((f) => ({ ...f, photoURL: e.target.value }))}
                  placeholder="https://example.com/photo.jpg"
                  className="gb-input pl-10"
                />
              </div>
            </div>

            <div>
              <label className="gb-label">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  placeholder="Create a strong password"
                  className={`gb-input pl-10 pr-10 ${
                    pwdErrors.length > 0 && form.password ? 'border-rose-300 focus:border-rose-500' : ''
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password Requirement Indicators */}
              <div className="mt-2.5 space-y-1">
                {checks.map((c) => (
                  <p
                    key={c.label}
                    className={`flex items-center gap-1.5 text-xs ${
                      c.ok ? 'text-emerald-600 font-medium' : 'text-slate-500'
                    }`}
                  >
                    {c.ok ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
                    )}
                    {c.label}
                  </p>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || (form.password.length > 0 && pwdErrors.length > 0)}
              className="gb-btn-primary w-full py-3 mt-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Creating account...
                </>
              ) : (
                'Register'
              )}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
            <div className="flex-1 h-px bg-slate-200" />
            OR
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <button
            type="button"
            onClick={handleGoogleRegister}
            className="gb-btn-secondary w-full py-2.5"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Sign up with Google
          </button>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-brand-700 hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
