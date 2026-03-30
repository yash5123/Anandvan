import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import LightRays from '../ui/LightRays';
import WeatherWidget from '../common/WeatherWidget';

const Hero = () => {
  return (
    <section className="relative min-h-[100vh] lg:min-h-[95vh] flex items-center overflow-hidden pt-28 lg:pt-16 pb-12 transition-colors duration-300">
      <LightRays />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content (Spans 5 columns on large screens) */}
          <div className="col-span-1 lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left z-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-block mb-6 px-6 py-2 rounded-full border border-nature-300 dark:border-nature-700/50 bg-white/40 dark:bg-nature-900/50 backdrop-blur-md shadow-sm"
            >
              <span className="text-nature-700 dark:text-nature-200 font-bold tracking-widest text-sm uppercase">
                A Community of Resilience
              </span>
            </motion.div>

            <motion.h1 
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-earth-900 dark:text-nature-50 leading-tight mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            >
              Beauty Born from <br className="hidden lg:block"/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-nature-600 to-earth-500 dark:from-nature-300 dark:to-earth-300">
                Unbroken Spirits
              </span>
            </motion.h1>

            <motion.p 
              className="text-lg md:text-xl text-earth-700 dark:text-earth-300 mb-10 max-w-lg leading-relaxed font-medium"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              Discover premium, <span className="text-nature-600 dark:text-nature-400 font-bold">handcrafted goods</span> created by physically challenged
              artisans. Empower lives while embracing sustainable, organic living in the heart of nature.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row items-center lg:justify-start gap-4 sm:gap-6 mb-12 w-full"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              <Link to="/shop" className="btn-primary w-full sm:w-auto text-lg px-8 py-4 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                Shop the Collection
              </Link>
              <Link to="/community" className="btn-outline w-full sm:w-auto text-lg px-8 py-4 bg-white/60 dark:bg-nature-900/60 backdrop-blur-md border border-earth-300 hover:bg-white dark:border-nature-700 transition-all">
                Meet the Artisans
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="w-full max-w-sm"
            >
              <WeatherWidget />
            </motion.div>
          </div>

          {/* Right Column: Imagery Collage (Spans 7 columns on large screens) */}
          <div className="col-span-1 lg:col-span-7 relative hidden lg:block h-[700px] w-full pl-10 z-10 pointer-events-none">
            
            {/* Main large image */}
            <motion.div 
              className="absolute top-4 right-0 w-[85%] h-[85%] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-8 border-white dark:border-nature-900 z-10"
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            >
              {/* Note: The user just uploaded gallery6.jpg (music room). We will use image 6 and image 2 for the split. */}
              <img 
                src="/images/gallery/6.jpg" 
                alt="Anandvan Artisans" 
                className="w-full h-full object-cover object-center scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            </motion.div>

            {/* Sub overlapping image (bottom left) */}
            <motion.div 
              className="absolute bottom-6 left-0 w-[50%] h-[40%] rounded-2xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.2)] dark:shadow-[0_15px_30px_rgba(0,0,0,0.6)] border-8 border-earth-50 dark:border-nature-950 z-20"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            >
              <img 
                src="/images/gallery/2.jpg" 
                alt="Organic Farming" 
                className="w-full h-full object-cover object-center"
              />
            </motion.div>

            {/* Decorative Glassmorphic Badge */}
            <motion.div
              className="absolute top-24 -left-4 z-30 bg-white/80 dark:bg-nature-900/80 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/50 dark:border-white/10 flex items-center gap-4 px-6 pointer-events-auto"
              initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.8, type: "spring" }}
              whileHover={{ y: -5 }}
            >
               <div className="w-12 h-12 bg-nature-500 rounded-full flex items-center justify-center text-white font-bold text-xl drop-shadow-md">✓</div>
               <div className="text-left">
                 <p className="font-serif font-bold text-earth-900 dark:text-white text-lg">100% Organic</p>
                 <p className="text-sm font-medium text-earth-600 dark:text-nature-300">Sustainable Practices</p>
               </div>
            </motion.div>

            {/* Subtle floating dot pattern for texture */}
             <motion.div 
               className="absolute -bottom-8 -right-8 w-40 h-40 opacity-20 z-0"
               style={{ backgroundImage: 'radial-gradient(circle, #388056 2px, transparent 2px)', backgroundSize: '16px 16px' }}
               initial={{ opacity: 0 }}
               animate={{ opacity: 0.2 }}
               transition={{ duration: 2, delay: 1 }}
             />
          </div>

        </div>
      </div>

      {/* Atmospheric foreground curtain */}
      <motion.div 
        className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-earth-50 dark:from-nature-900 to-transparent z-10 pointer-events-none transition-colors duration-300"
      />
    </section>
  );
};

export default Hero;
