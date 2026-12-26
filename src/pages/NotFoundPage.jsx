import { Link } from 'react-router-dom';
import { Home, ShoppingBag } from 'lucide-react';

export const NotFoundPage = () => (
  <div className="min-h-[75vh] flex items-center justify-center px-6 py-16">
    <div className="text-center max-w-md">
      <p className="font-display text-8xl font-extrabold text-brand-700 leading-none">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold text-slate-900">
        This aisle doesn&apos;t exist
      </h1>
      <p className="mt-2.5 text-sm text-slate-600">
        The page you&apos;re looking for may have moved or been removed. Let&apos;s get you back to fresh groceries.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link to="/" className="gb-btn-primary">
          <Home className="w-4 h-4" /> Back to Home
        </Link>
        <Link to="/shop" className="gb-btn-secondary">
          <ShoppingBag className="w-4 h-4" /> Browse Shop
        </Link>
      </div>
    </div>
  </div>
);
