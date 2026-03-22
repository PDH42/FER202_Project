import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { ProductProvider } from "./context/ProductContext";
import { OrderProvider } from "./context/OrderContext";
import { WishlistProvider } from "./context/WishlistContext";
import { ToastProvider } from "./context/ToastContext";
import { AddressProvider } from "./context/AddressContext";
import { NotificationProvider } from "./context/NotificationContext";
import { ReviewProvider } from "./context/ReviewContext";
import { SupportProvider } from "./context/SupportContext";
import { WarrantyProvider } from "./context/WarrantyContext";
import { QuotationProvider } from "./context/QuotationContext";
import { InventoryProvider } from "./context/InventoryContext";
import { UserProvider } from "./context/UserContext";
import { CouponProvider } from "./context/CouponContext";
import { ConsultationProvider } from "./context/ConsultationContext";
import { BannerProvider } from "./context/BannerContext";
import { ReturnProvider } from "./context/ReturnContext";
import { HomepageProvider } from "./context/HomepageContext";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import Home from "./pages/public/Home/Home";
import Products from "./pages/public/Products/Products";
import ProductDetail from "./pages/public/ProductDetail/ProductDetail";
import Cart from "./pages/customer/Cart/Cart";
import Checkout from "./pages/customer/Checkout/Checkout";
import Orders from "./pages/customer/Orders/Orders";
import OrderDetail from "./pages/customer/OrderDetail/OrderDetail";
import Login from "./pages/auth/Login/Login";
import Register from "./pages/auth/Register/Register";
import ForgotPassword from "./pages/auth/ForgotPassword/ForgotPassword";
import Profile from "./pages/customer/Profile/Profile";
import Wishlist from "./pages/customer/Wishlist/Wishlist";
import Addresses from "./pages/customer/Addresses/Addresses";
import Notifications from "./pages/customer/Notifications/Notifications";
import Contact from "./pages/public/Contact/Contact";
import About from "./pages/public/About/About";
import Support from "./pages/customer/Support/Support";
import Warranty from "./pages/customer/Warranty/Warranty";
import Quotations from "./pages/customer/Quotations/Quotations";
import ReturnRequest from "./pages/customer/ReturnRequest/ReturnRequest";
import ProductCompare from "./pages/public/ProductCompare/ProductCompare";
import Returns from "./pages/public/Returns/Returns";
import Guide from "./pages/public/Guide/Guide";
import Terms from "./pages/public/Terms/Terms";
import Privacy from "./pages/public/Privacy/Privacy";
import Policy from "./pages/public/Policy/Policy";
import StaffLayout from "./components/StaffLayout/StaffLayout";
import StaffDashboardPage from "./pages/staff/Dashboard/Dashboard";
import StaffOrders from "./pages/staff/Orders/Orders";
import StaffInventory from "./pages/staff/Inventory/Inventory";
import StaffSupport from "./pages/staff/Support/Support";
import StaffReviews from "./pages/staff/Reviews/Reviews";
import StaffConsultations from "./pages/staff/Consultations/Consultations";
import StaffQuotations from "./pages/staff/Quotations/Quotations";
import StaffReports from "./pages/staff/Reports/Reports";
import StaffWarranty from "./pages/staff/Warranty/Warranty";
import StaffProducts from "./pages/staff/Products/Products";
import AdminLayout from "./components/AdminLayout/AdminLayout";
import AdminDashboardPage from "./pages/admin/Dashboard/Dashboard";
import AdminUsers from "./pages/admin/Users/Users";
import AdminProducts from "./pages/admin/Products/Products";
import AdminCategories from "./pages/admin/Categories/Categories";
import AdminBrands from "./pages/admin/Brands/Brands";
import AdminCoupons from "./pages/admin/Coupons/Coupons";
import AdminBanners from "./pages/admin/Banners/Banners";
import AdminWarranty from "./pages/admin/Warranty/Warranty";
import AdminReturns from "./pages/admin/Returns/Returns";
import AdminReports from "./pages/admin/Reports/Reports";
import AdminSettings from "./pages/admin/Settings/Settings";
import AdminOrders from "./pages/admin/Orders/Orders";
import AdminSupport from "./pages/admin/Support/Support";
import AdminAuditLogs from "./pages/admin/AuditLogs/AuditLogs";
import AdminReviews from "./pages/admin/Reviews/Reviews";
import AdminHomepage from "./pages/admin/Homepage/Homepage";
import AdminShipping from "./pages/admin/Shipping/Shipping";
import AdminPayment from "./pages/admin/Payment/Payment";
import "./index.css";

