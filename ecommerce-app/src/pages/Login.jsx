import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';

import AuthSwitch from '../components/AuthSwitch';
import PasswordInput from '../components/PasswordInput';
import { useAuth } from '../context/AuthContext';

const CONTENT = {
  customer: {
    title: 'Welcome Back!',
    subtitle: 'Login to your ShopEase customer account.',
    button: 'Login',
    footerText: "Don't have an account?",
    footerTo: '/register',
    footerLabel: 'Create Account'
  },
  seller: {
    title: 'Seller Login',
    subtitle: 'Login to manage your store, products and orders.',
    button: 'Login as Seller',
    footerText: 'New seller?',
    footerTo: '/seller/register',
    footerLabel: 'Register your store'
  },
  admin: {
    title: 'Admin Login',
    subtitle: 'Restricted area. Authorized staff only.',
    button: 'Login as Admin'
  }
};

const homeFor = (role) => {
  if (role === 'admin') return '/admin';
  if (role === 'seller') return '/seller/dashboard';
  return '/';
};

// One component, three pages:
//   /login         -> <Login role="customer" />
//   /seller/login  -> <Login role="seller" />
//   /admin/login   -> <Login role="admin" />
function Login({ role = 'customer' }) {

  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const content = CONTENT[role];

  // Set by the Forgot Password page after a successful reset.
  const successMessage = location.state && location.state.message;

  // Already logged in: go to the right home instead of showing a login form.
  if (user) {
    return <Navigate to={homeFor(user.role)} replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const result = login(email, password, role);

    if (result.success) {
      navigate(homeFor(result.role));
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        {role !== 'admin' && (
          <AuthSwitch
            active={role}
            customerTo="/login"
            sellerTo="/seller/login"
          />
        )}

        <h2>{content.title}</h2>
        <p>{content.subtitle}</p>

        {successMessage && <p className="orders-message">{successMessage}</p>}

        <form onSubmit={handleSubmit}>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <PasswordInput
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />

          {role !== 'admin' && (
            <Link to="/forgot-password" className="forgot-link">
              Forgot password?
            </Link>
          )}

          {error && <p className="auth-error">{error}</p>}

          <button type="submit">{content.button}</button>

        </form>

        {role !== 'admin' && (
          <p className="auth-footer">
            {content.footerText}
            <Link to={content.footerTo}> {content.footerLabel}</Link>
          </p>
        )}

      </div>
    </div>
  );
}

export default Login;