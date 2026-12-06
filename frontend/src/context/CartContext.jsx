import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const CartContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { isAuthenticated, loginWithGoogle } = useAuth();
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('anandvan_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('anandvan_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Handle pending cart items after successful login
  useEffect(() => {
    if (isAuthenticated) {
      const pendingItem = localStorage.getItem('pending_cart_item');
      if (pendingItem) {
        try {
          const { product, quantity } = JSON.parse(pendingItem);
          // Clear it immediately to avoid loops
          localStorage.removeItem('pending_cart_item');
          // Add to cart after a short delay for smoother UX
          setTimeout(() => {
            addToCart(product, quantity);
          }, 500);
        } catch {
          localStorage.removeItem('pending_cart_item');
        }
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const addToCart = (product, quantity = 1) => {
    const normalizedItem = {
      id: product.id || product._id,
      title: product.title || product.name || 'Artisan Product',
      price: product.price,
      image: product.image || product.images?.[0] || '/images/shop/saree.jpg',
    };

    if (!isAuthenticated) {
      toast((t) => (
        <div className="flex flex-col gap-2">
          <span className="font-medium">Please login with Google to add items</span>
          <button 
            onClick={() => {
              toast.dismiss(t.id);
              localStorage.setItem('pending_cart_item', JSON.stringify({ product: normalizedItem, quantity }));
              loginWithGoogle();
            }}
            className="bg-nature-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium w-full mt-1 hover:bg-nature-700 transition-colors"
          >
            Login with Google
          </button>
        </div>
      ), { duration: 5000, icon: '🔒' });
      return;
    }
    
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === normalizedItem.id);
      
      if (existingItem) {
        toast.success(`Updated quantity for ${normalizedItem.title}`);
        return prevItems.map(item =>
          item.id === normalizedItem.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      
      toast.success(`Added ${normalizedItem.title} to your cart`);
      return [...prevItems, { ...normalizedItem, quantity }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    toast.success('Item removed from cart');
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce((total, item) => {
    // Ensure we handle strings with ₹ or commas if they somehow get into state
    const price = typeof item.price === 'string' 
      ? parseFloat(item.price.replace(/[^\d.-]/g, ''))
      : item.price;
    return total + (price * item.quantity);
  }, 0);

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};
