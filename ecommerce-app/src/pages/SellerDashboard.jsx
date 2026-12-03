import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import {
    FiGrid,
    FiPackage,
    FiShoppingBag,
    FiDollarSign,
    FiSettings,
    FiLogOut,

} from 'react-icons/fi';

import { useAuth } from '../context/AuthContext';
import SellerOrders from '../components/SellerOrders';
import SellerEarnings from '../components/SellerEarnings';
import { getSellerSummary } from '../data/orders';
import { formatPrice, getDiscountPercent } from '../data/products';

function SellerDashboard() {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const location = useLocation();

    const [activeTab, setActiveTab] = useState(
        (location.state && location.state.tab) || 'Overview'
    );

    if (!user || user.role !== 'seller') {
        return (
            <div className="container text-center py-5">
                <h3>Seller Login Required</h3>
                <Link to="/seller/login" className="btn btn-primary mt-3">
                    Login
                </Link>
            </div>
        );
    }

    const menuItems = [
        { name: 'Overview', icon: <FiGrid /> },
        { name: 'My Products', icon: <FiPackage /> },
        { name: 'My Orders', icon: <FiShoppingBag /> },
        { name: 'Earnings', icon: <FiDollarSign /> },
        { name: 'Store Profile', icon: <FiSettings /> }
    ];

    const handleLogout = () => {
        logout();
        navigate('/seller/login');
    };

    const sellerProducts = JSON.parse(
        localStorage.getItem('shopease-products') || '[]'
    ).filter(product => product.sellerId === user.id);

    const summary = getSellerSummary(user.id);


    const deleteProduct = (productId) => {

        const allProducts = JSON.parse(
            localStorage.getItem('shopease-products') || '[]'
        );

        const updatedProducts = allProducts.filter(
            product =>
                !(product.id === productId && product.sellerId === user.id)
        );

        localStorage.setItem(
            'shopease-products',
            JSON.stringify(updatedProducts)
        );

        window.location.reload();
    };


    return (
        <div className="seller-dashboard">

            {/* Sidebar */}

            <aside className="seller-sidebar">

                <h3>
                    <FiShoppingBag /> Seller Panel
                </h3>

                <div className="seller-user">
                    <div className="seller-avatar">
                        {user.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h6>{user.name}</h6>
                        <small>{user.storeName}</small>
                    </div>
                </div>

                <div className="seller-menu">

                    {menuItems.map(item => (
                        <button
                            key={item.name}
                            className={
                                activeTab === item.name ? 'active' : ''
                            }
                            onClick={() => setActiveTab(item.name)}
                        >
                            {item.icon}
                            {item.name}
                        </button>
                    ))}

                    <button
                        className="seller-logout"
                        onClick={handleLogout}
                    >
                        <FiLogOut /> Logout
                    </button>

                </div>

            </aside>

            {/* Main Content */}

            <main className="seller-main">

                <div className="seller-heading">

                    <div>
                        <span className="small-label">SELLER CONTROL PANEL</span>
                        <h2>{activeTab}</h2>
                        <p>Welcome back, {user.name}!</p>
                    </div>

                    <Link to="/shop" className="seller-view-btn">
                        View Website
                    </Link>

                </div>

                {/* Overview */}

                {activeTab === 'Overview' && (

                    <>

                        <div className="seller-welcome">
                            <h3>Welcome to ShopEase Seller Panel! 👋</h3>
                            <p>
                                Manage your store, products and business
                                from one place.
                            </p>
                        </div>

                        <div className="row g-4 mt-2">

                            <div className="col-md-6 col-xl-4">
                                <div className="seller-stat">
                                    <FiPackage />
                                    <h4>{sellerProducts.length}</h4>
                                    <p>Total Products</p>
                                </div>
                            </div>

                            <div className="col-md-6 col-xl-4">
                                <div className="seller-stat">
                                    <FiShoppingBag />
                                    <h4>{summary.orderCount}</h4>
                                    <p>Total Orders</p>
                                </div>
                            </div>

                            <div className="col-md-6 col-xl-4">
                                <div className="seller-stat">
                                    <FiDollarSign />
                                    <h4>{formatPrice(summary.earned)}</h4>
                                    <p>Total Earnings</p>
                                </div>
                            </div>

                        </div>

                        <div className="seller-panel mt-4">
                            <h4>Quick Actions</h4>

                            <button
                                onClick={() => setActiveTab('My Products')}
                            >
                                <FiPackage /> Manage Products
                            </button>

                            <button
                                onClick={() => setActiveTab('Store Profile')}
                            >
                                <FiSettings /> Manage Store
                            </button>
                        </div>

                    </>

                )}

                {/* Products */}


                {/* My Products */}

                {activeTab === 'My Products' && (

                    <div className="seller-panel">

                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h4>My Products</h4>

                            <button
                                className="seller-add-btn"
                                onClick={() => navigate('/seller/add-product')}
                            >
                                + Add Product
                            </button>
                        </div>

                        {sellerProducts.length === 0 ? (

                            <div className="text-center py-5">
                                <FiPackage className="seller-empty-icon" />

                                <h5>No Products Added</h5>

                                <p>Start adding products to your store.</p>

                                <button
                                    className="seller-add-btn"
                                    onClick={() => navigate('/seller/add-product')}
                                >
                                    Add Your First Product
                                </button>
                            </div>

                        ) : (

                            <div className="table-responsive">

                                <table className="table">

                                    <thead>
                                        <tr>
                                            <th>Product</th>
                                            <th>Price</th>
                                            <th>Category</th>
                                            <th>Stock</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {sellerProducts.map(product => (

                                            <tr key={product.id}>

                                                <td>
                                                    <div className="d-flex align-items-center gap-2">

                                                        <img
                                                            src={product.image}
                                                            alt={product.name}
                                                            style={{
                                                                width: '45px',
                                                                height: '45px',
                                                                objectFit: 'cover',
                                                                borderRadius: '6px'
                                                            }}
                                                        />

                                                        {product.name}

                                                    </div>
                                                </td>

                                                <td>
                                                    ₹{Number(product.price).toLocaleString('en-IN')}
                                                    {Number(product.oldPrice) > Number(product.price) && (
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

                                                <td>{product.stock}</td>

                                                <td>
                                                    <div className="product-actions">
                                                        <button
                                                            className="edit-product-btn"
                                                            onClick={() => navigate(`/seller/edit-product/${product.id}`)}
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                        className="delete-product-btn"
                                                        onClick={() => {
                                                            if (window.confirm('Delete this product?')) {
                                                                deleteProduct(product.id);
                                                            }
                                                        }}
                                                    >
                                                        Delete
                                                    </button>
                                                    </div>
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                )}


                {/* Orders */}

                {activeTab === 'My Orders' && <SellerOrders user={user} />}

                {/* Earnings */}

                {activeTab === 'Earnings' && <SellerEarnings user={user} />}

                {/* Store Profile */}

                {activeTab === 'Store Profile' && (

                    <div className="seller-panel">
                        <h4>Store Information</h4>

                        <label>Owner Name</label>
                        <input value={user.name} readOnly />

                        <label>Email Address</label>
                        <input value={user.email} readOnly />

                        <label>Store Name</label>
                        <input value={user.storeName || ''} readOnly />

                        <label>Account Type</label>
                        <input value="Seller" readOnly />

                        <p className="text-muted mt-3">
                            Store editing will be added later.
                        </p>
                    </div>

                )}

            </main>

        </div>
    );
}

export default SellerDashboard;