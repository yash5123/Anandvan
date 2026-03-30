import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const FloatingDonateWidget = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="fixed bottom-6 sm:bottom-8 left-6 sm:left-8 z-50 flex items-end"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to="/donate">
        <motion.div 
          className="bg-white/80 dark:bg-nature-950/80 backdrop-blur-lg shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/40 dark:border-white/10 rounded-full flex items-center p-2 cursor-pointer overflow-hidden group hover:shadow-[0_8px_32px_rgba(74,222,128,0.3)] transition-shadow duration-300"
          animate={{
            width: isHovered ? "auto" : "56px",
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <motion.div 
            className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-nature-400 to-nature-600 rounded-full flex items-center justify-center shadow-inner"
            animate={{
              scale: isHovered ? [1, 1.1, 1] : 1
            }}
            transition={{ repeat: isHovered ? Infinity : 0, duration: 2 }}
          >
            <Heart className="w-5 h-5 text-white fill-current" />
          </motion.div>
          
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden whitespace-nowrap pl-3 pr-4"
              >
                <div className="flex flex-col">
                  <span className="font-bold text-sm text-nature-700 dark:text-nature-400 uppercase tracking-wider leading-none">
                    Support
                  </span>
                  <span className="font-serif font-bold text-earth-900 dark:text-white leading-tight">
                    Anandwan
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </Link>
    </div>
  );
};

export default FloatingDonateWidget;
