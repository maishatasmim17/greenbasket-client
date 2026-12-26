import { PackageOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export const EmptyState = ({
  icon: Icon = PackageOpen,
  title = 'Nothing here yet',
  description = 'Check back soon or try adjusting your filters.',
  actionLabel,
  actionTo,
  onAction,
}) => (
  <div className="gb-card px-6 py-14 text-center flex flex-col items-center justify-center">
    <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mb-4">
      <Icon className="w-8 h-8" strokeWidth={1.6} />
    </div>
    <h3 className="font-display text-xl font-bold text-slate-900">{title}</h3>
    <p className="mt-1.5 text-sm text-slate-500 max-w-md">{description}</p>
    {actionLabel && actionTo && (
      <Link to={actionTo} className="gb-btn-primary mt-5">
        {actionLabel}
      </Link>
    )}
    {actionLabel && onAction && !actionTo && (
      <button type="button" onClick={onAction} className="gb-btn-primary mt-5">
        {actionLabel}
      </button>
    )}
  </div>
);
