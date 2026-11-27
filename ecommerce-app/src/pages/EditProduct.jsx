import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiEdit } from 'react-icons/fi';

import { useAuth } from '../context/AuthContext';
import {
  CATEGORIES,
  getOwnedProduct,
  updateSellerProduct
} from '../data/products';

function EditProduct() {

  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const product =
    user && user.role === 'seller' ? getOwnedProduct(id, user.id) : null;

  const [form, setForm] = useState({
    name: product ? product.name : '',
    price: product ? String(product.price) : '',
    category: product ? product.category : '',
    stock: product ? String(product.stock) : '',
    image: product ? product.image : '',
    description: product ? product.description : ''
  });

  const [error, setError] = useState('');

  const goToProducts = () =>
    navigate('/seller/dashboard', { state: { tab: 'My Products' } });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  if (!user || user.role !== 'seller') {
    return (
      <div className="container text-center py-5">
        <h3>Seller Login Required</h3>
        <Link to="/seller/login">Go to Seller Login</Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container text-center py-5">
        <h3>Product Not Found</h3>
        <p className="text-muted">
          This product does not exist or does not belong to your store.
        </p>
        <button className="btn btn-dark mt-2" onClick={goToProducts}>
          Back to My Products
        </button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const price = Number(form.price);
    const stock = Number(form.stock);

    if (!Number.isFinite(price) || price < 1) {
      setError('Price must be at least ₹1.');
      return;
    }

    if (!Number.isInteger(stock) || stock < 0) {
      setError('Stock must be a whole number (0 or more).');
      return;
    }

    const result = updateSellerProduct(product.id, user.id, {
      name: form.name.trim(),
      price,
      category: form.category,
      stock,
      image: form.image.trim(),
      description: form.description.trim()
    });

    if (!result.success) {
      setError(result.message);
      return;
    }

    goToProducts();
  };

  return (
    <div className="add-product-page">

      <div className="add-product-card">

        <button
          type="button"
          className="back-product-btn"
          onClick={goToProducts}
        >
          <FiArrowLeft /> Back to My Products
        </button>

        <div className="add-product-heading">
          <FiEdit />
          <h2>Edit Product</h2>
          <p>Update the details of this product in {user.storeName}</p>
        </div>

        <form onSubmit={handleSubmit}>

          <label>Product Name *</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter product name"
            required
          />

          <div className="row">

            <div className="col-md-6">
              <label>Product Price (₹) *</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="Enter price"
                min="1"
                required
              />
            </div>

            <div className="col-md-6">
              <label>Stock Quantity *</label>
              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={handleChange}
                placeholder="Enter quantity"
                min="0"
                required
              />
            </div>

          </div>

          <label>Product Category *</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            {CATEGORIES.map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <label>Product Image URL *</label>
          <input
            type="url"
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
            required
          />

          {form.image && (
            <div className="product-preview">
              <p>Image Preview</p>
              <img
                src={form.image}
                alt="Product Preview"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                onLoad={(e) => {
                  e.currentTarget.style.display = 'block';
                }}
              />
            </div>
          )}

          <label>Product Description *</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe your product..."
            rows="5"
            required
          />

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="save-product-btn">
            <FiEdit /> Save Changes
          </button>

        </form>

      </div>

    </div>
  );
}

export default EditProduct;