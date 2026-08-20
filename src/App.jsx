import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { ScrollToTopButton } from './components/ui/ScrollToTopButton';

// Basic Loading Spinner for Suspense Fallback
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen bg-white">
    <div className="w-10 h-10 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
  </div>
);

// Lazy load pages
const LoginPage = React.lazy(() => import('./pages/LoginPage'));
const ProductListPage = React.lazy(() => import('./pages/ProductListPage'));
const ProductDetailPage = React.lazy(() => import('./pages/ProductDetailPage'));
const CartPage = React.lazy(() => import('./pages/CartPage'));
const CheckoutPage = React.lazy(() => import('./pages/CheckoutPage'));
const AboutUsPage = React.lazy(() => import('./pages/AboutUsPage'));

function App() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          
          <Route path="/login" element={<LoginPage />} />
          
          <Route 
            path="/products" 
            element={
              <ProtectedRoute>
                <ProductListPage />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/products/:id" 
            element={
              <ProtectedRoute>
                <ProductDetailPage />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/cart" 
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/checkout" 
            element={
              <ProtectedRoute>
                <CheckoutPage />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/about" 
            element={
              <ProtectedRoute>
                <AboutUsPage />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Suspense>
      <ScrollToTopButton />
    </Router>
  );
}

export default App;
