import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, User, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const Navbar = ({ onCartClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();
  const { isAdmin } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Shop', path: '/shop' },
    { name: 'Community', path: '/community' },
    { name: 'Donate', path: '/donate' },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'glass-nav py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 z-50">
            <img src="/logo.png" alt="AnandVan Logo" className="w-10 h-10 object-contain rounded-full shadow-sm" />
            <span className="font-serif text-2xl font-bold tracking-tight text-nature-800">
              Anand<span className="text-earth-600">Van</span>
            </span>
          </Link>

          <nav className="hidden md:flex space-x-8 items-center bg-white/40 backdrop-blur-md px-8 py-2.5 rounded-full border border-white/50 shadow-sm transition-colors duration-300">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-nature-600 relative ${
                  location.pathname === link.path ? 'text-nature-700' : 'text-earth-700'
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-nature-500 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {isAdmin && (
              <Link to="/admin" className="text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-nature-100 text-nature-800 hover:bg-nature-200 transition-colors">
                Admin
              </Link>
            )}
            <button onClick={onCartClick} className="relative p-2 text-earth-700 hover:text-nature-600 transition-colors">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-nature-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
            <Link to="/dashboard" className="p-2 text-earth-700 hover:text-nature-600 transition-colors">
              <User className="w-5 h-5" />
            </Link>
            <Link to="/donate" className="btn-primary flex items-center gap-2 !py-2 !px-5 !text-sm">
              <Heart className="w-4 h-4" /> Support Us
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <button 
              className="p-2 text-earth-700 z-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-earth-100 shadow-xl md:hidden"
          >
            <div className="flex flex-col space-y-4 pt-2 pb-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2 rounded-lg transition-colors duration-300 ${
                    location.pathname === link.path 
                      ? 'bg-nature-50 text-nature-700 font-medium' 
                      : 'text-earth-700 hover:bg-earth-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-earth-200/50 flex items-center justify-between px-4">
                <div className="flex space-x-4 items-center">
                  <button onClick={() => { onCartClick?.(); setMobileMenuOpen(false); }} className="relative p-2 bg-earth-100 rounded-full text-earth-700">
                    <ShoppingBag className="w-5 h-5" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-nature-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                        {cartCount}
                      </span>
                    )}
                  </button>
                  <Link 
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 bg-earth-100 rounded-full text-earth-700 transition-colors hover:text-nature-600"
                  >
                    <User className="w-5 h-5" />
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-1 rounded-full bg-nature-100 text-nature-800 text-xs font-bold"
                    >
                      Admin
                    </Link>
                  )}
                </div>
                <Link 
                  to="/donate" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-primary !py-2 text-sm flex items-center gap-2"
                >
                  <Heart className="w-4 h-4" /> Donate
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
