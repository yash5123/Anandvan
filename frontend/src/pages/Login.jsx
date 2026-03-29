import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sprout, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import AnimatedContent from '../components/ui/AnimatedContent';

const Login = () => {
  const { loginWithGoogle, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  if (loading) {
    return <div className="min-h-screen bg-earth-50 dark:bg-nature-900 transition-colors duration-300 flex items-center justify-center pt-24" />;
  }

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  return (
    <div className="pt-32 pb-20 min-h-[calc(100vh-80px)] bg-earth-50 dark:bg-nature-900 transition-colors duration-300 flex items-center justify-center px-4">
      <AnimatedContent direction="up" className="w-full max-w-md">
        <div className="bg-white/80 dark:bg-nature-900/60 backdrop-blur-xl p-8 sm:p-12 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white/50 dark:border-nature-700/50 text-center transition-colors duration-300">
          
          <div className="w-16 h-16 bg-nature-100 dark:bg-nature-800/80 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors duration-300">
            <Sprout className="w-8 h-8 text-nature-600 dark:text-nature-400" />
          </div>
          
          <h1 className="font-serif text-3xl font-bold text-earth-900 dark:text-nature-50 mb-2 transition-colors duration-300">Welcome Back</h1>
          <p className="text-earth-600 dark:text-nature-300 mb-10 transition-colors duration-300">Sign in to manage your orders, track donations, and support the community.</p>

          <button 
            onClick={loginWithGoogle}
            className="w-full bg-white dark:bg-nature-800 border border-earth-200 dark:border-nature-700 text-earth-800 dark:text-nature-50 py-3.5 px-6 rounded-xl font-bold hover:bg-earth-50 dark:hover:bg-nature-700 hover:border-earth-300 dark:hover:border-nature-600 hover:shadow-sm transition-all flex items-center justify-center gap-3 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-nature-50 dark:bg-nature-700/50 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            
            <svg className="w-5 h-5 relative z-10" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="relative z-10 font-bold font-sans">Continue with Google</span>
          </button>
          
          <div className="mt-8 text-sm text-earth-500 dark:text-nature-400 flex items-center justify-center gap-1 transition-colors duration-300">
            <LogIn className="w-4 h-4" /> Secure Authentication by Google
          </div>
        </div>
      </AnimatedContent>
    </div>
  );
};

export default Login;
