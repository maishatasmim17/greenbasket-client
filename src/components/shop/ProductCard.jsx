import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, Heart, ShoppingCart, Star, Store } from 'lucide-react';
import { formatCurrency } from '../../lib/api';
import { getEffectivePrice } from '../../utils/format';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export const ProductCard = ({ product, showDetailsBtn = false }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const navigate = useNavigate();

  const hasDiscount =
    product.discountPrice !== null &&
    product.discountPrice > 0 &&
    product.discountPrice < product.price;
  const effectivePrice = getEffectivePrice(product);
  const inStock = product.stock > 0;
  const saved = isWishlisted(product._id);

  const handleAdd = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const res = await addToCart(product._id, 1);
    if (res?.requiresLogin) {
      navigate('/login', { state: { from: { pathname: `/products/${product._id}` } } });
    }
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="gb-card group overflow-hidden flex flex-col h-full hover:shadow-card transition-shadow duration-200"
    >
      {/* Image Container - uniform 4:3 */}
      <div className="relative aspect-[4/3] bg-brand-50/50 overflow-hidden shrink-0">
        <Link to={`/products/${product._id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {hasDiscount && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-harvest-600 text-white text-[11px] font-bold shadow-sm">
              -{product.discountPercent || Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
            </span>
          )}
          {!inStock && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-900/85 text-white text-[11px] font-semibold">
              Out of Stock
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product._id);
          }}
          aria-label="Toggle Wishlist"
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-colors ${
            saved
              ? 'bg-rose-500 text-white'
              : 'bg-white/90 text-slate-500 hover:text-rose-500 hover:bg-white'
          }`}
        >
          <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
          <span className="text-brand-700 bg-brand-50 px-2 py-0.5 rounded-md truncate">
            {product.category}
          </span>
          <span className={inStock ? 'text-emerald-600 shrink-0' : 'text-rose-600 shrink-0'}>
            {inStock ? `${product.stock <= 10 ? `Only ${product.stock} left` : 'In Stock'}` : 'Sold Out'}
          </span>
        </div>

        <Link
          to={`/products/${product._id}`}
          className="mt-2 font-display text-[17px] font-bold text-slate-900 hover:text-brand-700 transition-colors line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="mt-1 flex items-center justify-between text-xs text-slate-500 gap-2">
          <span className="inline-flex items-center gap-1 truncate">
            <Store className="w-3.5 h-3.5 text-brand-500 shrink-0" />
            <span className="truncate">{product.storeName || product.store?.name || 'Partner Store'}</span>
          </span>
          <span className="font-semibold text-slate-600 shrink-0">{product.unit}</span>
        </div>

        {product.avgRating > 0 && (
          <div className="mt-1.5 flex items-center gap-1 text-xs text-amber-600 font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{Number(product.avgRating).toFixed(1)}</span>
            <span className="text-slate-400 font-normal">({product.reviewCount || 0})</span>
          </div>
        )}

        {/* Price & Action anchored at bottom for equal card heights */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          <div className="leading-tight">
            <p className="font-display text-lg font-extrabold text-brand-800">
              {formatCurrency(effectivePrice)}
            </p>
            {hasDiscount && (
              <p className="text-xs text-slate-400 line-through">
                {formatCurrency(product.price)}
              </p>
            )}
          </div>

          {showDetailsBtn ? (
            <Link
              to={`/products/${product._id}`}
              className="gb-btn-secondary py-2 px-3 text-xs shrink-0"
            >
              <Eye className="w-3.5 h-3.5" /> View Details
            </Link>
          ) : (
            <button
              type="button"
              disabled={!inStock}
              onClick={handleAdd}
              className="gb-btn-primary py-2 px-3.5 text-xs shrink-0"
            >
              <ShoppingCart className="w-3.5 h-3.5" /> Add
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};
