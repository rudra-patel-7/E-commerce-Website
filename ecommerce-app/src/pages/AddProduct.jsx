import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiArrowLeft, FiPlusCircle } from 'react-icons/fi';

function AddProduct() {

  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    image: '',
    description: ''
  });

  // eslint-disable-next-line no-unused-vars
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user || user.role !== 'seller') {
      navigate('/seller/login');
      return;
    }

    const products = JSON.parse(
      localStorage.getItem('shopease-products') || '[]'
    );

    const newProduct = {
      id: Date.now(),
      sellerId: user.id,
      sellerName: user.name,
      storeName: user.storeName,
      name: form.name.trim(),
      price: Number(form.price),
      category: form.category,
      stock: Number(form.stock),
      image: form.image.trim(),
      description: form.description.trim(),
      createdAt: new Date().toISOString()
    };

    products.push(newProduct);

    localStorage.setItem(
      'shopease-products',
      JSON.stringify(products)
    );

    navigate('/seller/dashboard', { state: { tab: 'My Products' } });
  };

  if (!user || user.role !== 'seller') {
    return (
      <div className="container text-center py-5">
        <h3>Seller Login Required</h3>
        <Link to="/seller/login">Go to Seller Login</Link>
      </div>
    );
  }

  return (
    <div className="add-product-page">

      <div className="add-product-card">

        <button
          className="back-product-btn"
          onClick={() => navigate('/seller/dashboard', { state: { tab: 'My Products' } })}
        >
          <FiArrowLeft /> Back to Dashboard
        </button>

        <div className="add-product-heading">
          <FiPlusCircle />
          <h2>Add New Product</h2>
          <p>Add a new product to {user.storeName}</p>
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
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Accessories">Accessories</option>
            <option value="Home & Living">Home & Living</option>
            <option value="Beauty">Beauty</option>
            <option value="Sports">Sports</option>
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

          {error && (
            <p className="auth-error">{error}</p>
          )}

          <button type="submit" className="save-product-btn">
            <FiPlusCircle /> Save Product
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddProduct;