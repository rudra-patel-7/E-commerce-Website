import { useState } from 'react';

import StatusBadge from './StatusBadge';
import {
  COUPON_TYPES,
  addCoupon,
  deleteCoupon,
  describeCoupon,
  getCouponUses,
  getCoupons,
  setCouponActive,
  setCouponVisible
} from '../data/coupons';

const EMPTY_FORM = {
  code: '',
  type: 'percent',
  value: '',
  minOrder: '',
  maxDiscount: '',
  visible: false
};

function AdminCoupons({ onChange }) {

  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const coupons = getCoupons();

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;

    setForm({ ...form, [e.target.name]: value });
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

    setMessage(
      `Coupon ${form.code.trim().toUpperCase()} created` +
      (form.visible ? ' and shown on the checkout page.' : '. It is hidden, customers can use it only by typing the code.')
    );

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

  const handleVisibility = (coupon) => {
    setError('');
    setMessage('');

    const result = setCouponVisible(coupon.code, !coupon.visible);

    setMessage(
      result.success
        ? `${coupon.code} is now ${coupon.visible ? 'hidden from' : 'shown on'} the checkout page.`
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

          <label className="coupon-visible-check">
            <input
              type="checkbox"
              name="visible"
              checked={form.visible}
              onChange={handleChange}
            />
            <span>
              <strong>Show on checkout page</strong>
              <small>If unticked, the coupon works only when the customer types the code.</small>
            </span>
          </label>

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
                  <th>On checkout page</th>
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
                      <StatusBadge status={coupon.visible ? 'Shown' : 'Hidden'} />
                    </td>

                    <td>
                      <div className="product-actions">

                        <button
                          className="edit-product-btn"
                          onClick={() => handleVisibility(coupon)}
                        >
                          {coupon.visible ? 'Hide' : 'Show'}
                        </button>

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