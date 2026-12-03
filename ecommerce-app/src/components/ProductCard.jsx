import { Link, useNavigate } from 'react-router-dom';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';

import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { getProductRating } from '../data/reviews';
import { FREE_SHIPPING_THRESHOLD } from '../data/orders';
import {
  PLACEHOLDER_IMAGE,
  formatPrice,
  isOutOfStock
} from '../data/products';

function ProductCard({ product }) {

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const soldOut = isOutOfStock(product);
  const hasDiscount = product.oldPrice && product.oldPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;
  const saved = isInWishlist(product.id);
  const ratingInfo = getProductRating(product);

  // The whole card opens the product. Buttons and links inside keep their own job.
  const handleCardClick = (e) => {
    if (e.target.closest('a, button')) return;

    navigate(`/product/${product.id}`);
  };

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = PLACEHOLDER_IMAGE;
  };

  const handleAddToCart = () => {
    addToCart(product);

    showToast({
      variant: 'cart',
      title: 'Added to cart',
      message: product.name,
      image: product.image,
      to: '/cart',
      linkLabel: 'View cart'
    });
  };

  const handleWishlist = () => {
    const wasSaved = saved;
    const done = toggleWishlist(product.id);

    // Not logged in: send the visitor to login first.
    if (!done) {
      navigate('/login');
      return;
    }

    showToast({
      variant: 'wishlist',
      title: wasSaved ? 'Removed from wishlist' : 'Added to wishlist',
      message: product.name,
      image: product.image,
      to: '/wishlist',
      linkLabel: 'View wishlist'
    });
  };

  return (
    <div className="product-card" onClick={handleCardClick}>

      <div className="product-media">

        <Link to={`/product/${product.id}`}>
          <div className="product-image">

            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              onError={handleImageError}
            />

            {soldOut ? (
              <span className="product-badge badge-soldout">SOLD OUT</span>
            ) : (
              hasDiscount && <span className="product-badge">SALE</span>
            )}

          </div>
        </Link>

        <button
          type="button"
          className={`wishlist-btn ${saved ? 'active' : ''}`}
          onClick={handleWishlist}
          title={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <FiHeart />
        </button>

      </div>

      <div className="product-info">

        <small className="text-muted">{product.category}</small>

        {ratingInfo && (
          <div className="product-rating">
            <span className="rating-chip">{ratingInfo.rating} ★</span>
            {ratingInfo.count > 0 && (
              <span className="rating-count">({ratingInfo.count})</span>
            )}
          </div>
        )}

        <Link to={`/product/${product.id}`}>
          <h5>{product.name}</h5>
        </Link>

        <div className="product-seller">
          Sold by{' '}
          <Link to={`/store/${product.storeKey}`} className="store-link">
            {product.seller}
          </Link>
        </div>

        <div className="product-price">
          {formatPrice(product.price)}
          {hasDiscount && <del>{formatPrice(product.oldPrice)}</del>}
          {hasDiscount && (
            <span className="discount-percent">{discountPercent}% off</span>
          )}
        </div>

        {product.price >= FREE_SHIPPING_THRESHOLD && (
          <small className="free-delivery">Free delivery</small>
        )}

        <button
          className="add-cart-btn"
          disabled={soldOut}
          onClick={handleAddToCart}
        >
          <FiShoppingCart /> {soldOut ? 'Out of Stock' : 'Add to Cart'}
        </button>

      </div>

    </div>
  );
}

export default ProductCard;