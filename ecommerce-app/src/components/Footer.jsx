import { Link } from 'react-router-dom';

function Footer() {

  return (
    <footer className="site-footer">

      <div className="container">

        <div className="row g-4">

          <div className="col-lg-4">
            <Link className="footer-brand" to="/">
              Shop<span>Ease.</span>
            </Link>

            <p className="footer-text">
              A multi-vendor marketplace where trusted sellers
              and happy customers meet in one place.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <h6>Shop</h6>
            <Link to="/">Home</Link>
            <Link to="/shop">All Products</Link>
            <Link to="/cart">My Cart</Link>
          </div>

          <div className="col-6 col-lg-3">
            <h6>Sell on ShopEase</h6>
            <Link to="/seller/login">Seller Login</Link>
            <Link to="/seller/register">Register as Seller</Link>
            <Link to="/seller/dashboard">Seller Dashboard</Link>
          </div>

          <div className="col-6 col-lg-3">
            <h6>Account</h6>
            <Link to="/login">Customer Login</Link>
            <Link to="/register">Create Account</Link>
            <Link to="/account">My Account</Link>
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} ShopEase. All rights reserved.
          <Link to="/admin/login" className="footer-admin-link">Admin</Link>
        </div>

      </div>

    </footer>
  );
}

export default Footer;