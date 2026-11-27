import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';

import AuthSwitch from '../components/AuthSwitch';
import { useAuth } from '../context/AuthContext';

const CONTENT = {
  customer: {
    title: 'Welcome Back!',
    subtitle: 'Login to your ShopEase customer account.',
    footerText: "Don't have an account?",
    footerTo: '/register',
    footerLabel: 'Create Account'
  },
  seller: {
    title: 'Seller Login',
    subtitle: 'Login to manage your store, products and orders.',
    footerText: 'New seller?',
    footerTo: '/seller/register',
    footerLabel: 'Register your store'
  }
};

// One component, two pages:
//   /login         -> <Login role="customer" />
//   /seller/login  -> <Login role="seller" />
function Login({ role = 'customer' }) {

  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const content = CONTENT[role];

  // Already logged in: go to the right home instead of showing a login form.
  if (user) {
    return (
      <Navigate
        to={user.role === 'seller' ? '/seller/dashboard' : '/'}
        replace
      />
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const result = login(email, password, role);

    if (result.success) {
      navigate(result.role === 'seller' ? '/seller/dashboard' : '/');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <AuthSwitch
          active={role}
          customerTo="/login"
          sellerTo="/seller/login"
        />

        <h2>{content.title}</h2>
        <p>{content.subtitle}</p>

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
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          {error && <p className="auth-error">{error}</p>}

          <button type="submit">
            {role === 'seller' ? 'Login as Seller' : 'Login'}
          </button>

        </form>

        <p className="auth-footer">
          {content.footerText}
          <Link to={content.footerTo}> {content.footerLabel}</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;