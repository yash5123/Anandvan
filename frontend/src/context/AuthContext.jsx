import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const authCode = urlParams.get('code');

        if (authCode) {
          // Strip authorization code from URL immediately
          window.history.replaceState({}, document.title, window.location.pathname);
          const { data: exchangeData } = await api.post('/auth/exchange', { code: authCode });
          if (exchangeData.success && exchangeData.data) {
            localStorage.setItem('token', exchangeData.data.token);
            setUser(exchangeData.data.user);
            return;
          }
        }

        const { data } = await api.get('/auth/me');
        if (data.success) {
          setUser(data.data);
        }
      } catch {
        setUser(null);
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };
    
    checkAuthStatus();
  }, []);

  const loginWithGoogle = () => {
    window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/auth/google`;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout failed', error);
    } finally {
      localStorage.removeItem('token');
      setUser(null);
    }
  };

  const updateProfile = async (updates) => {
    try {
      const { data } = await api.put('/users/me/profile', updates);
      if (data.success) {
        setUser(prev => ({ ...prev, ...data.data }));
        return { success: true };
      }
      return { success: false, error: 'Update failed' };
    } catch (error) {
      return { success: false, error: error.response?.data?.message || 'Failed to update profile' };
    }
  };

  const toggleWishlist = async (productId) => {
    try {
      const { data } = await api.put(`/users/me/wishlist/${productId}`);
      if (data.success) {
        setUser(prev => {
          if (!prev) return prev;
          const current = prev.wishlist || [];
          const nextWishlist = data.inWishlist
            ? [...new Set([...current, productId])]
            : current.filter(id => id !== productId);
          return { ...prev, wishlist: nextWishlist };
        });
        return { success: true, inWishlist: data.inWishlist, message: data.message };
      }
      return { success: false, error: 'Wishlist update failed' };
    } catch (error) {
      return { success: false, error: error.response?.data?.message || 'Failed to update wishlist' };
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      loginWithGoogle,
      logout,
      updateProfile,
      toggleWishlist,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin',
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
