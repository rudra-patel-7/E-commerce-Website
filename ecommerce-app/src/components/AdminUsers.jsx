import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

import StatusBadge from './StatusBadge';
import { deleteUserAccount, getManagedUsers, setUserBlocked } from '../data/admin';
import { formatDate } from '../data/orders';

const FILTERS = [
  { label: 'All', role: null },
  { label: 'Customers', role: 'customer' },
  { label: 'Sellers', role: 'seller' }
];

// Account ids are creation timestamps, so they double as the joined date.
const joinedDate = (account) =>
  account.id > 1e12 ? formatDate(new Date(account.id).toISOString()) : '—';

function AdminUsers({ onChange }) {

  const [filter, setFilter] = useState(FILTERS[0]);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  const query = search.trim().toLowerCase();

  const accounts = getManagedUsers().filter(account =>
    (filter.role === null || account.role === filter.role) &&
    [account.name, account.email, account.storeName]
      .filter(Boolean)
      .some(text => text.toLowerCase().includes(query))
  );

  const handleBlock = (account) => {
    const blocking = !account.blocked;

    if (!window.confirm(`${blocking ? 'Block' : 'Unblock'} ${account.name}?`)) return;

    const result = setUserBlocked(account.id, blocking);

    setMessage(
      result.success
        ? `${account.name} has been ${blocking ? 'blocked' : 'unblocked'}.`
        : result.message
    );

    onChange();
  };

  const handleDelete = (account) => {
    const warning = account.role === 'seller'
      ? `Delete ${account.name} and every product of ${account.storeName || 'this store'}? This cannot be undone.`
      : `Delete the account of ${account.name}? This cannot be undone.`;

    if (!window.confirm(warning)) return;

    const result = deleteUserAccount(account.id);

    setMessage(
      result.success ? `${account.name} has been deleted.` : result.message
    );

    onChange();
  };

  return (
    <div className="seller-panel">

      <div className="admin-toolbar">

        <div className="admin-filters">
          {FILTERS.map(item => (
            <button
              key={item.label}
              className={`admin-filter-btn ${filter.label === item.label ? 'active' : ''}`}
              onClick={() => setFilter(item)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="shop-search">
          <FiSearch />
          <input
            placeholder="Search name, email or store..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

      </div>

      {message && <p className="orders-message">{message}</p>}

      {accounts.length === 0 ? (

        <p className="text-muted text-center py-4 mb-0">No accounts found.</p>

      ) : (

        <div className="table-responsive">

          <table className="table">

            <thead>
              <tr>
                <th>Account</th>
                <th>Role</th>
                <th>Store / Phone</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {accounts.map(account => (

                <tr key={account.id}>

                  <td>
                    <strong>{account.name}</strong>
                    <br />
                    <small className="text-muted">{account.email}</small>
                  </td>

                  <td>
                    <StatusBadge status={account.role === 'seller' ? 'Seller' : 'Customer'} />
                  </td>

                  <td>
                    {account.role === 'seller' ? (
                      <>
                        {account.storeName}
                        <br />
                        <small className="text-muted">{account.phone}</small>
                      </>
                    ) : '—'}
                  </td>

                  <td>{joinedDate(account)}</td>

                  <td>
                    <StatusBadge status={account.blocked ? 'Blocked' : 'Active'} />
                  </td>

                  <td>
                    <div className="product-actions">

                      <button
                        className="edit-product-btn"
                        onClick={() => handleBlock(account)}
                      >
                        {account.blocked ? 'Unblock' : 'Block'}
                      </button>

                      <button
                        className="delete-product-btn"
                        onClick={() => handleDelete(account)}
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

export default AdminUsers;