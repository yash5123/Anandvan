import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import LightRays from '../ui/LightRays';
import WeatherWidget from '../common/WeatherWidget';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <LightRays />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12 md:mt-0 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="inline-block mb-6 px-6 py-2 rounded-full border border-nature-300 bg-white/30 backdrop-blur-sm shadow-sm"
        >
          <span className="text-nature-700 font-medium tracking-wider text-sm uppercase">
            A Community of Resilience
          </span>
        </motion.div>

        <motion.h1 
          className="heading-hero mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        >
          Beauty Born from <br className="hidden md:block"/>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-nature-600 to-earth-500">
            Unbroken Spirits
          </span>
        </motion.h1>

        <motion.p 
          className="text-lg md:text-xl text-earth-700 mb-12 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        >
          Discover premium, handcrafted goods created by physically challenged
          artisans. Empower lives while embracing sustainable, organic living in the heart of nature.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16 w-full"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
        >
          <Link to="/shop" className="btn-primary w-full sm:w-auto text-lg px-8 py-4">
            Shop the Collection
          </Link>
          <Link to="/community" className="btn-outline w-full sm:w-auto text-lg px-8 py-4 bg-white/50 backdrop-blur-sm">
            Meet the Artisans
          </Link>
        </motion.div>
        
        {/* Weather Widget injected here from public-apis request */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="w-full max-w-sm"
        >
          <WeatherWidget />
        </motion.div>
      </div>

      {/* Atmospheric foreground elements */}
      <motion.div 
        className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-earth-50 to-transparent z-10 pointer-events-none"
      />
    </section>
  );
};

export default Hero;
