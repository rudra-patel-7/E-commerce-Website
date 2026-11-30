import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiLock, FiMinus, FiPlus } from 'react-icons/fi';

import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { calculateShipping, createOrder } from '../data/orders';
import { CHECKOUT_VISIBLE_COUPONS, computeCouponDiscount, describeCoupon, getCoupons, validateCoupon } from '../data/coupons';
import { PLACEHOLDER_IMAGE, formatPrice } from '../data/products';

function Checkout() {

  const { user } = useAuth();
  const { cart, totalPrice, clearCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user ? user.name : '',
    phone: '',
    line1: '',
    city: '',
    state: '',
    pincode: ''
  });

  const [error, setError] = useState('');

  // Coupon: the typed code, the applied coupon code and any message about it.
  const [couponInput, setCouponInput] = useState('');
  const [appliedCode, setAppliedCode] = useState(null);
  const [couponError, setCouponError] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = PLACEHOLDER_IMAGE;
  };

  if (!user) {
    return (
      <div className="container text-center py-5">
        <h3>Please Login to Checkout</h3>
        <p className="text-muted">Your cart will be saved while you login.</p>
        <Link to="/login" className="btn btn-primary mt-3">
          Login
        </Link>
      </div>
    );
  }

  if (user.role !== 'customer') {
    return (
      <div className="container text-center py-5">
        <h3>Customer Account Required</h3>
        <p className="text-muted">
          Only customer accounts can place orders. Please login with a customer account.
        </p>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container text-center py-5">
        <h3>Your Cart is Empty</h3>
        <p className="text-muted">Add some products before checking out.</p>
        <Link to="/shop" className="btn btn-dark mt-3">
          Browse Products
        </Link>
      </div>
    );
  }

  // Resolve the applied code against the live subtotal so the summary always
  // matches what createOrder will actually charge. The cart can change after a
  // coupon is applied (quantity +/-), so a coupon that stops qualifying is
  // paused with a notice instead of silently mis-charging.
  const couponRecord = appliedCode
    ? getCoupons().find(item => item.code === appliedCode) || null
    : null;

  const appliedCoupon = couponRecord && couponRecord.active && totalPrice >= couponRecord.minOrder
    ? {
        code: couponRecord.code,
        discount: computeCouponDiscount(couponRecord, totalPrice),
        freeShipping: couponRecord.type === 'freeship'
      }
    : null;

  const couponNotice = !appliedCode || appliedCoupon
    ? ''
    : !couponRecord || !couponRecord.active
      ? 'That coupon is no longer available. Please remove it.'
      : `Coupon ${couponRecord.code} needs an order of at least ₹${couponRecord.minOrder.toLocaleString('en-IN')}. Add ₹${(couponRecord.minOrder - totalPrice).toLocaleString('en-IN')} more to get this discount.`;

  const discount = appliedCoupon ? appliedCoupon.discount : 0;

  const shipping = appliedCoupon && appliedCoupon.freeShipping
    ? 0
    : calculateShipping(totalPrice);

  const grandTotal = totalPrice - discount + shipping;

  // Only the promoted codes are listed; other active coupons still work when typed.
  const availableCoupons = getCoupons().filter(
    coupon => coupon.active && CHECKOUT_VISIBLE_COUPONS.includes(coupon.code)
  );

  const handleApplyCoupon = (code) => {
    const result = validateCoupon({
      code,
      subtotal: totalPrice,
      userId: user.id
    });

    if (!result.success) {
      setAppliedCode(null);
      setCouponError(result.message);
      return;
    }

    setAppliedCode(result.coupon.code);
    setCouponError('');
    setCouponInput('');
  };

  const handleRemoveCoupon = () => {
    setAppliedCode(null);
    setCouponError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const address = {
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      line1: form.line1.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode.trim()
    };

    if (!/^[6-9]\d{9}$/.test(address.phone)) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }

    if (!/^\d{6}$/.test(address.pincode)) {
      setError('Enter a valid 6-digit pincode.');
      return;
    }

    const result = createOrder({
      user,
      cartItems: cart,
      address,
      paymentMethod: 'Cash on Delivery',
      couponCode: appliedCoupon ? appliedCoupon.code : ''
    });

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate(`/order-success/${result.order.id}`, { replace: true });
    clearCart();
  };

  return (
    <div className="container py-5">

      <h2 className="fw-bold mb-4">Checkout</h2>

      <form onSubmit={handleSubmit}>

        <div className="row g-4">

          <div className="col-lg-7">

            <div className="checkout-card">

              <h4>Delivery Address</h4>

              <label>Full Name *</label>
              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />

              <label>Mobile Number *</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                maxLength={10}
                required
              />

              <label>Address *</label>
              <input
                name="line1"
                value={form.line1}
                onChange={handleChange}
                placeholder="House no., street, area"
                required
              />

              <div className="row">

                <div className="col-md-6">
                  <label>City *</label>
                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label>State *</label>
                  <input
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="State"
                    required
                  />
                </div>

              </div>

              <label>Pincode *</label>
              <input
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                placeholder="6-digit pincode"
                maxLength={6}
                required
              />

            </div>

            <div className="checkout-card mt-4">

              <h4>Payment Method</h4>

              <label className="payment-option selected">
                <input type="radio" checked readOnly />
                <span>
                  <strong>Cash on Delivery</strong>
                  <small>Pay when your order arrives.</small>
                </span>
              </label>

              <label className="payment-option disabled">
                <input type="radio" disabled />
                <span>
                  <strong>Online Payment</strong>
                  <small>Coming soon.</small>
                </span>
              </label>

            </div>

          </div>

          <div className="col-lg-5">

            <div className="cart-summary">

              <h4>Order Summary</h4>

              {cart.map(item => (

                <div className="checkout-item" key={item.id}>

                  <img
                    src={item.image}
                    alt={item.name}
                    onError={handleImageError}
                  />

                  <div className="flex-grow-1">
                    <h6>{item.name}</h6>

                    <div className="checkout-qty">
                      <button
                        type="button"
                        disabled={item.quantity <= 1}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        <FiMinus />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        disabled={typeof item.stock === 'number' && item.quantity >= item.stock}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        <FiPlus />
                      </button>
                    </div>
                  </div>

                  <strong>{formatPrice(item.price * item.quantity)}</strong>

                </div>

              ))}

              <hr />

              {/* Coupon */}

              <div className="coupon-box">

                {appliedCode ? (

                  <div className="coupon-applied">
                    <span>
                      <strong>{appliedCode}</strong> applied
                    </span>

                    <button type="button" onClick={handleRemoveCoupon}>
                      Remove
                    </button>
                  </div>

                ) : (

                  <>
                    <div className="coupon-input-row">
                      <input
                        value={couponInput}
                        onChange={e => setCouponInput(e.target.value.toUpperCase())}
                        placeholder="Coupon code"
                        maxLength={15}
                      />

                      <button
                        type="button"
                        onClick={() => handleApplyCoupon(couponInput)}
                      >
                        Apply
                      </button>
                    </div>

                    {availableCoupons.length > 0 && (
                      <div className="coupon-chips">
                        {availableCoupons.map(coupon => (
                          <button
                            type="button"
                            key={coupon.code}
                            title={describeCoupon(coupon)}
                            onClick={() => handleApplyCoupon(coupon.code)}
                          >
                            {coupon.code}
                          </button>
                        ))}
                      </div>
                    )}
                  </>

                )}

                {(couponError || couponNotice) && (
                  <p className="auth-error mt-2 mb-0">{couponError || couponNotice}</p>
                )}

              </div>

              <hr />

              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>

              {discount > 0 && (
                <div className="d-flex justify-content-between mb-2 discount-row">
                  <span>Discount ({appliedCoupon.code})</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}

              <div className="d-flex justify-content-between mb-3">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between fw-bold">
                <span>Total</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>

              {error && <p className="auth-error mt-3">{error}</p>}

              <button type="submit" className="checkout-btn">
                <FiLock /> Place Order
              </button>

            </div>

          </div>

        </div>

      </form>

    </div>
  );
}

export default Checkout;