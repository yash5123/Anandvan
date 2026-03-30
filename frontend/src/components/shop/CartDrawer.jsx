import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const CartDrawer = ({ isOpen, onClose, cartItems = [], onUpdateQuantity, onRemove }) => {
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-earth-900/40 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-earth-50 shadow-2xl z-[60] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-earth-200 flex items-center justify-between bg-white text-earth-800">
              <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
                <ShoppingBag className="text-nature-600" /> Your Cart
              </h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-earth-100 rounded-full transition-colors"
                aria-label="Close cart"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-earth-500 space-y-4">
                  <ShoppingBag className="w-16 h-16 opacity-20" />
                  <p className="text-lg">Your cart is empty.</p>
                  <Link
                    to="/shop"
                    onClick={onClose}
                    className="btn-outline mt-4"
                  >
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item._id} className="flex gap-4 p-4 glass-card bg-white/60">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-earth-800 line-clamp-1">{item.title}</h4>
                          <p className="text-sm text-nature-600">₹{item.price}</p>
                        </div>
                        <button 
                          onClick={() => onRemove(item._id)}
                          className="text-earth-400 hover:text-red-500 transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center gap-3 bg-white px-3 py-1 rounded-full border border-earth-200">
                          <button 
                            onClick={() => onUpdateQuantity(item._id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="text-earth-500 hover:text-nature-600 disabled:opacity-50"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-medium text-earth-800 w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item._id, item.quantity + 1)}
                            className="text-earth-500 hover:text-nature-600"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="font-bold text-earth-900">₹{item.price * item.quantity}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Checkout */}
            {cartItems.length > 0 && (
              <div className="p-6 bg-white border-t border-earth-200 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
                <div className="flex justify-between items-center mb-6 text-xl">
                  <span className="font-serif text-earth-600">Subtotal</span>
                  <span className="font-bold text-nature-800">₹{cartTotal}</span>
                </div>
                <button className="w-full btn-primary py-4 text-lg">
                  Proceed to Checkout
                </button>
                <p className="text-center text-xs text-earth-500 mt-4">
                  Shipping and taxes calculated at checkout.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
