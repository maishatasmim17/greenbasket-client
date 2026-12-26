import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { MainLayout } from './components/layout/MainLayout';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { AiGroceryAssistant } from './components/ai/AiGroceryAssistant';

// Public Pages
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { PaymentResultPage } from './pages/PaymentResultPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ErrorPage } from './pages/ErrorPage';

// Shared Dashboard
import { ProfilePage } from './pages/dashboard/ProfilePage';

// Customer Dashboard
import { CustomerOverviewPage } from './pages/dashboard/customer/CustomerOverviewPage';
import { MyCartPage } from './pages/dashboard/customer/MyCartPage';
import { CheckoutPage } from './pages/dashboard/customer/CheckoutPage';
import { MyOrdersPage } from './pages/dashboard/customer/MyOrdersPage';
import { WishlistPage } from './pages/dashboard/customer/WishlistPage';

// Manager Dashboard
import { ManagerOverviewPage } from './pages/dashboard/manager/ManagerOverviewPage';
import { MyStorePage } from './pages/dashboard/manager/MyStorePage';
import { AddProductPage } from './pages/dashboard/manager/AddProductPage';
import { ManageOrdersPage } from './pages/dashboard/manager/ManageOrdersPage';

// Admin Dashboard
import { AdminOverviewPage } from './pages/dashboard/admin/AdminOverviewPage';
import { ManageManagersPage } from './pages/dashboard/admin/ManageManagersPage';
import { ManageTransactionsPage } from './pages/dashboard/admin/ManageTransactionsPage';
import { ManageStoresPage } from './pages/dashboard/admin/ManageStoresPage';
import { ManageCategoriesPage } from './pages/dashboard/admin/ManageCategoriesPage';
import { ManageCouponsPage } from './pages/dashboard/admin/ManageCouponsPage';

const DashboardIndex = () => {
  const { user } = useAuth();
  if (user?.role === 'admin') return <AdminOverviewPage />;
  if (user?.role === 'manager') return <ManagerOverviewPage />;
  return <CustomerOverviewPage />;
};

export function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <BrowserRouter>
              <Routes>
                {/* Public & Main Website Layout */}
                <Route element={<MainLayout />}>
                  <Route index element={<HomePage />} />
                  <Route path="shop" element={<ShopPage />} />
                  <Route
                    path="products/:id"
                    element={
                      <ProtectedRoute>
                        <ProductDetailsPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="login" element={<LoginPage />} />
                  <Route path="register" element={<RegisterPage />} />
                  <Route path="payment/success" element={<PaymentResultPage variant="success" />} />
                  <Route path="payment/fail" element={<PaymentResultPage variant="fail" />} />
                  <Route path="payment/cancel" element={<PaymentResultPage variant="cancel" />} />
                  <Route path="success" element={<PaymentResultPage variant="success" />} />
                  <Route path="fail" element={<PaymentResultPage variant="fail" />} />
                  <Route path="cancel" element={<PaymentResultPage variant="cancel" />} />
                  <Route path="error" element={<ErrorPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>

                {/* Role-Based Dashboard Layout */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<DashboardIndex />} />
                  <Route path="profile" element={<ProfilePage />} />

                  {/* Customer Routes */}
                  <Route path="cart" element={<MyCartPage />} />
                  <Route path="checkout" element={<CheckoutPage />} />
                  <Route path="orders" element={<MyOrdersPage />} />
                  <Route path="wishlist" element={<WishlistPage />} />

                  {/* Store Manager Routes */}
                  <Route
                    path="my-store"
                    element={
                      <ProtectedRoute roles={['manager', 'admin']}>
                        <MyStorePage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="add-product"
                    element={
                      <ProtectedRoute roles={['manager', 'admin']}>
                        <AddProductPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="manage-orders"
                    element={
                      <ProtectedRoute roles={['manager', 'admin']}>
                        <ManageOrdersPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Admin Routes */}
                  <Route
                    path="manage-managers"
                    element={
                      <ProtectedRoute roles={['admin']}>
                        <ManageManagersPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="manage-transactions"
                    element={
                      <ProtectedRoute roles={['admin']}>
                        <ManageTransactionsPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="manage-stores"
                    element={
                      <ProtectedRoute roles={['admin']}>
                        <ManageStoresPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="manage-categories"
                    element={
                      <ProtectedRoute roles={['admin']}>
                        <ManageCategoriesPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="manage-coupons"
                    element={
                      <ProtectedRoute roles={['admin']}>
                        <ManageCouponsPage />
                      </ProtectedRoute>
                    }
                  />
                </Route>
              </Routes>

              {/* Floating Google Gemini AI Grocery Assistant */}
              <AiGroceryAssistant />

              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 3500,
                  style: {
                    borderRadius: '14px',
                    background: '#0F4224',
                    color: '#ffffff',
                    fontSize: '13px',
                    fontWeight: 600,
                  },
                  error: {
                    style: {
                      background: '#BE123C',
                      color: '#ffffff',
                    },
                  },
                }}
              />
            </BrowserRouter>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
