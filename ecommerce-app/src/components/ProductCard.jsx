import { Link, useNavigate } from 'react-router-dom';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';

import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { getProductRating } from '../data/reviews';
import {
  PLACEHOLDER_IMAGE,
  formatPrice,
  isOutOfStock
} from '../data/products';

function ProductCard({ product }) {

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const soldOut = isOutOfStock(product);
  const hasDiscount = product.oldPrice && product.oldPrice > product.price;
  const saved = isInWishlist(product.id);
  const ratingInfo = getProductRating(product);

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = PLACEHOLDER_IMAGE;
  };

  const handleWishlist = () => {
    const done = toggleWishlist(product.id);

    // Not logged in: send the visitor to login first.
    if (!done) navigate('/login');
  };

  return (
    <div className="product-card">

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
            ★ {ratingInfo.rating}
            {ratingInfo.count > 0 && <span> ({ratingInfo.count})</span>}
          </div>
        )}

        <Link to={`/product/${product.id}`}>
          <h5>{product.name}</h5>
        </Link>

        <div className="product-seller">Sold by {product.seller}</div>

        <div className="product-price">
          {formatPrice(product.price)}
          {hasDiscount && <del>{formatPrice(product.oldPrice)}</del>}
        </div>

        <button
          className="add-cart-btn"
          disabled={soldOut}
          onClick={() => addToCart(product)}
        >
          <FiShoppingCart /> {soldOut ? 'Out of Stock' : 'Add to Cart'}
        </button>

      </div>

    </div>
  );
}

export default ProductCard;