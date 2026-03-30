import React from 'react';
import { motion } from 'framer-motion';
import { Users, Leaf, HeartHandshake, Award } from 'lucide-react';

const FloatingHeroElements = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 hidden lg:block overflow-hidden">
      
      {/* Top Left: Spinning Circular Badge */}
      <motion.div 
        className="absolute top-32 left-[10%] xl:left-[15%] w-32 h-32 hidden xl:flex items-center justify-center opacity-80"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <motion.div
          className="relative w-full h-full flex items-center justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {/* Circular SVG Text */}
          <svg viewBox="0 0 100 100" className="w-full h-full text-nature-700 dark:text-nature-400 fill-current opacity-60">
            <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
            <text className="text-[14px] font-bold uppercase tracking-widest font-serif">
              <textPath href="#circlePath" startOffset="0%">
                ★ ESTABLISHED 1949 ★ Anandwan Legacy
              </textPath>
            </text>
          </svg>
        </motion.div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Award className="w-8 h-8 text-nature-600 dark:text-nature-500 opacity-60" />
        </div>
      </motion.div>

      {/* Middle Left: Floating Stat Card */}
      <motion.div
        className="absolute top-1/2 left-[5%] xl:left-[10%] bg-white/60 dark:bg-nature-950/50 backdrop-blur-md border border-white/50 dark:border-nature-700/50 p-4 rounded-2xl shadow-xl flex items-center gap-4"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        style={{ y: "-50%" }}
      >
        <div className="w-12 h-12 bg-earth-200 dark:bg-nature-800 rounded-full flex items-center justify-center text-earth-700 dark:text-nature-300">
          <Users className="w-6 h-6" />
        </div>
        <div>
          <p className="font-bold text-earth-900 dark:text-white text-lg">150+ Artisans</p>
          <p className="text-sm text-earth-600 dark:text-nature-300">Empowered daily</p>
        </div>
      </motion.div>

      {/* Top Right: Floating Leaf / Organic badge */}
      <motion.div
        className="absolute top-40 right-[8%] xl:right-[15%] bg-gradient-to-br from-nature-100 to-nature-50 dark:from-nature-900 dark:to-nature-800 p-4 rounded-full shadow-lg border border-nature-200 dark:border-nature-700"
        initial={{ opacity: 0, y: -20 }}
        animate={{ 
          opacity: [0, 1, 1],
          y: [0, -10, 0]
        }}
        transition={{ 
          opacity: { duration: 1, delay: 0.6 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <Leaf className="w-10 h-10 text-nature-600 dark:text-nature-400" />
      </motion.div>

      {/* Middle Right: Floating Philanthropy Quote */}
      <motion.div
        className="absolute top-[60%] right-[5%] xl:right-[10%] max-w-[200px] bg-white/40 dark:bg-black/30 backdrop-blur-sm border border-white/30 dark:border-white/10 p-5 rounded-tr-3xl rounded-bl-3xl shadow-lg"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
      >
        <HeartHandshake className="w-8 h-8 text-earth-500 mb-3 opacity-80" />
        <p className="text-earth-800 dark:text-nature-200 font-serif italic leading-relaxed text-sm">
          "Charity destroys, work builds."
        </p>
        <p className="text-xs text-earth-500 dark:text-nature-400 font-bold mt-2 uppercase tracking-wider">
          - Baba Amte
        </p>
      </motion.div>

    </div>
  );
};

export default FloatingHeroElements;
