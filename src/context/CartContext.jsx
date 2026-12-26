import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api, getErrorMessage } from '../lib/api';
import { useAuth } from './AuthContext';

const EMPTY_CART = {
  items: [],
  totalQuantity: 0,
  subtotal: 0,
  savings: 0,
  deliveryCharge: 0,
  totalAmount: 0,
  storeCount: 0,
};

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const [cart, setCart] = useState(EMPTY_CART);
  const [cartLoading, setCartLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(EMPTY_CART);
      return EMPTY_CART;
    }
    setCartLoading(true);
    try {
      const { data } = await api.get('/cart');
      setCart(data?.data || EMPTY_CART);
      return data?.data || EMPTY_CART;
    } catch {
      return EMPTY_CART;
    } finally {
      setCartLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart, user?._id]);

  const addToCart = async (productId, quantity = 1) => {
    if (!isAuthenticated) {
      toast.error('Please log in to add products to your cart.');
      return { ok: false, requiresLogin: true };
    }
    try {
      const { data } = await api.post('/cart/items', { productId, quantity });
      setCart(data?.data || EMPTY_CART);
      toast.success(data?.message || 'Added to cart!');
      return { ok: true, data: data?.data };
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not add item to cart.'));
      return { ok: false };
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      const { data } = await api.patch(`/cart/items/${productId}`, { quantity });
      setCart(data?.data || EMPTY_CART);
      return true;
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update quantity.'));
      return false;
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const { data } = await api.delete(`/cart/items/${productId}`);
      setCart(data?.data || EMPTY_CART);
      toast.success('Item removed from cart.');
      return true;
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not remove item.'));
      return false;
    }
  };

  const clearCartState = () => setCart(EMPTY_CART);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount: cart.totalQuantity || 0,
        cartLoading,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCartState,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
