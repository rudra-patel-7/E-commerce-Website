import React from 'react';
import { Link } from 'react-router-dom';

import {
    FiSearch,
    FiShoppingCart,
    FiUser,
    FiHeart
} from 'react-icons/fi';

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

function Navbar() {

    const { cartCount } = useCart();
    const { user, logout } = useAuth();

    return (
        <>
            {/* Top Bar */}

            <div className="top-bar text-center">
                Free Shipping on Orders Above ₹999
            </div>

            {/* Main Navbar */}

            <nav className="navbar navbar-expand-lg bg-white py-3 border-bottom">

                <div className="container">

                    {/* Logo */}

                    <Link className="navbar-brand fw-bold fs-3" to="/">
                        Shop<span className="text-primary">Ease.</span>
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

                        <div className="search-box mx-lg-4 my-3 my-lg-0">

                            <FiSearch />

                            <input
                                type="text"
                                placeholder="Search products..."
                            />

                        </div>

                        {/* Navbar Icons */}

                        <div className="ms-auto d-flex align-items-center gap-4">

                            {/* Wishlist */}

                            <Link to="/wishlist" title="Wishlist">
                                <FiHeart size={21} />
                            </Link>

                            {/* Shopping Cart */}

                            <Link to="/cart" className="cart-icon" title="Cart">

                                <FiShoppingCart size={21} />

                                <span className="cart-count">
                                    {cartCount}
                                </span>

                            </Link>

                            {/* User Login / Logout */}

                            {user ? (
                                <div className="d-flex align-items-center gap-2">

                                    <Link to={user.role === 'seller' ? '/seller/dashboard' : '/account'}>
                                        {user.role === 'seller' ? 'Seller Dashboard' : 'My Account'}
                                    </Link>

                                    <span>Hello, {user.name}</span>

                                    <button onClick={logout} className="logout-btn">
                                        Logout
                                    </button>

                                </div>
                            ) : (
                                <Link to="/login">
                                    <FiUser size={21} />
                                </Link>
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

                    <Link to="/shop">Fashion</Link>

                    <Link to="/shop">Electronics</Link>

                    <Link to="/shop">Accessories</Link>

                    <Link to="/seller/register">
                        Become a Seller
                    </Link>

                </div>

            </div>

        </>
    );
}

export default Navbar;