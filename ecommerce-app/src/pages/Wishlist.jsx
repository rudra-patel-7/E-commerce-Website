import { Link } from 'react-router-dom';

import WishlistContent from '../components/WishlistContent';
import { useAuth } from '../context/AuthContext';

function Wishlist() {

  const { user } = useAuth();

  if (!user) {
    return (
      <div className="container text-center py-5">
        <h3>Please Login to See Your Wishlist</h3>
        <Link to="/login" className="btn btn-primary mt-3">
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <div className="shop-heading">
        <span className="small-label">SAVED ITEMS</span>
        <h1>My Wishlist</h1>
        <p>Products you saved for later.</p>
      </div>

      <WishlistContent />

    </div>
  );
}

export default Wishlist;