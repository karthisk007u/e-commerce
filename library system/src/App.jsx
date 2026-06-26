import { Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
import Header from './components/Header.jsx';
import Login from './routes/Login.jsx';
import Signup from './routes/Signup.jsx';
import ForgotPassword from './routes/ForgotPassword.jsx';
import Home from './routes/Home.jsx';
import Products from './routes/Products.jsx';
import ProductDetail from './routes/ProductDetail.jsx';
import Cart from './routes/Cart.jsx';
import Checkout from './routes/Checkout.jsx';
import OrderConfirmation from './routes/OrderConfirmation.jsx';
import Orders from './routes/Orders.jsx';
import OrderTrackingDetail from './routes/OrderTrackingDetail.jsx';
import Profile from './routes/Profile.jsx';

function App() {
  return (
    <CartProvider>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/home" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/order-confirmation/:orderId"
          element={
            <ProtectedRoute>
              <OrderConfirmation />
            </ProtectedRoute>
          }
        />
        <Route
          path="/order-tracking/:orderId"
          element={
            <ProtectedRoute>
              <OrderTrackingDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/products" replace />} />
      </Routes>
    </CartProvider>
  );
}

export default App;
