import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../../../context/WishlistContext';
import { useCart } from '../../../context/CartContext';
import { formatCurrency } from '../../../lib/api';
import { getEffectivePrice } from '../../../utils/format';
import { EmptyState } from '../../../components/common/EmptyState';

export const WishlistPage = () => {
  const { items, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">My Wishlist</h2>
        <p className="text-sm text-slate-500 mt-1">
          Quickly re-order your favorite saved grocery essentials.
        </p>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Tap the heart icon on any grocery item to save it here for later."
          actionLabel="Explore Shop"
          actionTo="/shop"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((p) => (
            <div key={p._id} className="gb-card overflow-hidden flex flex-col">
              <Link to={`/products/${p._id}`} className="aspect-[4/3] bg-brand-50 overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
              </Link>
              <div className="p-4 flex flex-col flex-1">
                <p className="text-xs font-semibold text-brand-600">{p.category}</p>
                <Link
                  to={`/products/${p._id}`}
                  className="font-display text-lg font-bold text-slate-900 hover:text-brand-700 mt-0.5 line-clamp-1"
                >
                  {p.name}
                </Link>
                <p className="text-sm font-bold text-brand-800 mt-1">
                  {formatCurrency(getEffectivePrice(p))}{' '}
                  <span className="text-xs font-normal text-slate-500">/ {p.unit}</span>
                </p>
                <div className="mt-auto pt-4 flex gap-2">
                  <button
                    type="button"
                    disabled={p.stock <= 0}
                    onClick={() => addToCart(p._id, 1)}
                    className="gb-btn-primary flex-1 py-2 text-xs"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(p._id)}
                    className="gb-btn-danger py-2 px-3 text-xs"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
