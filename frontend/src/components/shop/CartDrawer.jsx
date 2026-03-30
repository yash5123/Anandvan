import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, MapPin, Truck, CheckCircle2, ArrowLeft, CreditCard, LocateFixed, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import toast from 'react-hot-toast';
import api from '../../api/axios';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const [view, setView] = useState('cart'); // 'cart', 'checkout', 'success'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [locating, setLocating] = useState(false);

  // Detect location using browser GPS + reverse geocoding
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${coords.latitude}&longitude=${coords.longitude}&localityLanguage=en`
          );
          const data = await res.json();
          const city = data.city || data.locality || '';
          const state = data.principalSubdivision || '';
          const pincode = data.postcode || '';
          setFormData(prev => ({
            ...prev,
            ...(city && { city }),
            ...(state && { state }),
            ...(pincode && { pincode }),
          }));
          const detected = [city, state, pincode].filter(Boolean).join(', ');
          if (detected) {
            toast.success(`Detected: ${detected}`);
          } else {
            toast.error('Could not detect location details. Please fill manually.');
          }
        } catch {
          toast.error('Failed to fetch location. Please try again.');
        } finally {
          setLocating(false);
        }
      },
      (err) => {
        setLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          toast.error('Location access denied. Please allow it in browser settings.');
        } else {
          toast.error('Could not get your location.');
        }
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  };
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });

  // Reset to cart view when drawer opens
  useEffect(() => {
    if (isOpen && view === 'success') {
      setView('cart');
    }
  }, [isOpen]);

  const handleClose = () => {
    onClose();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await api.post('/orders/cod', {
        items: cartItems,
        address: formData,
        total: cartTotal,
      });

      if (response.data.success) {
        setOrderId(`AV-${response.data.data.orderId}`);
        clearCart();
        setView('success');
        toast.success('Order placed successfully!');
      } else {
        toast.error('Failed to place order.');
      }
    } catch (error) {
      const data = error.response?.data;
      const msg = data?.errors?.length
        ? data.errors.join(', ')
        : data?.message || 'An error occurred while placing order.';
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-earth-900/40 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-earth-50 shadow-2xl z-[110] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-earth-200 flex items-center justify-between bg-white text-earth-800 shrink-0">
              {view === 'checkout' ? (
                <button 
                  onClick={() => setView('cart')}
                  className="flex items-center gap-2 text-earth-600 hover:text-earth-900 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" /> Back to Cart
                </button>
              ) : (
                <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
                  <ShoppingBag className="text-nature-600" /> Your Cart
                </h2>
              )}
              
              <button 
                onClick={handleClose}
                className="p-2 hover:bg-earth-100 rounded-full transition-colors"
                aria-label="Close cart"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content Area - Cart View */}
            {view === 'cart' && (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-earth-500 space-y-4">
                      <ShoppingBag className="w-16 h-16 opacity-20" />
                      <p className="text-lg">Your cart is empty.</p>
                      <Link
                        to="/shop"
                        onClick={handleClose}
                        className="btn-outline mt-4"
                      >
                        Continue Shopping
                      </Link>
                    </div>
                  ) : (
                    cartItems.map((item) => (
                      <div key={item.id} className="flex gap-4 p-4 glass-card bg-white/60">
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-20 h-20 object-cover rounded-lg shrink-0"
                        />
                        <div className="flex-1 flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <div className="pr-4">
                              <h4 className="font-bold text-earth-800 line-clamp-1">{item.title}</h4>
                              <p className="text-sm text-nature-600">₹{item.price}</p>
                            </div>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-earth-400 hover:text-red-500 transition-colors shrink-0"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                          
                          <div className="flex justify-between items-center mt-2">
                            <div className="flex items-center gap-3 bg-white px-3 py-1 rounded-full border border-earth-200">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                                className="text-earth-500 hover:text-nature-600 disabled:opacity-50"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="font-medium text-earth-800 w-4 text-center">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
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

                {/* Cart Footer */}
                {cartItems.length > 0 && (
                  <div className="p-6 bg-white border-t border-earth-200 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] shrink-0">
                    <div className="flex justify-between items-center mb-6 text-xl">
                      <span className="font-serif text-earth-600">Subtotal</span>
                      <span className="font-bold text-nature-800">₹{cartTotal}</span>
                    </div>
                    <button 
                      onClick={() => setView('checkout')}
                      className="w-full btn-primary py-4 text-lg"
                    >
                      Proceed to Checkout
                    </button>
                    <p className="text-center text-xs text-earth-500 mt-4">
                      Shipping and taxes calculated at checkout.
                    </p>
                  </div>
                )}
              </>
            )}

            {/* Content Area - Checkout View */}
            {view === 'checkout' && (
              <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  
                  {/* Order Summary Summary */}
                  <div className="bg-white p-4 rounded-xl border border-earth-200 flex justify-between items-center shadow-sm">
                    <span className="font-medium text-earth-700">Total to Pay (COD)</span>
                    <span className="font-bold text-xl text-nature-700">₹{cartTotal}</span>
                  </div>

                  {/* Delivery Address Form */}
                  <div className="space-y-4">
                    <h3 className="font-serif font-bold text-lg text-earth-900 border-b border-earth-200 pb-2">Delivery Details</h3>
                    
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-earth-700 mb-1">Full Name</label>
                        <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-3 bg-white border border-earth-300 rounded-lg focus:ring-2 focus:ring-nature-500 outline-none transition" placeholder="Jane Doe" />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-earth-700 mb-1">Phone Number</label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-earth-500 font-medium">+91</span>
                          <input required type="tel" pattern="[0-9]{10}" name="phone" value={formData.phone} onChange={handleChange} className="w-full pl-12 pr-3 py-3 bg-white border border-earth-300 rounded-lg focus:ring-2 focus:ring-nature-500 outline-none transition" placeholder="9876543210" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-earth-700 mb-1">Address</label>
                        <textarea required name="address" value={formData.address} onChange={handleChange} rows="3" className="w-full p-3 bg-white border border-earth-300 rounded-lg focus:ring-2 focus:ring-nature-500 outline-none transition resize-none" placeholder="123 Main Street..." />
                      </div>

                      {/* Detect Location Button */}
                      <button
                        type="button"
                        onClick={handleDetectLocation}
                        disabled={locating}
                        className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border-2 border-dashed border-nature-400 text-nature-700 hover:bg-nature-50 hover:border-nature-500 transition-all text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {locating ? (
                          <><Loader2 className="w-4 h-4 animate-spin" /> Detecting location…</>
                        ) : (
                          <><LocateFixed className="w-4 h-4" /> Detect my Location</>
                        )}
                      </button>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-earth-700 mb-1">City</label>
                          <input required type="text" name="city" value={formData.city} onChange={handleChange} className="w-full p-3 bg-white border border-earth-300 rounded-lg focus:ring-2 focus:ring-nature-500 outline-none transition" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-earth-700 mb-1">State</label>
                          <input required type="text" name="state" value={formData.state} onChange={handleChange} className="w-full p-3 bg-white border border-earth-300 rounded-lg focus:ring-2 focus:ring-nature-500 outline-none transition" placeholder="Maharashtra" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-earth-700 mb-1">Pincode</label>
                        <input required type="text" pattern="[0-9]{6}" name="pincode" value={formData.pincode} onChange={handleChange} className="w-full p-3 bg-white border border-earth-300 rounded-lg focus:ring-2 focus:ring-nature-500 outline-none transition" placeholder="400001" />
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-4 pt-2">
                     <h3 className="font-serif font-bold text-lg text-earth-900 border-b border-earth-200 pb-2">Payment Method</h3>
                     <div className="bg-nature-50 border-2 border-nature-500 p-4 rounded-xl flex items-start gap-3">
                       <CreditCard className="w-6 h-6 text-nature-600 shrink-0" />
                       <div>
                         <p className="font-bold text-nature-900">Cash on Delivery (COD)</p>
                         <p className="text-sm text-nature-700 mt-1">Pay with cash when your order arrives. Standard delivery takes 3-5 business days.</p>
                       </div>
                     </div>
                  </div>

                </div>

                {/* Checkout Footer */}
                <div className="p-6 bg-white border-t border-earth-200">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary py-4 text-lg flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="w-6 h-6 rounded-full border-2 border-white/30 border-t-white animate-spin"></div>
                    ) : (
                      <>Place Order • ₹{cartTotal}</>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Content Area - Success View */}
            {view === 'success' && (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4"
                >
                  <CheckCircle2 className="w-12 h-12" />
                </motion.div>
                
                <h2 className="font-serif text-3xl font-bold text-earth-900">Order Confirmed!</h2>
                
                <div className="space-y-2 text-earth-600">
                  <p>Thank you for supporting AnandVan Artisans.</p>
                  <p>Your order ID is <span className="font-bold text-nature-700">{orderId}</span></p>
                </div>

                <div className="bg-earth-50 rounded-xl p-6 w-full mt-4 text-left border border-earth-200 text-sm space-y-3 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-nature-100 rounded-full blur-3xl -mr-10 -mt-10 opacity-60"></div>
                  
                  <div className="flex items-start gap-3 relative z-10">
                    <Truck className="w-5 h-5 text-nature-600 shrink-0" />
                    <div>
                      <p className="font-bold text-earth-800">Delivery via Standard Shipping</p>
                      <p className="text-earth-600 mt-1">Expected delivery in 3-5 business days.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 relative z-10 border-t border-earth-200 pt-3">
                    <MapPin className="w-5 h-5 text-nature-600 shrink-0" />
                    <div>
                      <p className="font-bold text-earth-800">Will be delivered to:</p>
                      <p className="text-earth-600 mt-1">{formData.name}<br/>{formData.address}, {formData.city}, {formData.state} - {formData.pincode}</p>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleClose}
                  className="btn-outline w-full mt-8 py-3"
                >
                  Continue Shopping
                </button>
              </div>
            )}
            
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
