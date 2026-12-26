import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingCart, Store, Trash2 } from 'lucide-react';
import { useCart } from '../../../context/CartContext';
import { formatCurrency } from '../../../lib/api';
import { EmptyState } from '../../../components/common/EmptyState';

export const MyCartPage = () => {
  const { cart, cartLoading, updateQuantity, removeFromCart } = useCart();

  if (!cartLoading && (!cart.items || cart.items.length === 0)) {
    return (
      <div className="space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">My Cart</h2>
        <EmptyState
          icon={ShoppingCart}
          title="Your shopping cart is empty"
          description="Add fresh vegetables, fruits, dairy, or pantry staples from the shop to get started."
          actionLabel="Explore Shop"
          actionTo="/shop"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">My Cart</h2>
        <p className="text-sm text-slate-500 mt-1">
          Adjust quantities, review your savings, and proceed to secure checkout.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Items List */}
        <div className="xl:col-span-8 space-y-3.5">
          {cart.items.map((item) => (
            <div
              key={item.productId}
              className="gb-card p-4 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-20 rounded-xl object-cover shrink-0 bg-brand-50"
              />
              <div className="flex-1 min-w-0">
                <Link
                  to={`/products/${item.productId}`}
                  className="font-display text-lg font-bold text-slate-900 hover:text-brand-700 truncate block"
                >
                  {item.name}
                </Link>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                  <Store className="w-3.5 h-3.5 text-brand-500" />
                  {item.storeName} · {item.unit}
                </p>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="font-bold text-brand-700">
                    {formatCurrency(item.unitPrice)}
                  </span>
                  {item.discountPrice && item.discountPrice < item.price && (
                    <span className="text-xs text-slate-400 line-through">
                      {formatCurrency(item.price)}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                {/* Qty Controls */}
                <div className="inline-flex items-center rounded-xl border border-slate-200 bg-canvas">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    aria-label="Decrease quantity"
                    className="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-white rounded-l-xl"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-slate-900">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    aria-label="Increase quantity"
                    className="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-white rounded-r-xl"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <p className="font-display font-bold text-slate-900 min-w-[74px] text-right">
                  {formatCurrency(item.lineTotal)}
                </p>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.productId)}
                  aria-label="Remove item"
                  className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white flex items-center justify-center transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <div className="xl:col-span-4 gb-card p-6 space-y-4 sticky top-24">
          <h3 className="font-display text-xl font-bold text-slate-900">Cart Summary</h3>
          <div className="space-y-2.5 text-sm border-b border-slate-100 pb-4">
            <div className="flex justify-between">
              <span className="text-slate-500">Total Quantity</span>
              <span className="font-semibold text-slate-900">{cart.totalQuantity} items</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Subtotal</span>
              <span className="font-semibold text-slate-900">{formatCurrency(cart.subtotal)}</span>
            </div>
            {cart.savings > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Product Discounts</span>
                <span>-{formatCurrency(cart.savings)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-slate-500">
                Delivery Charge ({cart.storeCount} store{cart.storeCount > 1 ? 's' : ''})
              </span>
              <span className="font-semibold text-slate-900">
                {formatCurrency(cart.deliveryCharge)}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="font-bold text-slate-900">Estimated Total</span>
            <span className="font-display text-2xl font-extrabold text-brand-700">
              {formatCurrency(cart.totalAmount)}
            </span>
          </div>

          <Link to="/dashboard/checkout" className="gb-btn-primary w-full py-3">
            Proceed to Checkout <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
