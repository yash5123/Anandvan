import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './components/shop/ProductDetail';
import CartDrawer from './components/shop/CartDrawer';
import Donate from './pages/Donate';
import Community from './pages/Community';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Welcome from './pages/Welcome';
import ProtectedRoute from './components/common/ProtectedRoute';
import LoadingScreen from './components/common/LoadingScreen';
import ScrollProgress from './components/common/ScrollProgress';
import ClickSpark from './components/ui/ClickSpark';
import FloatingDonateWidget from './components/common/FloatingDonateWidget';
import ScrollToTop from './components/common/ScrollToTop';
import { Toaster } from 'react-hot-toast';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <LoadingScreen />

      <ScrollProgress />
      <ClickSpark />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />

      <div className="flex flex-col min-h-screen bg-earth-50 text-earth-900 selection:bg-nature-500 selection:text-white transition-colors duration-300">
        <Navbar onCartClick={() => setIsCartOpen(true)} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/community" element={<Community />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute requireAdmin>
                  <Admin />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
        <FloatingDonateWidget />
        <Footer />
        <Toaster position="bottom-right" toastOptions={{ className: 'glass-card' }} />
      </div>
    </BrowserRouter>
  );
}

export default App;
