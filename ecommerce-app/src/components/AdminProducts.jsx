import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

import StatusBadge from './StatusBadge';
import { deleteProductAsAdmin } from '../data/admin';
import {
  PLACEHOLDER_IMAGE,
  formatPrice,
  getAllProducts,
  getDiscountPercent
} from '../data/products';

function AdminProducts({ onChange }) {

  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  const query = search.trim().toLowerCase();

  const products = getAllProducts().filter(product =>
    [product.name, product.category, product.seller]
      .some(text => text.toLowerCase().includes(query))
  );

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = PLACEHOLDER_IMAGE;
  };

  const handleDelete = (product) => {
    if (!window.confirm(`Delete "${product.name}" from ${product.seller}?`)) return;

    const result = deleteProductAsAdmin(product.id);

    setMessage(result.success ? `"${product.name}" has been deleted.` : result.message);

    onChange();
  };

  return (
    <div className="seller-panel">

      <div className="admin-toolbar">

        <p className="mb-0 text-muted">{products.length} products</p>

        <div className="shop-search">
          <FiSearch />
          <input
            placeholder="Search name, category or store..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

      </div>

      {message && <p className="orders-message">{message}</p>}

      <div className="table-responsive">

        <table className="table">

          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Seller</th>
              <th>Type</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {products.map(product => (

              <tr key={product.id}>

                <td>
                  <div className="d-flex align-items-center gap-2">
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={handleImageError}
                      className="seller-order-img"
                    />
                    {product.name}
                  </div>
                </td>

                <td>
                  {formatPrice(product.price)}
                  {product.oldPrice > product.price && (
                    <>
                      <br />
                      <small className="text-muted">
                        <del>{formatPrice(product.oldPrice)}</del>
                        {' '}· {getDiscountPercent(product.price, product.oldPrice)}% off
                      </small>
                    </>
                  )}
                </td>

                <td>{product.category}</td>

                <td>{product.stock === undefined ? '—' : product.stock}</td>

                <td>{product.seller}</td>

                <td>
                  <StatusBadge status={product.isSellerProduct ? 'Seller' : 'Demo'} />
                </td>

                <td>
                  {product.isSellerProduct ? (
                    <button
                      className="delete-product-btn"
                      onClick={() => handleDelete(product)}
                    >
                      Delete
                    </button>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminProducts;