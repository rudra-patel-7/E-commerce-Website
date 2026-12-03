import { Link } from 'react-router-dom';

import { getProductById } from '../data/products';

// Link to a product page. If the seller has removed the product,
// it is shown as plain text instead of a broken link.
// newTab: open in a new tab (used on checkout so the typed address is not lost).
function ProductLink({ productId, className = '', newTab = false, children }) {

  if (!getProductById(productId)) {
    return <span className={className}>{children}</span>;
  }

  return (
    <Link
      to={`/product/${productId}`}
      className={`product-link ${className}`}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
    >
      {children}
    </Link>
  );
}

export default ProductLink;