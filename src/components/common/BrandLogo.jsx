import { Link } from 'react-router-dom';

export const BrandLogo = ({ size = 'md', light = false, showTagline = false }) => {
  const iconSize = size === 'lg' ? 'w-11 h-11' : size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const textSize = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group shrink-0">
      <div
        className={`${iconSize} rounded-xl flex items-center justify-center shadow-soft transition-transform duration-200 group-hover:scale-105 ${
          light ? 'bg-white text-brand-700' : 'bg-brand-700 text-white'
        }`}
      >
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none">
          <path
            d="M7 13h18l-2.1 12.2a2 2 0 0 1-2 1.8H11.1a2 2 0 0 1-2-1.8L7 13Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 13V10a4.5 4.5 0 0 1 9 0v3"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="22.5" cy="9" r="3" fill={light ? '#16A34A' : '#4ADE80'} />
        </svg>
      </div>
      <div className="leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${textSize} ${
            light ? 'text-white' : 'text-slate-900'
          }`}
        >
          Green<span className={light ? 'text-brand-300' : 'text-brand-500'}>Basket</span>
        </span>
        {showTagline && (
          <p className={`text-[10px] font-medium mt-0.5 ${light ? 'text-brand-100/80' : 'text-slate-500'}`}>
            Smart Grocery Marketplace
          </p>
        )}
      </div>
    </Link>
  );
};
