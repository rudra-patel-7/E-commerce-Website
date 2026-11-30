import { useSearchParams } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';

import ProductCard from '../components/ProductCard';
import { CATEGORIES, getAllProducts } from '../data/products';

function Products() {

    // Search, category, sort and price range live in the URL, so links like
    // /shop?category=Fashion&max=1500 work from anywhere and survive a refresh.
    const [searchParams, setSearchParams] = useSearchParams();

    const search = searchParams.get('search') || '';
    const categoryParam = searchParams.get('category') || 'All';
    const category = CATEGORIES.includes(categoryParam) ? categoryParam : 'All';
    const sort = searchParams.get('sort') || 'default';
    const minParam = searchParams.get('min') || '';
    const maxParam = searchParams.get('max') || '';

    const minPrice = minParam === '' ? null : Number(minParam);
    const maxPrice = maxParam === '' ? null : Number(maxParam);

    const hasFilters =
        search !== '' ||
        category !== 'All' ||
        sort !== 'default' ||
        minParam !== '' ||
        maxParam !== '';

    const priceRangeIsWrong =
        minPrice !== null && maxPrice !== null && minPrice > maxPrice;

    const updateParam = (key, value, emptyValue) => {
        const next = new URLSearchParams(searchParams);

        if (!value || value === emptyValue) {
            next.delete(key);
        } else {
            next.set(key, value);
        }

        setSearchParams(next, { replace: true });
    };

    const clearFilters = () => {
        setSearchParams({}, { replace: true });
    };

    const allProducts = getAllProducts();

    const filteredProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes(search.trim().toLowerCase()) &&
        (category === 'All' || product.category === category) &&
        (minPrice === null || Number.isNaN(minPrice) || product.price >= minPrice) &&
        (maxPrice === null || Number.isNaN(maxPrice) || product.price <= maxPrice)
    );

    if (sort === 'low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sort === 'high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (sort === 'new') {
        filteredProducts.sort(
            (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        );
    }

    return (
        <div className="container py-5">

            <div className="shop-heading">
                <div>
                    <span className="small-label">OUR COLLECTION</span>
                    <h1>{category === 'All' ? 'Explore Products' : category}</h1>
                    <p>Discover products from our trusted sellers.</p>
                </div>
            </div>

            <div className="shop-toolbar">

                <div className="shop-search">
                    <FiSearch />
                    <input
                        placeholder="Search products..."
                        value={search}
                        onChange={e => updateParam('search', e.target.value, '')}
                    />
                </div>

                <select
                    value={category}
                    onChange={e => updateParam('category', e.target.value, 'All')}
                >
                    <option value="All">All Categories</option>
                    {CATEGORIES.map(item => (
                        <option key={item} value={item}>{item}</option>
                    ))}
                </select>

                <div className="price-filter">
                    <span>₹</span>

                    <input
                        type="number"
                        min="0"
                        placeholder="Min"
                        aria-label="Minimum price"
                        value={minParam}
                        onChange={e => updateParam('min', e.target.value, '')}
                    />

                    <span>to</span>

                    <input
                        type="number"
                        min="0"
                        placeholder="Max"
                        aria-label="Maximum price"
                        value={maxParam}
                        onChange={e => updateParam('max', e.target.value, '')}
                    />
                </div>

                <select
                    value={sort}
                    onChange={e => updateParam('sort', e.target.value, 'default')}
                >
                    <option value="default">Sort By</option>
                    <option value="new">Newest First</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                </select>

                {hasFilters && (
                    <button className="clear-filters-btn" onClick={clearFilters}>
                        Clear filters
                    </button>
                )}

            </div>

            {priceRangeIsWrong && (
                <p className="auth-error mt-3 mb-0">
                    The minimum price is higher than the maximum price.
                </p>
            )}

            <p className="text-muted my-4">
                Showing {filteredProducts.length} products
                {search.trim() && <> for "{search.trim()}"</>}
            </p>

            <div className="row g-4">

                {filteredProducts.length > 0 ? (

                    filteredProducts.map(product => (
                        <div className="col-6 col-lg-3" key={product.id}>
                            <ProductCard product={product} />
                        </div>
                    ))

                ) : (

                    <div className="col-12 text-center py-5">
                        <h4>No Products Found</h4>
                        <p>Try another search, category or price range.</p>
                    </div>

                )}

            </div>

        </div>
    );
}

export default Products;