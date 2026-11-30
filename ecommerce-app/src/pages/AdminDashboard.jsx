import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  FiClock,
  FiDollarSign,
  FiGrid,
  FiLogOut,
  FiPackage,
  FiSettings,
  FiShield,
  FiShoppingBag,
  FiTag,
  FiUsers
} from 'react-icons/fi';

import AdminCoupons from '../components/AdminCoupons';
import AdminOrders from '../components/AdminOrders';
import AdminProducts from '../components/AdminProducts';
import AdminSettings from '../components/AdminSettings';
import AdminUsers from '../components/AdminUsers';
import { useAuth } from '../context/AuthContext';
import { getAdminStats } from '../data/admin';
import { formatPrice } from '../data/products';

function AdminDashboard() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('Overview');

  // Changing this number re-renders the page so every table shows fresh data.
  const [, setVersion] = useState(0);
  const refresh = () => setVersion(value => value + 1);

  if (!user || user.role !== 'admin') {
    return (
      <div className="container text-center py-5">
        <h3>Admin Login Required</h3>
        <Link to="/admin/login" className="btn btn-primary mt-3">
          Admin Login
        </Link>
      </div>
    );
  }

  const stats = getAdminStats();

  const menuItems = [
    { name: 'Overview', icon: <FiGrid /> },
    { name: 'Users', icon: <FiUsers /> },
    { name: 'Products', icon: <FiPackage /> },
    { name: 'Orders', icon: <FiShoppingBag /> },
    { name: 'Coupons', icon: <FiTag /> },
    { name: 'Settings', icon: <FiSettings /> }
  ];

  const statCards = [
    { icon: <FiUsers />, value: stats.customers, label: 'Customers' },
    { icon: <FiShoppingBag />, value: stats.sellers, label: 'Sellers' },
    { icon: <FiPackage />, value: stats.products, label: 'Products' },
    { icon: <FiShoppingBag />, value: stats.orders, label: 'Orders' },
    { icon: <FiDollarSign />, value: formatPrice(stats.revenue), label: 'Delivered Sales' },
    { icon: <FiClock />, value: formatPrice(stats.pending), label: 'Pending Sales' }
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="seller-dashboard">

      {/* Sidebar */}

      <aside className="seller-sidebar">

        <h3>
          <FiShield /> Admin Panel
        </h3>

        <div className="seller-user">
          <div className="seller-avatar">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h6>{user.name}</h6>
            <small>{user.email}</small>
          </div>
        </div>

        <div className="seller-menu">

          {menuItems.map(item => (
            <button
              key={item.name}
              className={activeTab === item.name ? 'active' : ''}
              onClick={() => setActiveTab(item.name)}
            >
              {item.icon}
              {item.name}
            </button>
          ))}

          <button className="seller-logout" onClick={handleLogout}>
            <FiLogOut /> Logout
          </button>

        </div>

      </aside>

      {/* Main Content */}

      <main className="seller-main">

        <div className="seller-heading">

          <div>
            <span className="small-label">ADMIN CONTROL PANEL</span>
            <h2>{activeTab}</h2>
            <p>Manage users, products and orders of the whole store.</p>
          </div>

          <Link to="/shop" className="seller-view-btn">
            View Website
          </Link>

        </div>

        {activeTab === 'Overview' && (
          <>
            <div className="seller-welcome">
              <h3>Welcome back, {user.name}!</h3>
              <p>
                {stats.blocked > 0
                  ? `${stats.blocked} account(s) are currently blocked.`
                  : 'Everything looks good. No accounts are blocked.'}
              </p>
            </div>

            <div className="row g-4 mt-2">
              {statCards.map(card => (
                <div className="col-md-6 col-xl-4" key={card.label}>
                  <div className="seller-stat">
                    {card.icon}
                    <h4>{card.value}</h4>
                    <p>{card.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'Users' && <AdminUsers onChange={refresh} />}

        {activeTab === 'Products' && <AdminProducts onChange={refresh} />}

        {activeTab === 'Orders' && <AdminOrders />}

        {activeTab === 'Coupons' && <AdminCoupons onChange={refresh} />}

        {activeTab === 'Settings' && <AdminSettings user={user} />}

      </main>

    </div>
  );
}

export default AdminDashboard;