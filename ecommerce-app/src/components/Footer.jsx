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
            <Link to="/seller/register">Become a Seller</Link>
            <Link to="/seller/dashboard">Seller Dashboard</Link>
            <Link to="/seller/add-product">Add a Product</Link>
          </div>

          <div className="col-6 col-lg-3">
            <h6>Account</h6>
            <Link to="/login">Login</Link>
            <Link to="/register">Create Account</Link>
            <Link to="/account">My Account</Link>
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} ShopEase. All rights reserved.
        </div>

      </div>

    </footer>
  );
}

export default Footer;