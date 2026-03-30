import React from 'react';
import { motion } from 'framer-motion';

const NewsletterSparkle = () => {
  // Generate random sparkles for the background
  const sparkles = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 2,
  }));

  return (
    <section className="relative py-32 bg-earth-900 dark:bg-black overflow-hidden text-center flex flex-col items-center justify-center transition-colors duration-300">
      
      {/* Deep Gradient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,128,86,0.2)_0%,transparent_60%)] pointer-events-none" />

      {/* Sparkles Background */}
      <div className="absolute inset-0 pointer-events-none">
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            className="absolute rounded-full bg-white opacity-0"
            style={{ 
              width: sparkle.size, 
              height: sparkle.size, 
              top: `${sparkle.y}%`, 
              left: `${sparkle.x}%`,
              boxShadow: '0 0 10px rgba(255,255,255,0.8)'
            }}
            animate={{
              opacity: [0, 0.7, 0],
              scale: [0, 1.2, 0],
            }}
            transition={{
              duration: sparkle.duration,
              repeat: Infinity,
              delay: sparkle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4">
        <motion.h2 
          className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight drop-shadow-md"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Join The Movement
        </motion.h2>
        <motion.p 
          className="text-earth-200 dark:text-nature-200 text-lg mb-10 leading-relaxed font-medium"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Become a part of the Anandwan legacy. Subscribe to stories of resilience, exclusive artisan updates, and community impact.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-nature-500 backdrop-blur-md shadow-inner transition-all"
          />
          <button className="px-8 py-4 rounded-full bg-gradient-to-r from-nature-400 to-nature-600 dark:from-nature-500 dark:to-nature-700 text-white font-bold tracking-wide hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(74,222,128,0.3)] hover:shadow-[0_0_30px_rgba(74,222,128,0.5)] border border-nature-300/30">
            Subscribe
          </button>
        </motion.div>
      </div>
      
      {/* Bottom fade line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </section>
  );
};

export default NewsletterSparkle;
