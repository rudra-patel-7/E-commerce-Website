import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';

import ProductCard from './ProductCard';
import { useWishlist } from '../context/WishlistContext';
import { getProductById } from '../data/products';

function WishlistContent({ columnClass = 'col-6 col-lg-3' }) {

  const { wishlistIds } = useWishlist();

  const products = wishlistIds
    .map(id => getProductById(id))
    .filter(Boolean);

  if (products.length === 0) {
    return (
      <div className="dashboard-panel text-center">
        <FiHeart className="empty-icon" />
        <h4>Your Wishlist is Empty</h4>
        <p>Tap the heart on any product to save it here.</p>

        <Link to="/shop" className="dashboard-shop-btn">
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="row g-4">
      {products.map(product => (
        <div className={columnClass} key={product.id}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}

export default WishlistContent;