function App() {
  return (
    <Router>
      <ToastProvider>
        <AuthProvider>
          <ProductProvider>
            <CartProvider>
              <OrderProvider>
                <WishlistProvider>
                  <AddressProvider>
                    <NotificationProvider>
                      <ReviewProvider>
                        <SupportProvider>
                          <WarrantyProvider>
                            <QuotationProvider>
                              <InventoryProvider>
                                <UserProvider>
                                  <CouponProvider>
                                    <ConsultationProvider>
                                      <BannerProvider>
                                        <ReturnProvider>
                                          <HomepageProvider>
                                            <div className="app">
                                              <Header />
                                              <main className="main-content">
                                                <Routes>
                                                  <Route path="/" element={<Home />} />
                                                  <Route path="/products" element={<Products />} />
                                                  <Route path="/product/:slug" element={<ProductDetail />} />
                                                  <Route path="/login" element={<Login />} />
                                                  <Route path="/register" element={<Register />} />
                                                  <Route path="/forgot-password" element={<ForgotPassword />} />
                                                  <Route path="/contact" element={<Contact />} />
                                                  <Route path="/about" element={<About />} />
                                                  <Route path="/returns" element={<Returns />} />
                                                  <Route path="/guide" element={<Guide />} />
                                                  <Route path="/terms" element={<Terms />} />
                                                  <Route path="/privacy" element={<Privacy />} />
                                                  <Route path="/policy" element={<Policy />} />
                                                  <Route path="/cart" element={<ProtectedRoute requireCustomer><Cart /></ProtectedRoute>} />
                                                  <Route path="/checkout" element={<ProtectedRoute requireCustomer><Checkout /></ProtectedRoute>} />
                                                  <Route path="/orders" element={<ProtectedRoute requireCustomer><Orders /></ProtectedRoute>} />
                                                  <Route path="/order/:id" element={<ProtectedRoute requireCustomer><OrderDetail /></ProtectedRoute>} />
                                                  <Route path="/profile" element={<ProtectedRoute requireCustomer><Profile /></ProtectedRoute>} />
                                                  <Route path="/wishlist" element={<ProtectedRoute requireCustomer><Wishlist /></ProtectedRoute>} />
                                                  <Route path="/addresses" element={<ProtectedRoute requireCustomer><Addresses /></ProtectedRoute>} />
                                                  <Route path="/notifications" element={<ProtectedRoute requireCustomer><Notifications /></ProtectedRoute>} />
                                                  <Route path="/support" element={<ProtectedRoute requireCustomer><Support /></ProtectedRoute>} />
                                                  <Route path="/warranty" element={<ProtectedRoute requireCustomer><Warranty /></ProtectedRoute>} />
                                                  <Route path="/compare" element={<ProductCompare />} />
                                                  <Route path="/quotations" element={<ProtectedRoute requireCustomer><Quotations /></ProtectedRoute>} />
                                                  <Route path="/return-request" element={<ProtectedRoute requireCustomer><ReturnRequest /></ProtectedRoute>} />
                                                  <Route path="/staff" element={<ProtectedRoute requireStaff><StaffLayout /></ProtectedRoute>}>
                                                    <Route index element={<StaffDashboardPage />} />
                                                    <Route path="dashboard" element={<StaffDashboardPage />} />
                                                    <Route path="orders" element={<StaffOrders />} />
                                                    <Route path="inventory" element={<StaffInventory />} />
                                                    <Route path="support" element={<StaffSupport />} />
                                                    <Route path="reviews" element={<StaffReviews />} />
                                                    <Route path="consultations" element={<StaffConsultations />} />
                                                    <Route path="quotations" element={<StaffQuotations />} />
                                                    <Route path="warranty" element={<StaffWarranty />} />
                                                    <Route path="reports" element={<StaffReports />} />
                                                    <Route path="products" element={<StaffProducts />} />
                                                  </Route>
                                                  <Route path="/admin" element={<ProtectedRoute requireAdmin><AdminLayout /></ProtectedRoute>}>
                                                    <Route index element={<AdminDashboardPage />} />
                                                    <Route path="dashboard" element={<AdminDashboardPage />} />
                                                    <Route path="users" element={<AdminUsers />} />
                                                    <Route path="products" element={<AdminProducts />} />
                                                    <Route path="categories" element={<AdminCategories />} />
                                                    <Route path="brands" element={<AdminBrands />} />
                                                    <Route path="coupons" element={<AdminCoupons />} />
                                                    <Route path="banners" element={<AdminBanners />} />
                                                    <Route path="warranty" element={<AdminWarranty />} />
                                                    <Route path="returns" element={<AdminReturns />} />
                                                    <Route path="reports" element={<AdminReports />} />
                                                    <Route path="settings" element={<AdminSettings />} />
                                                    <Route path="orders" element={<AdminOrders />} />
                                                    <Route path="support" element={<AdminSupport />} />
                                                    <Route path="audit-logs" element={<AdminAuditLogs />} />
                                                    <Route path="reviews" element={<AdminReviews />} />
                                                    <Route path="homepage" element={<AdminHomepage />} />
                                                    <Route path="shipping" element={<AdminShipping />} />
                                                    <Route path="payment" element={<AdminPayment />} />
                                                  </Route>
                                                </Routes>
                                              </main>
                                              <Footer />
                                            </div>
                                          </HomepageProvider>
                                        </ReturnProvider>
                                      </BannerProvider>
                                    </ConsultationProvider>
                                  </CouponProvider>
                                </UserProvider>
                              </InventoryProvider>
                            </QuotationProvider>
                          </WarrantyProvider>
                        </SupportProvider>
                      </ReviewProvider>
                    </NotificationProvider>
                  </AddressProvider>
                </WishlistProvider>
              </OrderProvider>
            </CartProvider>
          </ProductProvider>
        </AuthProvider>
      </ToastProvider>
    </Router>
  );
}

export default App;
