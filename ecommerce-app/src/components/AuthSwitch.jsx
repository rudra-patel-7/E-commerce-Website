import { Link } from 'react-router-dom';

// Small "Customer | Seller" switch shown at the top of every login and register card.
function AuthSwitch({ active, customerTo, sellerTo }) {

  return (
    <div className="auth-switch">

      <Link
        to={customerTo}
        className={active === 'customer' ? 'active' : ''}
      >
        Customer
      </Link>

      <Link
        to={sellerTo}
        className={active === 'seller' ? 'active' : ''}
      >
        Seller
      </Link>

    </div>
  );
}

export default AuthSwitch;