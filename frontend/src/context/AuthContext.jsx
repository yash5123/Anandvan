import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check session on mount
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        // Attempt to extract token from URL if redirected from OAuth callback
        const urlParams = new URLSearchParams(window.location.search);
        const tokenFromUrl = urlParams.get('token');
        
        if (tokenFromUrl) {
          // Store token in localStorage
          localStorage.setItem('token', tokenFromUrl);
          
          // Remove token from URL so it doesn't get copied by the user
          window.history.replaceState({}, document.title, window.location.pathname);
        }

        const { data } = await api.get('/auth/me'); // A self-query to verify auth
        if (data.success) {
          setUser(data.data);
        }
      } catch (error) {
        // Not authenticated
        setUser(null);
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };
    
    checkAuthStatus();
  }, []);

  const loginWithGoogle = () => {
    // Redirect to the backend oauth route which initiates the Google OAuth flow
    window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1'}/auth/google`;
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

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      loginWithGoogle,
      logout,
      updateProfile,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
