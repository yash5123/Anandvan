import React from 'react';
import { motion } from 'framer-motion';

/**
 * Creates an elegant, slowly shifting background with soft "light ray" effects.
 * Ideal for hero sections or prominent headers.
 */
const LightRays = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-earth-50">
      {/* Soft overlay gradient */}
      <div className="absolute inset-0 bg-forest-mist opacity-50 mix-blend-multiply" />
      
      {/* Animated Light Ray 1 */}
      <motion.div
        className="absolute -top-1/4 -right-1/4 w-[150%] h-[150%] rounded-full bg-gradient-radial from-nature-100/40 via-transparent to-transparent opacity-80"
        animate={{
          rotate: [0, 5, -5, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Animated Light Ray 2 */}
      <motion.div
        className="absolute top-1/4 -left-1/4 w-[120%] h-[120%] rounded-full bg-gradient-radial from-earth-200/30 via-transparent to-transparent opacity-60 mix-blend-screen"
        animate={{
          x: [0, 50, -50, 0],
          y: [0, -50, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Noise texture overlay for premium feel */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
};

export default LightRays;
