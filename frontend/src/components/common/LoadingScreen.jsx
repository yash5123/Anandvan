import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Droplet } from 'lucide-react';

const LoadingScreen = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Artificial delay to ensure animations show
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-earth-50 dark:bg-nature-950 transition-colors duration-300"
    >
      <div className="relative flex flex-col items-center">
        {/* Bouncing Icon */}
        <motion.div
           animate={{ y: [0, -15, 0] }}
           transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
           className="mb-6 text-nature-600 dark:text-nature-400"
        >
          <Droplet size={56} className="fill-current" />
        </motion.div>

        {/* Logo Text Animation */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-serif text-4xl font-bold tracking-tight text-nature-800 dark:text-nature-100 mb-8 transition-colors duration-300"
        >
          Anand<span className="text-earth-600 dark:text-nature-400 transition-colors duration-300">Van</span>
        </motion.div>

        {/* Custom Progress Bar */}
        <div className="w-48 h-1 bg-earth-200 dark:bg-nature-800 rounded-full overflow-hidden transition-colors duration-300">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="h-full bg-nature-500 rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
