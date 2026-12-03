import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import PageTitle from './components/PageTitle';
import ToastHost from './components/ToastHost';
import ScrollToTop from './components/ScrollToTop';
import RequireRole from './components/RequireRole';
import Footer from './components/Footer';

import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import ProductDetails from './pages/ProductDetails';
import Store from './pages/Store';

import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';

import CustomerDashboard from './pages/CustomerDashboard';
import SellerRegister from './pages/SellerRegister';
import SellerDashboard from './pages/SellerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';

import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';

function App() {
  return (
    <AuthProvider>
      <WishlistProvider>
      <CartProvider>
        <ToastProvider>
        <BrowserRouter>

          <ScrollToTop />
          <PageTitle />
          <ToastHost />

          <Navbar />

          <Routes>

            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* Products */}
            <Route path="/shop" element={<Products />} />

            {/* Cart */}
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />

            {/* Checkout */}
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-success/:id" element={<OrderSuccess />} />

            {/* Customer Dashboard */}
            <Route
              path="/account"
              element={<RequireRole role="customer"><CustomerDashboard /></RequireRole>}
            />

            {/* Seller */}
            <Route path="/seller/register" element={<SellerRegister />} />
            <Route
              path="/seller/dashboard"
              element={<RequireRole role="seller"><SellerDashboard /></RequireRole>}
            />
            <Route
              path="/seller/add-product"
              element={<RequireRole role="seller"><AddProduct /></RequireRole>}
            />
            <Route
              path="/seller/edit-product/:id"
              element={<RequireRole role="seller"><EditProduct /></RequireRole>}
            />

            {/* Product Details */}
            <Route path="/product/:id" element={<ProductDetails />} />

            {/* A seller's store page */}
            <Route path="/store/:key" element={<Store />} />

            {/* Authentication */}
            <Route path="/login" element={<Login role="customer" />} />
            <Route path="/seller/login" element={<Login role="seller" />} />
            <Route path="/admin/login" element={<Login role="admin" />} />
            <Route
              path="/admin"
              element={<RequireRole role="admin"><AdminDashboard /></RequireRole>}
            />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Any other address */}
            <Route path="*" element={<NotFound />} />

          </Routes>

          <Footer />

        </BrowserRouter>
        </ToastProvider>
      </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}

export default App;