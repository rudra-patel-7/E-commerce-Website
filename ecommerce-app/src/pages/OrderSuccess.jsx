import { Link, useParams } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';

import { useAuth } from '../context/AuthContext';
import { formatDate, getOrderById } from '../data/orders';
import { formatPrice } from '../data/products';

function OrderSuccess() {

  const { id } = useParams();
  const { user } = useAuth();

  const order = getOrderById(id);

  if (!user || !order || String(order.customerId) !== String(user.id)) {
    return (
      <div className="container text-center py-5">
        <h3>Order Not Found</h3>
        <Link to="/account" className="btn btn-dark mt-3">
          Go to My Account
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <div className="order-success">

        <FiCheckCircle className="order-success-icon" />

        <h2>Order Placed Successfully!</h2>

        <p className="text-muted">
          Thank you, {order.customerName}. Your order has been placed.
        </p>

        <div className="order-success-details">

          <div>
            <small>Order ID</small>
            <strong>#{order.id}</strong>
          </div>

          <div>
            <small>Date</small>
            <strong>{formatDate(order.createdAt)}</strong>
          </div>

          <div>
            <small>Total</small>
            <strong>{formatPrice(order.total)}</strong>
          </div>

          {order.discount > 0 && (
            <div>
              <small>Coupon ({order.coupon.code})</small>
              <strong>-{formatPrice(order.discount)}</strong>
            </div>
          )}

          <div>
            <small>Payment</small>
            <strong>{order.paymentMethod}</strong>
          </div>

        </div>

        <p className="order-success-address">
          <small>Delivering to</small>
          {order.address.fullName}, {order.address.line1}, {order.address.city},{' '}
          {order.address.state} - {order.address.pincode}
        </p>

        <div className="order-success-actions">
          <Link to="/account?tab=orders" className="btn btn-dark">
            View My Orders
          </Link>
          <Link to="/shop" className="btn btn-outline-dark">
            Continue Shopping
          </Link>
        </div>

      </div>

    </div>
  );
}

export default OrderSuccess;