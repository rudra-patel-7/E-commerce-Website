import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import {
  FiGrid,
  FiUser,
  FiPackage,
  FiHeart,
  FiSettings,
  FiLogOut,
  FiShoppingBag
} from 'react-icons/fi';

import { useAuth } from '../context/AuthContext';
import CustomerOrders from '../components/CustomerOrders';
import WishlistContent from '../components/WishlistContent';

// Tab names used in the address, for example /account?tab=orders
const TABS = {
  dashboard: 'Dashboard',
  profile: 'My Profile',
  orders: 'My Orders',
  wishlist: 'My Wishlist',
  settings: 'Settings'
};

function CustomerDashboard() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // The open tab is read from the address, so a link can open any tab directly
  // and the tab also survives a page refresh.
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab = TABS[searchParams.get('tab')] || 'Dashboard';

  const setActiveTab = (name) => {
    const key = Object.keys(TABS).find(item => TABS[item] === name);

    setSearchParams(key && key !== 'dashboard' ? { tab: key } : {});
  };

  if (!user) {
    return (
      <div className="container text-center py-5">
        <h3>Please Login First</h3>
        <Link to="/login" className="btn btn-primary mt-3">
          Login
        </Link>
      </div>
    );
  }

  if (user.role === 'seller') {
    return <Navigate to="/seller/dashboard" replace />;
  }

  const menuItems = [
    { name: 'Dashboard', icon: <FiGrid /> },
    { name: 'My Profile', icon: <FiUser /> },
    { name: 'My Orders', icon: <FiPackage /> },
    { name: 'My Wishlist', icon: <FiHeart /> },
    { name: 'Settings', icon: <FiSettings /> }
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="customer-dashboard">

      {/* Sidebar */}

      <aside className="dashboard-sidebar">

        <h3>My Account</h3>

        <div className="dashboard-user">
          <div className="user-avatar">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h6>{user.name}</h6>
            <small>{user.email}</small>
          </div>
        </div>

        <div className="dashboard-menu">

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
            className="dashboard-logout"
            onClick={handleLogout}
          >
            <FiLogOut />
            Logout
          </button>

        </div>

      </aside>

      {/* Main Content */}

      <main className="dashboard-main">

        <div className="dashboard-heading">
          <div>
            <span className="small-label">MY ACCOUNT</span>
            <h2>{activeTab}</h2>
            <p>Welcome back, {user.name}!</p>
          </div>

          <Link to="/shop" className="dashboard-shop-btn">
            <FiShoppingBag /> Continue Shopping
          </Link>
        </div>

        {/* Dashboard Overview */}

        {activeTab === 'Dashboard' && (

          <div className="dashboard-content">

            <div className="welcome-card">
              <h3>Hello, {user.name}! 👋</h3>
              <p>
                Welcome to your ShopEase customer dashboard.
                Manage your account and explore our products.
              </p>
            </div>

            <div className="row g-4 mt-2">

              <div className="col-md-6">
                <div className="dashboard-stat">
                  <FiPackage />
                  <h4>My Orders</h4>
                  <p>View your purchase history</p>
                  <button onClick={() => setActiveTab('My Orders')}>
                    View Orders →
                  </button>
                </div>
              </div>

              <div className="col-md-6">
                <div className="dashboard-stat">
                  <FiHeart />
                  <h4>My Wishlist</h4>
                  <p>Explore your favourite products</p>
                  <button onClick={() => setActiveTab('My Wishlist')}>
                    View Wishlist →
                  </button>
                </div>
              </div>

            </div>

            <div className="profile-summary mt-4">
              <h4>Account Information</h4>

              <p>
                <strong>Name:</strong> {user.name}
              </p>

              <p>
                <strong>Email:</strong> {user.email}
              </p>

              <p>
                <strong>Account Type:</strong> Customer
              </p>

              <button onClick={() => setActiveTab('My Profile')}>
                Edit Profile
              </button>
            </div>

          </div>

        )}

        {/* Profile */}

        {activeTab === 'My Profile' && (

          <div className="dashboard-panel">
            <h4>Personal Information</h4>

            <div className="profile-avatar-large">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <label>Full Name</label>
            <input value={user.name} readOnly />

            <label>Email Address</label>
            <input value={user.email} readOnly />

            <label>Account Type</label>
            <input value="Customer" readOnly />

            <p className="text-muted mt-3">
              Profile editing will be connected to the backend later.
            </p>
          </div>

        )}

        {/* Orders */}

        {activeTab === 'My Orders' && <CustomerOrders user={user} />}

        {/* Wishlist */}

        {activeTab === 'My Wishlist' && (
          <WishlistContent columnClass="col-6 col-xl-4" />
        )}

        {/* Settings */}

        {activeTab === 'Settings' && (

          <div className="dashboard-panel">
            <h4>Account Settings</h4>

            <p>
              Name: {user.name}
            </p>

            <p>
              Email: {user.email}
            </p>

            <button
              className="dashboard-logout-button"
              onClick={handleLogout}
            >
              <FiLogOut /> Logout Account
            </button>
          </div>

        )}

      </main>

    </div>
  );
}

export default CustomerDashboard;