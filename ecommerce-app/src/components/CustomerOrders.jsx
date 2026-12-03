import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage } from 'react-icons/fi';

import StatusBadge from './StatusBadge';
import ProductLink from './ProductLink';
import {
  ORDER_STATUS,
  cancelOrderItem,
  formatDate,
  getCustomerOrders,
  getOrderStatus
} from '../data/orders';
import { PLACEHOLDER_IMAGE, formatPrice, getStoreByKey, getStoreKey } from '../data/products';

function CustomerOrders({ user }) {

  const [orders, setOrders] = useState(() => getCustomerOrders(user.id));
  const [message, setMessage] = useState('');

  const handleCancel = (orderId, itemId) => {
    if (!window.confirm('Cancel this item?')) return;

    const result = cancelOrderItem(orderId, itemId, user.id);

    setMessage(result.success ? 'Item cancelled.' : result.message);
    setOrders(getCustomerOrders(user.id));
  };

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = PLACEHOLDER_IMAGE;
  };

  if (orders.length === 0) {
    return (
      <div className="dashboard-panel text-center">
        <FiPackage className="empty-icon" />
        <h4>No Orders Yet</h4>
        <p>You haven't placed any orders yet.</p>

        <Link to="/shop" className="dashboard-shop-btn">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>

      {message && <p className="orders-message">{message}</p>}

      {orders.map(order => (

        <div className="order-card" key={order.id}>

          <div className="order-card-header">
            <div>
              <strong>Order #{order.id}</strong>
              <small>Placed on {formatDate(order.createdAt)}</small>
            </div>

            <StatusBadge status={getOrderStatus(order)} />
          </div>

          {order.items.map(item => (

            <div className="order-item" key={item.id}>

              <ProductLink productId={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  onError={handleImageError}
                />
              </ProductLink>

              <div className="order-item-info">
                <h6>
                  <ProductLink productId={item.id}>{item.name}</ProductLink>
                </h6>
                <small>
                  {item.quantity} × {formatPrice(item.price)} · Sold by{' '}
                  {getStoreByKey(getStoreKey(item)) ? (
                    <Link to={`/store/${getStoreKey(item)}`} className="store-link">
                      {item.seller}
                    </Link>
                  ) : (
                    item.seller
                  )}
                </small>
              </div>

              <div className="order-item-side">
                <StatusBadge status={item.status} />

                {item.status === ORDER_STATUS.PLACED && (
                  <button
                    className="order-cancel-btn"
                    onClick={() => handleCancel(order.id, item.id)}
                  >
                    Cancel
                  </button>
                )}
              </div>

            </div>

          ))}

          <div className="order-card-footer">

            <div>
              <small>Delivering to</small>
              <p>
                {order.address.fullName}, {order.address.line1},{' '}
                {order.address.city}, {order.address.state} - {order.address.pincode}
              </p>
              <small>{order.paymentMethod}</small>
            </div>

            <div className="order-total">
              {order.discount > 0 && (
                <small>
                  Coupon {order.coupon.code}: -{formatPrice(order.discount)}
                </small>
              )}
              <small>
                Shipping: {order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}
              </small>
              <strong>Total: {formatPrice(order.total)}</strong>
            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

export default CustomerOrders;