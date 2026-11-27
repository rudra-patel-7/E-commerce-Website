import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

import StatusBadge from './StatusBadge';
import { formatDate, getOrderStatus, getOrders } from '../data/orders';
import { formatPrice } from '../data/products';

function AdminOrders() {

  const [search, setSearch] = useState('');

  const query = search.trim().toLowerCase();

  const orders = getOrders()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .filter(order =>
      [order.id, order.customerName, order.customerEmail]
        .some(text => String(text).toLowerCase().includes(query))
    );

  return (
    <div className="seller-panel">

      <div className="admin-toolbar">

        <p className="mb-0 text-muted">{orders.length} orders</p>

        <div className="shop-search">
          <FiSearch />
          <input
            placeholder="Search order ID, customer name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

      </div>

      {orders.length === 0 ? (

        <p className="text-muted text-center py-4 mb-0">No orders found.</p>

      ) : (

        <div className="table-responsive">

          <table className="table">

            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {orders.map(order => (

                <tr key={order.id}>

                  <td>
                    <strong>#{order.id}</strong>
                    <br />
                    <small className="text-muted">{formatDate(order.createdAt)}</small>
                  </td>

                  <td>
                    {order.customerName}
                    <br />
                    <small className="text-muted">{order.customerEmail}</small>
                  </td>

                  <td className="admin-order-items">
                    {order.items.map(item => (
                      <div key={item.id}>
                        {item.name} × {item.quantity}
                        <small className="text-muted"> · {item.seller}</small>
                        {' '}
                        <StatusBadge status={item.status} />
                      </div>
                    ))}
                  </td>

                  <td>
                    {formatPrice(order.total)}
                    <br />
                    <small className="text-muted">{order.paymentMethod}</small>
                  </td>

                  <td><StatusBadge status={getOrderStatus(order)} /></td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

export default AdminOrders;