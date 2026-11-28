/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react';

import { useAuth } from './AuthContext';
import { getAllProducts } from '../data/products';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

const WISHLIST_KEY = 'shopease-wishlist';

// Saved shape: { [userId]: [productId, productId, ...] }
const readWishlists = () => {
  try {
    const value = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '{}');
    return value && typeof value === 'object' && !Array.isArray(value)
      ? value
      : {};
  } catch {
    return {};
  }
};

const sameId = (a, b) => String(a) === String(b);

export const WishlistProvider = ({ children }) => {

  const { user } = useAuth();

  const [wishlists, setWishlists] = useState(readWishlists);

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlists));
  }, [wishlists]);

  // Ignore products that were deleted by their sellers.
  const catalog = getAllProducts();

  const wishlistIds = user
    ? (wishlists[user.id] || []).filter(id =>
        catalog.some(product => sameId(product.id, id))
      )
    : [];

  const isInWishlist = (productId) =>
    wishlistIds.some(id => sameId(id, productId));

  // Returns false when nobody is logged in.
  const toggleWishlist = (productId) => {
    if (!user) return false;

    setWishlists(prev => {
      const current = prev[user.id] || [];

      const next = current.some(id => sameId(id, productId))
        ? current.filter(id => !sameId(id, productId))
        : [...current, productId];

      return { ...prev, [user.id]: next };
    });

    return true;
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistCount: wishlistIds.length,
        isInWishlist,
        toggleWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};