import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import AnimatedContent from '../components/ui/AnimatedContent';
import BorderGlow from '../components/ui/BorderGlow';

const Welcome = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-nature-400/20 dark:bg-nature-500/10 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-earth-400/20 dark:bg-earth-500/10 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <AnimatedContent direction="up" className="text-center">
          <div className="inline-block mb-6">
            <span className="px-4 py-1.5 rounded-full bg-nature-100 text-nature-800 dark:bg-nature-900/50 dark:text-nature-300 text-sm font-bold tracking-wider uppercase border border-nature-200 dark:border-nature-800">
              Registration Successful
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-earth-900 dark:text-nature-50 mb-6 drop-shadow-sm">
            Welcome to <span className="text-nature-600 dark:text-nature-400">AnandVan</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-earth-700 dark:text-earth-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Thank you for joining our community. Together, we can empower lives and nurture a sustainable future.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <BorderGlow>
              <Link 
                to="/shop"
                className="flex flex-col items-center justify-center p-8 bg-white/60 dark:bg-nature-900/60 backdrop-blur-md rounded-2xl h-full group hover:bg-white/80 dark:hover:bg-nature-800/80 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-nature-100 dark:bg-nature-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <ShoppingBag className="w-8 h-8 text-nature-600" />
                </div>
                <h3 className="text-xl font-bold text-earth-900 dark:text-white mb-2">Explore the Shop</h3>
                <p className="text-earth-600 dark:text-earth-400 text-center text-sm">Discover handmade organic products crafted by our artisans.</p>
              </Link>
            </BorderGlow>
            
            <BorderGlow>
              <Link 
                to="/dashboard"
                className="flex flex-col items-center justify-center p-8 bg-white/60 dark:bg-nature-900/60 backdrop-blur-md rounded-2xl h-full group hover:bg-white/80 dark:hover:bg-nature-800/80 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-earth-100 dark:bg-earth-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Heart className="w-8 h-8 text-earth-600" />
                </div>
                <h3 className="text-xl font-bold text-earth-900 dark:text-white mb-2">View Dashboard</h3>
                <p className="text-earth-600 dark:text-earth-400 text-center text-sm">Manage your profile, view orders, and track your contributions.</p>
              </Link>
            </BorderGlow>
          </div>
          
          <div className="mt-12">
            <Link to="/" className="inline-flex items-center gap-2 text-earth-600 hover:text-nature-600 dark:text-earth-400 dark:hover:text-nature-400 font-medium transition-colors">
              Go to Homepage <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </AnimatedContent>
      </div>
    </div>
  );
};

export default Welcome;
