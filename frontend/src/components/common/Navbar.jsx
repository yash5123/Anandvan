import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, User, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from '../ui/ThemeToggle';
import { useCart } from '../../context/CartContext';

const Navbar = ({ onCartClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();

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
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 z-50">
            <img src="/logo.png" alt="AnandVan Logo" className="w-10 h-10 object-contain rounded-full shadow-sm" />
            <span className="font-serif text-2xl font-bold tracking-tight text-nature-800">
              Anand<span className="text-earth-600">Van</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center bg-white/40 dark:bg-nature-900/60 backdrop-blur-md px-8 py-2.5 rounded-full border border-white/50 dark:border-nature-800/60 shadow-sm transition-colors duration-300">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-nature-600 dark:hover:text-nature-400 relative ${
                  location.pathname === link.path ? 'text-nature-700 dark:text-nature-100' : 'text-earth-700 dark:text-nature-300'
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

          {/* Icons Context */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <button onClick={onCartClick} className="relative p-2 text-earth-700 dark:text-nature-300 hover:text-nature-600 dark:hover:text-nature-400 transition-colors">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-nature-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold border-2 border-white dark:border-nature-900">
                  {cartCount}
                </span>
              )}
            </button>
            <Link to="/dashboard" className="p-2 text-earth-700 dark:text-nature-300 hover:text-nature-600 dark:hover:text-nature-400 transition-colors">
              <User className="w-5 h-5" />
            </Link>
            <Link to="/donate" className="btn-primary flex items-center gap-2 !py-2 !px-5 !text-sm">
              <Heart className="w-4 h-4" /> Support Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle />
            <button 
              className="p-2 text-earth-700 dark:text-nature-300 z-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white dark:bg-nature-900 border-b border-earth-100 dark:border-nature-800 shadow-xl md:hidden"
          >
            <div className="flex flex-col space-y-4 pt-2 pb-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2 rounded-lg transition-colors duration-300 ${
                    location.pathname === link.path 
                      ? 'bg-nature-50 dark:bg-nature-800 text-nature-700 dark:text-nature-100 font-medium' 
                      : 'text-earth-700 dark:text-nature-300 hover:bg-earth-50 dark:hover:bg-nature-800/50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-earth-200/50 flex items-center justify-between px-4">
                <div className="flex space-x-4">
                  <button onClick={() => { onCartClick?.(); setMobileMenuOpen(false); }} className="relative p-2 bg-earth-100 dark:bg-nature-800 rounded-full text-earth-700 dark:text-nature-300">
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
                    className="p-2 bg-earth-100 dark:bg-nature-800 rounded-full text-earth-700 dark:text-nature-300 transition-colors hover:text-nature-600 dark:hover:text-nature-400"
                  >
                    <User className="w-5 h-5" />
                  </Link>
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
