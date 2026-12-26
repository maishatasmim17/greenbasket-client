import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  Store,
  Truck,
} from 'lucide-react';
import { api, formatCurrency, getErrorMessage } from '../lib/api';
import { formatDate, getEffectivePrice } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { LoadingScreen } from '../components/common/LoadingScreen';
import { ProductCard } from '../components/shop/ProductCard';
import { EmptyState } from '../components/common/EmptyState';

export const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);

  // Review state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const loadProduct = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data?.data || null);
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load product details.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProduct();
    setQty(1);
  }, [id]);

  if (loading) return <LoadingScreen message="Loading product details..." />;

  if (error || !product) {
    return (
      <div className="gb-container py-16">
        <EmptyState
          title="Product Not Found"
          description={error || 'This product may have been removed or is no longer available.'}
          actionLabel="Back to Shop"
          actionTo="/shop"
        />
      </div>
    );
  }

  const hasDiscount =
    product.discountPrice !== null &&
    product.discountPrice > 0 &&
    product.discountPrice < product.price;
  const effectivePrice = getEffectivePrice(product);
  const inStock = product.stock > 0;
  const saved = isWishlisted(product._id);

  const handleAdd = async () => {
    setAdding(true);
    await addToCart(product._id, qty);
    setAdding(false);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSubmittingReview(true);
    try {
      await api.post('/reviews', { productId: product._id, rating, comment });
      toast.success('Review submitted! Thank you.');
      setComment('');
      loadProduct();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not submit review.'));
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="gb-container py-10 md:py-14">
      <Link
        to="/shop"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-brand-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Product Image */}
        <div className="lg:col-span-6 gb-card overflow-hidden relative aspect-[4/3] bg-brand-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {hasDiscount && (
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-harvest-600 text-white text-xs font-bold shadow">
              {product.discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Product Info */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="gb-eyebrow">{product.category}</span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                  inStock
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {inStock ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
              {product.name}
            </h1>

            <div className="mt-2 flex items-center gap-3 text-sm text-slate-500">
              <span className="font-semibold text-slate-700">Unit: {product.unit}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-amber-600 font-semibold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {product.avgRating ? Number(product.avgRating).toFixed(1) : 'New'} ({product.reviewCount || 0} reviews)
              </span>
            </div>
          </div>

          {/* Pricing */}
          <div className="p-4 rounded-2xl bg-brand-50/70 border border-brand-100 flex items-baseline gap-3">
            <span className="font-display text-4xl font-extrabold text-brand-800">
              {formatCurrency(effectivePrice)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-lg text-slate-400 line-through">
                  {formatCurrency(product.price)}
                </span>
                <span className="text-xs font-bold text-harvest-700 bg-harvest-100 px-2.5 py-0.5 rounded-full">
                  Save {formatCurrency(product.price - product.discountPrice)}
                </span>
              </>
            )}
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {product.description}
          </p>

          {/* Quantity & Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-11 h-11 flex items-center justify-center text-slate-600 hover:bg-slate-50 rounded-l-xl"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-bold text-slate-900">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
                className="w-11 h-11 flex items-center justify-center text-slate-600 hover:bg-slate-50 rounded-r-xl"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={!inStock || adding}
              onClick={handleAdd}
              className="gb-btn-primary flex-1 min-w-[180px] py-3"
            >
              <ShoppingCart className="w-4 h-4" />
              {adding ? 'Adding...' : inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product._id)}
              className={`w-12 h-11 rounded-xl border flex items-center justify-center transition-colors ${
                saved
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-white border-slate-200 text-slate-500 hover:text-rose-500'
              }`}
              title={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            >
              <Heart className="w-5 h-5" fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Store Card */}
          <div className="gb-card p-5 space-y-3">
            <div className="flex items-center gap-3.5">
              <img
                src={
                  product.store?.logo ||
                  'https://images.unsplash.com/photo-1542838132-92c53300491e?w=120&h=120&fit=crop'
                }
                alt={product.store?.name || product.storeName}
                className="w-12 h-12 rounded-xl object-cover border border-brand-100"
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-600 flex items-center gap-1">
                  <Store className="w-3.5 h-3.5" /> Sold By
                </p>
                <h3 className="font-display font-bold text-slate-900">
                  {product.store?.name || product.storeName}
                </h3>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-500" />
                {product.store?.city || 'Dhaka'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-brand-500" />
                {product.store?.estimatedDeliveryTime || '30-45 mins'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-brand-500" />
                Delivery {formatCurrency(product.store?.deliveryFee ?? 60)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Customer Reviews ({product.reviews?.length || 0})
          </h2>
          {!product.reviews?.length ? (
            <div className="gb-card p-8 text-center text-sm text-slate-500">
              No reviews yet. Be the first customer to review this product after purchasing!
            </div>
          ) : (
            product.reviews.map((r) => (
              <div key={r._id} className="gb-card p-5 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={r.user?.photoURL || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop'}
                      alt={r.user?.name}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-900">{r.user?.name || 'Customer'}</p>
                      <p className="text-[11px] text-slate-400">{formatDate(r.createdAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: r.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-slate-600">{r.comment}</p>
              </div>
            ))
          )}
        </div>

        <div className="lg:col-span-5">
          <form onSubmit={handleReviewSubmit} className="gb-card p-6 space-y-4">
            <h3 className="font-display text-xl font-bold text-slate-900">Write a Review</h3>
            <p className="text-xs text-slate-500">
              Only customers who have purchased this item can submit a verified review.
            </p>
            <div>
              <label className="gb-label">Rating</label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="gb-label">Your Review</label>
              <textarea
                rows={4}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share freshness, packaging, or delivery feedback..."
                className="gb-input"
              />
            </div>
            <button type="submit" disabled={submittingReview} className="gb-btn-primary w-full">
              {submittingReview ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      {product.relatedProducts?.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {product.relatedProducts.map((p) => (
              <ProductCard key={p._id} product={p} showDetailsBtn />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
