import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import AuthSwitch from '../components/AuthSwitch';
import PasswordInput from '../components/PasswordInput';
import { useAuth } from '../context/AuthContext';

function Register() {

  const { user, register, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = register(name, email, password);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
  };

  if (user) {
    if (user.role === 'customer') {
      return <Navigate to="/" replace />;
    }

    return (
      <div className="container text-center py-5">
        <h3>You are logged in as {user.role === 'admin' ? 'an admin' : 'a seller'}</h3>
        <p className="text-muted">
          To create a customer account, please logout first.
        </p>
        <button className="btn btn-dark mt-2" onClick={logout}>
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="auth-container">

      <div className="auth-card">

        <AuthSwitch
          active="customer"
          customerTo="/register"
          sellerTo="/seller/register"
        />


        <h2>Create Account</h2>

        <p>Join ShopEase today!</p>

        <form onSubmit={handleSubmit}>

          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <PasswordInput
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
            autoComplete="new-password"
          />

          {error && (
            <p className="auth-error">{error}</p>
          )}

          <button type="submit">
            Create Account
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?

          <Link to="/login"> Login</Link>
        </p>

      </div>

    </div>
  );
}

export default Register;