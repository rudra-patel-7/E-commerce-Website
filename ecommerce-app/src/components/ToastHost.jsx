import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiX } from 'react-icons/fi';

import { useToast } from '../context/ToastContext';
import { PLACEHOLDER_IMAGE } from '../data/products';

const VISIBLE_TIME = 4000;
const EXIT_TIME = 250;

function ToastItem({ toast, onClose }) {

  const [closing, setClosing] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Closes by itself after a few seconds, but stays while the mouse is over it.
  useEffect(() => {
    if (closing || hovered) return undefined;

    const timer = setTimeout(() => setClosing(true), VISIBLE_TIME);

    return () => clearTimeout(timer);
  }, [closing, hovered]);

  // Remove it after the slide-up animation has finished.
  useEffect(() => {
    if (!closing) return undefined;

    const timer = setTimeout(onClose, EXIT_TIME);

    return () => clearTimeout(timer);
  }, [closing, onClose]);

  const variant = toast.variant || 'cart';
  const Icon = variant === 'wishlist' ? FiHeart : FiShoppingCart;

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = PLACEHOLDER_IMAGE;
  };

  return (
    <div
      className={`toast-card toast-${variant} ${closing ? 'closing' : ''}`}
      role="status"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >

      {/* Clicking the message opens the cart or the wishlist */}
      <Link
        to={toast.to}
        className="toast-body"
        onClick={() => setClosing(true)}
      >

        {toast.image && (
          <img
            className="toast-image"
            src={toast.image}
            alt=""
            onError={handleImageError}
          />
        )}

        <div className="toast-text">

          <span className="toast-title">
            <Icon /> {toast.title}
          </span>

          {toast.message && (
            <span className="toast-message">{toast.message}</span>
          )}

          <span className="toast-link">{toast.linkLabel} →</span>

        </div>

      </Link>

      <button
        type="button"
        className="toast-close"
        onClick={() => setClosing(true)}
        aria-label="Dismiss"
      >
        <FiX />
      </button>

    </div>
  );
}

function ToastHost() {

  const { toast, hideToast } = useToast();

  if (!toast) return null;

  return (
    <div className="toast-host" aria-live="polite">
      {/* key: every new message starts its own animation and timer */}
      <ToastItem key={toast.id} toast={toast} onClose={hideToast} />
    </div>
  );
}

export default ToastHost;