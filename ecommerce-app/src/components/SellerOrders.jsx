import { useState } from 'react';
import { FiShoppingBag } from 'react-icons/fi';

import StatusBadge from './StatusBadge';
import {
  ORDER_STATUS,
  advanceSellerItem,
  formatDate,
  getSellerOrders
} from '../data/orders';
import { PLACEHOLDER_IMAGE, formatPrice } from '../data/products';

function SellerOrders({ user }) {

  const [orders, setOrders] = useState(() => getSellerOrders(user.id));
  const [message, setMessage] = useState('');

  const handleAdvance = (orderId, itemId) => {
    const result = advanceSellerItem(orderId, itemId, user.id);

    setMessage(result.success ? 'Order status updated.' : result.message);
    setOrders(getSellerOrders(user.id));
  };

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = PLACEHOLDER_IMAGE;
  };

  if (orders.length === 0) {
    return (
      <div className="seller-panel text-center py-5">
        <FiShoppingBag className="seller-empty-icon" />
        <h4>No Orders Yet</h4>
        <p>Your customer orders will appear here.</p>
      </div>
    );
  }

  // One row per ordered item that belongs to this seller.
  const rows = orders.flatMap(order =>
    order.items.map(item => ({ order, item }))
  );

  return (
    <div className="seller-panel">

      <h4 className="mb-3">Customer Orders</h4>

      {message && <p className="orders-message">{message}</p>}

      <div className="table-responsive">

        <table className="table">

          <thead>
            <tr>
              <th>Order</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Ship To</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {rows.map(({ order, item }) => (

              <tr key={`${order.id}-${item.id}`}>

                <td>
                  <strong>#{order.id}</strong>
                  <br />
                  <small className="text-muted">{formatDate(order.createdAt)}</small>
                </td>

                <td>
                  <div className="d-flex align-items-center gap-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={handleImageError}
                      className="seller-order-img"
                    />
                    <div>
                      {item.name}
                      <br />
                      <small className="text-muted">Qty: {item.quantity}</small>
                    </div>
                  </div>
                </td>

                <td>{formatPrice(item.price * item.quantity)}</td>

                <td className="seller-order-address">
                  {order.address.fullName}
                  <br />
                  {order.address.line1}, {order.address.city},{' '}
                  {order.address.state} - {order.address.pincode}
                  <br />
                  <small className="text-muted">Phone: {order.address.phone}</small>
                </td>

                <td><StatusBadge status={item.status} /></td>

                <td>
                  {item.status === ORDER_STATUS.PLACED && (
                    <button
                      className="seller-action-btn"
                      onClick={() => handleAdvance(order.id, item.id)}
                    >
                      Mark as Shipped
                    </button>
                  )}

                  {item.status === ORDER_STATUS.SHIPPED && (
                    <button
                      className="seller-action-btn"
                      onClick={() => handleAdvance(order.id, item.id)}
                    >
                      Mark as Delivered
                    </button>
                  )}

                  {(item.status === ORDER_STATUS.DELIVERED ||
                    item.status === ORDER_STATUS.CANCELLED) && (
                    <span className="text-muted">—</span>
                  )}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default SellerOrders;