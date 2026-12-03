import {
  formatPrice,
  getDiscountPercent,
  validatePrices
} from '../data/products';

// Shown under the price fields of Add Product and Edit Product.
// It shows the seller exactly what customers will see.
function DiscountPreview({ price, oldPrice }) {

  const hasOldPrice = oldPrice !== '' && oldPrice !== undefined && oldPrice !== null;

  if (!hasOldPrice || price === '') {
    return (
      <p className="price-hint">
        Optional: add the original price (MRP) to show a discount. For example, an
        original price of 49999 and a selling price of 39999 shows 49999 crossed out.
      </p>
    );
  }

  const error = validatePrices({ price, oldPrice });

  if (error) {
    return <p className="price-hint price-hint-error">{error}</p>;
  }

  return (
    <div className="price-preview">

      <small>Customers will see</small>

      <div className="product-price">
        {formatPrice(price)}
        <del>{formatPrice(oldPrice)}</del>
        <span className="discount-percent">
          {getDiscountPercent(price, oldPrice)}% off
        </span>
      </div>

    </div>
  );
}

export default DiscountPreview;