import { Link } from 'react-router-dom';
import {
    FiArrowRight,
    FiTruck,
    FiShield,
    FiRefreshCw,
    FiHeadphones
} from 'react-icons/fi';

import ProductCard from '../components/ProductCard';
import { getAllProducts } from '../data/products';

const categories = [
    { name: 'Electronics', to: '/shop?category=Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400' },
    { name: 'Fashion', to: '/shop?category=Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400' },
    { name: 'Accessories', to: '/shop?category=Accessories', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
    { name: 'Home & Living', to: '/shop?category=Home%20%26%20Living', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400' },
    { name: 'Beauty', to: '/shop?category=Beauty', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400' },
    { name: 'Sports', to: '/shop?category=Sports', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400' }
];

function Home() {

    const allProducts = getAllProducts();

    // Trending: the best-rated demo products
    const trendingProducts = allProducts
        .filter(product => !product.isSellerProduct)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8);

    // Newest products added by sellers
    const sellerProducts = allProducts
        .filter(product => product.isSellerProduct && product.stock > 0)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 4);

    return (
        <>

            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content">
                        <span className="hero-tag">
                            DISCOVER SOMETHING NEW
                        </span>

                        <h1>
                            Shop Smart.
                            <br />
                            Live <span>Better.</span>
                        </h1>

                        <p>
                            Discover premium products from trusted
                            sellers, all in one place.
                        </p>

                        <Link to="/shop" className="hero-btn">
                            Explore Collection
                            <FiArrowRight />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features */}

            <section className="features-section">
                <div className="container">
                    <div className="row g-4">

                        {[
                            [FiTruck, 'Free Shipping', 'On orders above ₹999'],
                            [FiShield, 'Secure Payment', '100% protected checkout'],
                            [FiRefreshCw, 'Easy Returns', '7 days return policy'],
                            [FiHeadphones, '24/7 Support', 'We are here to help']
                        ].map(([Icon, title, desc]) => (
                            <div className="col-6 col-lg-3" key={title}>
                                <div className="feature-item">
                                    <Icon size={26} />
                                    <div>
                                        <h6>{title}</h6>
                                        <p>{desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* Categories */}

            <section className="section-padding">
                <div className="container">

                    <div className="section-heading">
                        <div>
                            <span className="small-label">SHOP BY CATEGORY</span>
                            <h2>Explore Categories</h2>
                        </div>
                        <Link to="/shop">View All <FiArrowRight /></Link>
                    </div>

                    <div className="row g-4">
                        {categories.map((category) => (
                            <div className="col-6 col-md-4 col-lg-2" key={category.name}>
                                <Link to={category.to} className="category-card">
                                    <img src={category.image} alt={category.name} />
                                    <div className="category-overlay">
                                        <h5>{category.name}</h5>
                                        <span>Explore Now <FiArrowRight /></span>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* Trending Products */}

            <section className="section-padding products-section">
                <div className="container">

                    <div className="section-heading">
                        <div>
                            <span className="small-label">HANDPICKED FOR YOU</span>
                            <h2>Trending Products</h2>
                        </div>
                        <Link to="/shop">View All <FiArrowRight /></Link>
                    </div>

                    <div className="row g-4">
                        {trendingProducts.map((product) => (
                            <div className="col-6 col-lg-3" key={product.id}>
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* Latest products from sellers (only shown when sellers have added products) */}

            {sellerProducts.length > 0 && (
                <section className="section-padding">
                    <div className="container">

                        <div className="section-heading">
                            <div>
                                <span className="small-label">NEW ARRIVALS</span>
                                <h2>Fresh From Our Sellers</h2>
                            </div>
                            <Link to="/shop">View All <FiArrowRight /></Link>
                        </div>

                        <div className="row g-4">
                            {sellerProducts.map((product) => (
                                <div className="col-6 col-lg-3" key={product.id}>
                                    <ProductCard product={product} />
                                </div>
                            ))}
                        </div>

                    </div>
                </section>
            )}

        </>
    );
}

export default Home;