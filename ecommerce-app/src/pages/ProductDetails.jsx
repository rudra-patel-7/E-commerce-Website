import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiArrowLeft } from 'react-icons/fi';

import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import {
  PLACEHOLDER_IMAGE,
  formatPrice,
  getAllProducts,
  isOutOfStock
} from '../data/products';

function ProductDetails() {

  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);

  const allProducts = getAllProducts();

  const product = allProducts.find(
    item => String(item.id) === String(id)
  );

  const productName = product ? product.name : '';

  useEffect(() => {
    document.title = productName
      ? `${productName} | ShopEase`
      : 'Product Not Found | ShopEase';
  }, [productName]);

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h2>Product Not Found</h2>
        <button
          className="btn btn-dark mt-3"
          onClick={() => navigate('/shop')}
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const soldOut = isOutOfStock(product);
  const hasStockLimit = product.stock !== undefined;
  const maxQuantity = hasStockLimit ? product.stock : Infinity;
  const hasDiscount = product.oldPrice && product.oldPrice > product.price;

  const relatedProducts = allProducts
    .filter(item =>
      item.category === product.category &&
      String(item.id) !== String(product.id)
    )
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = PLACEHOLDER_IMAGE;
  };

  return (
    <div className="container py-5">

      <button
        className="back-btn mb-4"
        onClick={() => navigate('/shop')}
      >
        <FiArrowLeft /> Back to Shop
      </button>

      <div className="row g-5">

        <div className="col-lg-6">
          <div className="details-image">
            <img
              src={product.image}
              alt={product.name}
              onError={handleImageError}
            />
          </div>
        </div>

        <div className="col-lg-6">

          <span className="small-label">
            {product.category}
          </span>

          <h1 className="details-title">{product.name}</h1>

          {product.rating && (
            <div className="details-rating">
              ★ {product.rating} / 5
            </div>
          )}

          <h2 className="details-price">
            {formatPrice(product.price)}
            {hasDiscount && (
              <del className="details-old-price">
                {formatPrice(product.oldPrice)}
              </del>
            )}
          </h2>

          <p className="details-description">
            {product.description}
          </p>

          <div className="seller-info">
            <strong>Sold by:</strong> {product.seller}
          </div>

          {soldOut && (
            <p className="stock-note stock-out">
              This product is currently out of stock.
            </p>
          )}

          {!soldOut && hasStockLimit && product.stock <= 5 && (
            <p className="stock-note stock-low">
              Only {product.stock} left in stock.
            </p>
          )}

          {!soldOut && (
            <div className="quantity-selector">
              <span>Quantity:</span>

              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
              >
                -
              </button>

              <strong>{quantity}</strong>

              <button
                onClick={() =>
                  setQuantity(q => Math.min(maxQuantity, q + 1))
                }
              >
                +
              </button>
            </div>
          )}

          <div className="details-buttons">

            <button
              className="details-cart-btn"
              disabled={soldOut}
              onClick={handleAddToCart}
            >
              <FiShoppingCart /> Add to Cart
            </button>

            <button
              className="details-buy-btn"
              disabled={soldOut}
              onClick={handleBuyNow}
            >
              Buy Now
            </button>

          </div>

          <div className="delivery-info">
            ✓ Secure Shopping
            <br />
            ✓ Easy Returns
            <br />
            ✓ Quality Products
          </div>

        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="related-section">

          <h3>More in {product.category}</h3>

          <div className="row g-4">
            {relatedProducts.map(item => (
              <div className="col-6 col-lg-3" key={item.id}>
                <ProductCard product={item} />
              </div>
            ))}
          </div>

        </section>
      )}

    </div>
  );
}

export default ProductDetails;