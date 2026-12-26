import { Link } from 'react-router-dom';
import { AlertTriangle, Home, LayoutDashboard } from 'lucide-react';

export const ErrorPage = () => (
  <div className="min-h-[75vh] flex items-center justify-center px-6 py-16">
    <div className="gb-card max-w-md w-full p-8 text-center">
      <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h1 className="font-display text-2xl font-bold text-slate-900">
        Unexpected Error Occurred
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Something went wrong while processing your request. Please try again or return home.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/" className="gb-btn-primary">
          <Home className="w-4 h-4" /> Home
        </Link>
        <Link to="/dashboard" className="gb-btn-secondary">
          <LayoutDashboard className="w-4 h-4" /> Dashboard
        </Link>
      </div>
    </div>
  </div>
);
