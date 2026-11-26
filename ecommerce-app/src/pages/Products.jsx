import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

import ProductCard from '../components/ProductCard';
import { CATEGORIES, getAllProducts } from '../data/products';

function Products() {

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [sort, setSort] = useState('default');

    const allProducts = getAllProducts();

    const filteredProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes(search.trim().toLowerCase()) &&
        (category === 'All' || product.category === category)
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
                    <h1>Explore Products</h1>
                    <p>Discover products from our trusted sellers.</p>
                </div>
            </div>

            <div className="shop-toolbar">

                <div className="shop-search">
                    <FiSearch />
                    <input
                        placeholder="Search products..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                >
                    <option value="All">All Categories</option>
                    {CATEGORIES.map(item => (
                        <option key={item} value={item}>{item}</option>
                    ))}
                </select>

                <select
                    value={sort}
                    onChange={e => setSort(e.target.value)}
                >
                    <option value="default">Sort By</option>
                    <option value="new">Newest First</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                </select>

            </div>

            <p className="text-muted my-4">
                Showing {filteredProducts.length} products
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
                        <p>Try another search or category.</p>
                    </div>

                )}

            </div>

        </div>
    );
}

export default Products;