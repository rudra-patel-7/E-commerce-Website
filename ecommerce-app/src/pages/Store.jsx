import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';

import ProductCard from '../components/ProductCard';
import { getStoreByKey } from '../data/products';

// A seller's own page: everything that seller sells, in one place.
function Store() {

  const { key } = useParams();

  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const store = getStoreByKey(key);
  const storeName = store ? store.name : '';

  useEffect(() => {
    document.title = storeName
      ? `${storeName} | ShopEase`
      : 'Store Not Found | ShopEase';
  }, [storeName]);

  if (!store) {
    return (
      <div className="container py-5 text-center">
        <h2>Store Not Found</h2>
        <p className="text-muted">This store does not exist or is no longer available.</p>
        <Link to="/shop" className="btn btn-dark mt-2">
          Browse All Products
        </Link>
      </div>
    );
  }

  const categories = [...new Set(store.products.map(product => product.category))];

  // If the chosen category is not in this store, show everything.
  const activeCategory = categories.includes(category) ? category : 'All';

  const query = search.trim().toLowerCase();

  const visibleProducts = store.products.filter(product =>
    (activeCategory === 'All' || product.category === activeCategory) &&
    product.name.toLowerCase().includes(query)
  );

  return (
    <div className="container py-5">

      <div className="store-header">

        <div className="store-avatar">
          {store.name.charAt(0).toUpperCase()}
        </div>

        <div className="store-header-info">

          <span className="small-label">STORE</span>

          <h1>{store.name}</h1>

          {store.description && <p>{store.description}</p>}

          <div className="store-stats">
            <span>
              <strong>{store.products.length}</strong>{' '}
              product{store.products.length === 1 ? '' : 's'}
            </span>

            {categories.length > 0 && (
              <span>
                <strong>{categories.length}</strong>{' '}
                categor{categories.length === 1 ? 'y' : 'ies'}
              </span>
            )}
          </div>

        </div>

      </div>

      {store.products.length === 0 ? (

        <div className="text-center py-5">
          <h4>No products yet</h4>
          <p className="text-muted">This seller has not added any products.</p>
          <Link to="/shop" className="btn btn-dark mt-2">
            Browse All Products
          </Link>
        </div>

      ) : (

        <>

          <div className="shop-toolbar">

            <div className="shop-search">
              <FiSearch />
              <input
                placeholder={`Search in ${store.name}...`}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <div className="admin-filters">
              {['All', ...categories].map(item => (
                <button
                  key={item}
                  className={`admin-filter-btn ${activeCategory === item ? 'active' : ''}`}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

          </div>

          <p className="text-muted my-4">
            Showing {visibleProducts.length} of {store.products.length} products
          </p>

          <div className="row g-4">

            {visibleProducts.length > 0 ? (

              visibleProducts.map(product => (
                <div className="col-6 col-lg-3" key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))

            ) : (

              <div className="col-12 text-center py-5">
                <h4>No Products Found</h4>
                <p>Try another search or category.</p>
              </div>

            )}

          </div>

        </>

      )}

    </div>
  );
}

export default Store;