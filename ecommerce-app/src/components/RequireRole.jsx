import { Link, Navigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

// Protects a page for one account type.
// Visitors are sent to the matching login page; the wrong account type sees a clear message.
function RequireRole({ role, children }) {

  const { user } = useAuth();

  if (!user) {
    const loginPaths = {
      admin: '/admin/login',
      seller: '/seller/login',
      customer: '/login'
    };

    return <Navigate to={loginPaths[role]} replace />;
  }

  if (user.role !== role) {
    const home = {
      admin: { to: '/admin', label: 'Go to Admin Panel' },
      seller: { to: '/seller/dashboard', label: 'Go to Seller Dashboard' },
      customer: { to: '/', label: 'Go to Home' }
    }[user.role];

    return (
      <div className="container text-center py-5">

        <h3>{role.charAt(0).toUpperCase() + role.slice(1)} Account Required</h3>

        <p className="text-muted">
          This page is only for {role} accounts. You are logged in as {user.role === 'admin' ? 'an' : 'a'} {user.role}.
        </p>

        <Link to={home.to} className="btn btn-dark mt-2">
          {home.label}
        </Link>

      </div>
    );
  }

  return children;
}

export default RequireRole;