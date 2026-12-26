import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api, getErrorMessage } from '../lib/api';
import { useAuth } from './AuthContext';

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setItems([]);
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.get('/wishlist');
      setItems(data?.data || []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist, user?._id]);

  const toggleWishlist = async (productId) => {
    if (!isAuthenticated) {
      toast.error('Please log in to save products to your wishlist.');
      return false;
    }
    try {
      const { data } = await api.post(`/wishlist/${productId}`);
      toast.success(data?.message || 'Wishlist updated!');
      await fetchWishlist();
      return data?.saved;
    } catch (err) {
      toast.error(getErrorMessage(err));
      return false;
    }
  };

  const isWishlisted = (productId) =>
    items.some((item) => String(item._id || item) === String(productId));

  return (
    <WishlistContext.Provider
      value={{ items, loading, fetchWishlist, toggleWishlist, isWishlisted }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used inside WishlistProvider');
  return ctx;
};
