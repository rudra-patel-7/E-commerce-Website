import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import ProductLink from '../components/ProductLink';
import { calculateShipping } from '../data/orders';

function Cart() {

  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalPrice
  } = useCart();

  const navigate = useNavigate();
  const shipping = calculateShipping(totalPrice);
  const grandTotal = totalPrice + shipping;

  return (
    <div className="container py-5">

      <h2 className="fw-bold mb-4">Shopping Cart</h2>

      {cart.length === 0 ? (

        <div className="text-center py-5">
          <h4>Your Cart is Empty!</h4>
          <p className="text-muted">Add some products to your cart.</p>
          <Link to="/" className="btn btn-dark">
            Continue Shopping
          </Link>
        </div>

      ) : (

        <div className="row g-4">

          <div className="col-lg-8">

            {cart.map(item => (

              <div className="cart-item" key={item.id}>

                <ProductLink productId={item.id}>
                  <img src={item.image} alt={item.name} />
                </ProductLink>

                <div className="flex-grow-1">
                  <h6>
                    <ProductLink productId={item.id}>{item.name}</ProductLink>
                  </h6>
                  <strong>₹{item.price.toLocaleString('en-IN')}</strong>

                  <div className="quantity-box">
                    <button onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                    }>
                      <FiMinus />
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }>
                      <FiPlus />
                    </button>
                  </div>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  <FiTrash2 />
                </button>

              </div>

            ))}

          </div>

          <div className="col-lg-4">
            <div className="cart-summary">

              <h4>Order Summary</h4>

              <div className="d-flex justify-content-between my-3">
                <span>Subtotal</span>
                <span>₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `₹${shipping.toLocaleString('en-IN')}`}</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between fw-bold">
                <span>Total</span>
                <span>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>

              <button
                className="checkout-btn"
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
              </button>

            </div>
          </div>

        </div>
      )}

    </div>
  );
}

export default Cart;