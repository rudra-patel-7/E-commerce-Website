import { Link, Navigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

// Protects a page for one account type.
// Visitors are sent to the matching login page; the wrong account type sees a clear message.
function RequireRole({ role, children }) {

  const { user } = useAuth();

  if (!user) {
    return (
      <Navigate
        to={role === 'seller' ? '/seller/login' : '/login'}
        replace
      />
    );
  }

  if (user.role !== role) {
    const isSeller = user.role === 'seller';

    return (
      <div className="container text-center py-5">

        <h3>{role === 'seller' ? 'Seller Account Required' : 'Customer Account Required'}</h3>

        <p className="text-muted">
          This page is only for {role} accounts. You are logged in as a {user.role}.
        </p>

        <Link
          to={isSeller ? '/seller/dashboard' : '/'}
          className="btn btn-dark mt-2"
        >
          {isSeller ? 'Go to Seller Dashboard' : 'Go to Home'}
        </Link>

      </div>
    );
  }

  return children;
}

export default RequireRole;