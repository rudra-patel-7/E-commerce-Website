
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingBag } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

function SellerRegister() {

  const { registerSeller } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    storeName: '',
    description: '',
    password: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const result = registerSeller(form);

    if (result.success) {
      navigate('/seller/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="seller-register-page">

      <div className="seller-register-card">

        <div className="seller-icon">
          <FiShoppingBag />
        </div>

        <h2>Become a Seller</h2>

        <p>
          Start your online business with ShopEase.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Full Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />

          <label>Store Name</label>
          <input
            name="storeName"
            value={form.storeName}
            onChange={handleChange}
            placeholder="Enter your store name"
            required
          />

          <label>Store Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Tell customers about your store"
            rows="3"
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Create password"
            minLength="6"
            required
          />

          {error && (
            <p className="auth-error">{error}</p>
          )}

          <button type="submit">
            Create Seller Account
          </button>

        </form>

        <p className="auth-footer">
          Already registered?
          <Link to="/login"> Login</Link>
        </p>

      </div>

    </div>
  );
}

export default SellerRegister;
