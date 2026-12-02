import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
    FiSearch,
    FiShoppingCart,
    FiHeart
} from 'react-icons/fi';

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import LoginMenu from './LoginMenu';
import { CATEGORIES } from '../data/products';

function Navbar() {

    const { cartCount } = useCart();
    const { user, logout } = useAuth();
    const { wishlistCount } = useWishlist();
    const navigate = useNavigate();

    const [query, setQuery] = useState('');

    const accountLinks = {
        admin: { to: '/admin', label: 'Admin Panel' },
        seller: { to: '/seller/dashboard', label: 'Seller Dashboard' },
        customer: { to: '/account', label: 'My Account' }
    };

    const accountLink = user
        ? accountLinks[user.role] || accountLinks.customer
        : null;

    const handleSearch = (e) => {
        e.preventDefault();

        const text = query.trim();

        navigate(text ? `/shop?search=${encodeURIComponent(text)}` : '/shop');
    };

    return (
        <>
            {/* Top Bar */}

            <div className="top-bar text-center">
                Free Shipping on Orders Above ₹999
            </div>

            {/* Main Header */}

            <nav className="navbar navbar-expand-lg site-header">

                <div className="container">

                    {/* Logo */}

                    <Link className="navbar-brand fw-bold" to="/">
                        Shop<span className="brand-dot">Ease.</span>
                    </Link>

                    {/* Mobile Toggle */}

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNav"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div
                        className="collapse navbar-collapse"
                        id="mainNav"
                    >

                        {/* Search Box */}

                        <form
                            className="search-box mx-lg-4 my-3 my-lg-0"
                            role="search"
                            onSubmit={handleSearch}
                        >

                            <FiSearch />

                            <input
                                type="text"
                                placeholder="Search for products, categories and more"
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                            />

                            <button type="submit" className="search-btn">
                                Search
                            </button>

                        </form>

                        {/* Header Icons */}

                        <div className="ms-auto d-flex align-items-center gap-4">

                            {/* Wishlist */}

                            <Link
                                to="/wishlist"
                                className="cart-icon header-link"
                                title="Wishlist"
                            >

                                <FiHeart size={21} />

                                {wishlistCount > 0 && (
                                    <span className="cart-count">
                                        {wishlistCount}
                                    </span>
                                )}

                            </Link>

                            {/* Shopping Cart */}

                            <Link
                                to="/cart"
                                className="cart-icon header-link"
                                title="Cart"
                            >

                                <FiShoppingCart size={21} />

                                <span className="cart-count">
                                    {cartCount}
                                </span>

                            </Link>

                            {/* Login menu, or account links when logged in */}

                            {user ? (
                                <div className="header-user">

                                    <Link to={accountLink.to} className="header-link">
                                        {accountLink.label}
                                    </Link>

                                    <span>Hello, {user.name}</span>

                                    <button onClick={logout} className="logout-btn">
                                        Logout
                                    </button>

                                </div>
                            ) : (
                                <LoginMenu />
                            )}

                        </div>

                    </div>

                </div>

            </nav>

            {/* Category Navigation */}

            <div className="category-nav">

                <div className="container d-flex gap-4 py-3 flex-wrap">

                    <Link to="/">Home</Link>

                    <Link to="/shop">All Products</Link>

                    {CATEGORIES.map(category => (
                        <Link
                            key={category}
                            to={`/shop?category=${encodeURIComponent(category)}`}
                        >
                            {category}
                        </Link>
                    ))}

                    {!user && (
                        <Link to="/seller/register">
                            Become a Seller
                        </Link>
                    )}

                </div>

            </div>

        </>
    );
}

export default Navbar;