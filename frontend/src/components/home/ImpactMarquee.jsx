import React from 'react';
import { motion } from 'framer-motion';

const ImpactMarquee = () => {
  const items = [
    "✦ 150+ Artisans Supported",
    "✦ 5000+ kg Organic Harvest",
    "✦ 2 Cr+ Community Funding",
    "✦ 100% Sustainable Energy",
    "✦ Zero Waste Environment",
    "✦ Empowering Lives",
  ];

  // We duplicate the items to create a seamless loop
  const duplicateItems = [...items, ...items, ...items, ...items];

  return (
    <div className="bg-earth-900 dark:bg-nature-950 text-earth-50 border-y border-white/10 overflow-hidden py-5 shadow-2xl relative z-10 transition-colors duration-300 overflow-x-hidden">
      
      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-earth-900 dark:from-nature-950 to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-earth-900 dark:from-nature-950 to-transparent z-20 pointer-events-none" />
      
      <motion.div
        className="flex whitespace-nowrap gap-12"
        animate={{
          x: ["0%", "-50%"]
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 40
        }}
      >
        {duplicateItems.map((item, index) => (
          <span 
            key={index} 
            className="text-lg md:text-xl font-serif font-bold uppercase tracking-[0.2em] text-[#E0C097] dark:text-[#EAE0D5]"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default ImpactMarquee;
