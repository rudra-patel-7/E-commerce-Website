import { useState } from 'react';

import StatusBadge from './StatusBadge';
import {
  COUPON_TYPES,
  addCoupon,
  deleteCoupon,
  describeCoupon,
  getCouponUses,
  getCoupons,
  setCouponActive
} from '../data/coupons';

const EMPTY_FORM = {
  code: '',
  type: 'percent',
  value: '',
  minOrder: '',
  maxDiscount: ''
};

function AdminCoupons({ onChange }) {

  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const coupons = getCoupons();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    const result = addCoupon(form);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setMessage(`Coupon ${form.code.trim().toUpperCase()} created.`);
    setForm(EMPTY_FORM);
    onChange();
  };

  const handleToggle = (coupon) => {
    setError('');
    setMessage('');

    const result = setCouponActive(coupon.code, !coupon.active);

    setMessage(
      result.success
        ? `${coupon.code} is now ${coupon.active ? 'disabled' : 'active'}.`
        : result.message
    );

    onChange();
  };

  const handleDelete = (coupon) => {
    if (!window.confirm(`Delete coupon ${coupon.code}? Past orders keep their discount.`)) return;

    setError('');

    const result = deleteCoupon(coupon.code);

    setMessage(result.success ? `${coupon.code} was deleted.` : result.message);

    onChange();
  };

  return (
    <div>

      <div className="seller-panel mb-4">

        <h4 className="mb-3">Create Coupon</h4>

        <form onSubmit={handleAdd} className="coupon-form">

          <div>
            <label>Code</label>
            <input
              name="code"
              value={form.code}
              onChange={handleChange}
              placeholder="e.g. DIWALI15"
              maxLength={15}
              required
            />
          </div>

          <div>
            <label>Type</label>
            <select name="type" value={form.type} onChange={handleChange}>
              {Object.entries(COUPON_TYPES).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          {form.type !== 'freeship' && (
            <div>
              <label>{form.type === 'percent' ? 'Percent (1-90)' : 'Amount (₹)'}</label>
              <input
                type="number"
                name="value"
                value={form.value}
                onChange={handleChange}
                min="1"
                required
              />
            </div>
          )}

          <div>
            <label>Minimum order (₹)</label>
            <input
              type="number"
              name="minOrder"
              value={form.minOrder}
              onChange={handleChange}
              min="0"
              placeholder="0"
            />
          </div>

          {form.type === 'percent' && (
            <div>
              <label>Max discount (₹)</label>
              <input
                type="number"
                name="maxDiscount"
                value={form.maxDiscount}
                onChange={handleChange}
                min="0"
                placeholder="No limit"
              />
            </div>
          )}

          <div className="coupon-form-action">
            <button type="submit" className="seller-add-btn">
              + Add Coupon
            </button>
          </div>

        </form>

        {error && <p className="auth-error mt-3 mb-0">{error}</p>}
        {message && <p className="orders-message mt-3 mb-0">{message}</p>}

      </div>

      <div className="seller-panel">

        <h4 className="mb-3">All Coupons</h4>

        {coupons.length === 0 ? (

          <p className="text-muted text-center py-4 mb-0">No coupons yet.</p>

        ) : (

          <div className="table-responsive">

            <table className="table">

              <thead>
                <tr>
                  <th>Code</th>
                  <th>Offer</th>
                  <th>Used</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {coupons.map(coupon => (

                  <tr key={coupon.code}>

                    <td><strong>{coupon.code}</strong></td>

                    <td>{describeCoupon(coupon)}</td>

                    <td>{getCouponUses(coupon.code)}</td>

                    <td>
                      <StatusBadge status={coupon.active ? 'Active' : 'Disabled'} />
                    </td>

                    <td>
                      <div className="product-actions">

                        <button
                          className="edit-product-btn"
                          onClick={() => handleToggle(coupon)}
                        >
                          {coupon.active ? 'Disable' : 'Enable'}
                        </button>

                        <button
                          className="delete-product-btn"
                          onClick={() => handleDelete(coupon)}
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

    </div>
  );
}

export default AdminCoupons;