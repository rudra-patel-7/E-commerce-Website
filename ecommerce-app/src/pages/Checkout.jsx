import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiLock, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';

import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import ProductLink from '../components/ProductLink';
import { describeCoupon, getVisibleCoupons, validateCoupon } from '../data/coupons';
import { calculateShipping, createOrder } from '../data/orders';
import { PLACEHOLDER_IMAGE, formatPrice, getProductById } from '../data/products';

function Checkout() {

  const { user } = useAuth();
  const { cart, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();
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

  // Coupon: the typed code, the code that was applied and any error about it.
  const [couponInput, setCouponInput] = useState('');
  const [appliedCode, setAppliedCode] = useState('');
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

  // The coupon is checked again on every render, so it follows the cart:
  // if the quantity changes and the coupon no longer fits, it stops applying.
  const couponCheck = appliedCode
    ? validateCoupon({ code: appliedCode, subtotal: totalPrice, userId: user.id })
    : null;

  const appliedCoupon = couponCheck && couponCheck.success
    ? {
        code: couponCheck.coupon.code,
        discount: couponCheck.discount,
        freeShipping: couponCheck.freeShipping
      }
    : null;

  const couponWarning = couponCheck && !couponCheck.success
    ? couponCheck.message
    : '';

  const discount = appliedCoupon ? appliedCoupon.discount : 0;

  const shipping = appliedCoupon && appliedCoupon.freeShipping
    ? 0
    : calculateShipping(totalPrice);

  const grandTotal = totalPrice - discount + shipping;

  // Only the coupons the admin chose to show are listed here.
  const offers = getVisibleCoupons();

  // How many pieces can be bought? Seller products have a stock limit.
  const getMaxQuantity = (item) => {
    const product = getProductById(item.id);

    return product && product.stock !== undefined ? product.stock : Infinity;
  };

  const handleApplyCoupon = (code) => {
    const result = validateCoupon({
      code,
      subtotal: totalPrice,
      userId: user.id
    });

    if (!result.success) {
      setAppliedCode('');
      setCouponError(result.message);
      return;
    }

    setAppliedCode(result.coupon.code);
    setCouponError('');
    setCouponInput('');
  };

  const handleRemoveCoupon = () => {
    setAppliedCode('');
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

              {cart.map(item => {

                const maxQuantity = getMaxQuantity(item);

                return (
                  <div className="checkout-item" key={item.id}>

                    <ProductLink productId={item.id} newTab>
                      <img
                        src={item.image}
                        alt={item.name}
                        onError={handleImageError}
                      />
                    </ProductLink>

                    <div className="checkout-item-info">

                      <h6>
                        <ProductLink productId={item.id} newTab>{item.name}</ProductLink>
                      </h6>

                      <small className="text-muted">
                        {formatPrice(item.price)} each
                      </small>

                      <div className="checkout-qty">

                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <FiMinus />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= maxQuantity}
                          aria-label="Increase quantity"
                        >
                          <FiPlus />
                        </button>

                      </div>

                      {item.quantity >= maxQuantity && (
                        <small className="stock-low d-block mt-1">
                          Only {maxQuantity} in stock
                        </small>
                      )}

                    </div>

                    <div className="checkout-item-side">

                      <strong>{formatPrice(item.price * item.quantity)}</strong>

                      <button
                        type="button"
                        className="checkout-remove"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        title="Remove from order"
                      >
                        <FiTrash2 />
                      </button>

                    </div>

                  </div>
                );
              })}

              <hr />

              {/* Coupon */}

              <div className="coupon-box">

                {appliedCoupon ? (

                  <div className="coupon-applied">
                    <span>
                      <strong>{appliedCoupon.code}</strong> applied
                    </span>

                    <button type="button" onClick={handleRemoveCoupon}>
                      Remove
                    </button>
                  </div>

                ) : (

                  <>
                    {couponWarning && (
                      <div className="coupon-warning">
                        <span>
                          <strong>{appliedCode}</strong> is not applied: {couponWarning}
                        </span>

                        <button type="button" onClick={handleRemoveCoupon}>
                          Remove
                        </button>
                      </div>
                    )}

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

                    {offers.length > 0 && (
                      <div className="coupon-offers">

                        <small className="text-muted">Available offers</small>

                        {offers.map(offer => (
                          <div className="coupon-offer" key={offer.code}>

                            <button
                              type="button"
                              onClick={() => handleApplyCoupon(offer.code)}
                            >
                              {offer.code}
                            </button>

                            <small>{describeCoupon(offer)}</small>

                          </div>
                        ))}

                      </div>
                    )}
                  </>

                )}

                {couponError && <p className="auth-error mt-2 mb-0">{couponError}</p>}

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