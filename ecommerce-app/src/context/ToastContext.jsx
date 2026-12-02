/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState } from 'react';

// One small message that slides in from the top, for example "Added to cart".
// Showing a new one replaces the old one.
const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {

  const [toast, setToast] = useState(null);

  // data: { title, message, image, to, linkLabel, variant: 'cart' | 'wishlist' }
  const showToast = useCallback((data) => {
    setToast({ ...data, id: `${Date.now()}-${Math.random()}` });
  }, []);

  const hideToast = useCallback(() => setToast(null), []);

  const value = useMemo(
    () => ({ toast, showToast, hideToast }),
    [toast, showToast, hideToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
    </ToastContext.Provider>
  );
};