import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';

import Login from './pages/Login';
import Register from './pages/Register';

import CustomerDashboard from './pages/CustomerDashboard';
import SellerRegister from './pages/SellerRegister';
import SellerDashboard from './pages/SellerDashboard';
import AddProduct from './pages/AddProduct';

import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>

          <Navbar />

          <Routes>

            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* Products */}
            <Route path="/shop" element={<Products />} />

            {/* Cart */}
            <Route path="/cart" element={<Cart />} />

            {/* Customer Dashboard */}
            <Route path="/account" element={<CustomerDashboard />} />

            {/* Seller */}
            <Route path="/seller/register" element={<SellerRegister />} />
            <Route path="/seller/dashboard" element={<SellerDashboard />} />
            <Route path="/seller/add-product" element={<AddProduct />} />

            {/* Product Details */}
            <Route path="/product/:id" element={<ProductDetails />} />

            {/* Authentication */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

          </Routes>

          <Footer />

        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;