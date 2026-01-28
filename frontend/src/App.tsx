import React, { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate
} from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { CartProvider } from './context/CartContext';
import { AdminProvider } from './context/AdminContext';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';

// Public Pages
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage'; // ✅ ADDED IMPORT
import { AboutPage } from './pages/AboutPage';
import { PromotionsPage } from './pages/PromotionsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';

// Customer Pages
import { CustomerAccountPage } from './pages/CustomerAccountPage';
import { CustomerProfilePage } from './pages/CustomerProfilePage';
import { OrderSuccessPage } from './pages/OrderSuccessPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { PaymentPendingPage } from './pages/PaymentPendingPage';

// Admin Pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ProductManagement } from './pages/admin/ProductManagement';
import { OrderManagement } from './pages/admin/OrderManagement';
import { DeliverySettings } from './pages/admin/DeliverySettings';
import { HomepageEditor } from './pages/admin/HomepageEditor';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <AuthProvider>
      <AdminProvider>
        <CartProvider>
          <Router>
            <ScrollToTop />
            <Routes>
              {/* Customer Account & Profile */}
              <Route path="/my-account" element={<CustomerAccountPage />} />
              <Route path="/my-profile" element={<CustomerProfilePage />} />

              {/* Checkout, Payment Pending & Order Success */}
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/payment-pending" element={<PaymentPendingPage />} />
              <Route path="/order-success" element={<OrderSuccessPage />} />

              {/* Admin Login (Public) */}
              <Route path="/staff-login" element={<AdminLoginPage />} />

              {/* Admin Routes (Protected) */}
              <Route
                path="/admin"
                element={<Navigate to="/admin/dashboard" replace />}
              />

              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute requireAdmin>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/products"
                element={
                  <ProtectedRoute requireAdmin>
                    <ProductManagement />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/orders"
                element={
                  <ProtectedRoute requireAdmin>
                    <OrderManagement />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/delivery"
                element={
                  <ProtectedRoute requireAdmin>
                    <DeliverySettings />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/admin/homepage"
                element={
                  <ProtectedRoute requireAdmin>
                    <HomepageEditor />
                  </ProtectedRoute>
                }
              />

              {/* Public Routes (Wrapped in Layout for Header/Footer) */}
              <Route
                path="*"
                element={
                  <Layout>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/shop" element={<ShopPage />} />
                      
                      {/* ✅ ADDED: Product Details Route */}
                      <Route path="/product/:id" element={<ProductDetailsPage />} />
                      
                      <Route path="/about" element={<AboutPage />} />
                      <Route path="/promotions" element={<PromotionsPage />} />
                      <Route path="/contact" element={<ContactPage />} />
                      <Route path="/privacy" element={<PrivacyPage />} />
                      <Route path="/terms" element={<TermsPage />} />
                    </Routes>
                  </Layout>
                }
              />
            </Routes>
          </Router>
        </CartProvider>
      </AdminProvider>
    </AuthProvider>
  );
}