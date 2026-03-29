import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <div className="relative group rounded-full p-[2px] cursor-pointer" onClick={toggleTheme}>
      {/* Glowing border effect */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 via-nature-400 to-indigo-500 opacity-40 group-hover:opacity-100 blur transition-opacity duration-300 pointer-events-none" />
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 via-nature-400 to-indigo-500 opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      {/* Button content */}
      <div className="relative flex items-center justify-center p-2 rounded-full bg-earth-50 dark:bg-nature-900 z-10 overflow-hidden transition-colors duration-300">
        <motion.div
          initial={false}
          animate={{
            rotate: isDark ? 180 : 0,
            scale: isDark ? 0 : 1,
            opacity: isDark ? 0 : 1
          }}
          transition={{ duration: 0.3, ease: 'backInOut' }}
          className="absolute"
        >
          <Sun className="w-5 h-5 text-amber-500" />
        </motion.div>
        <motion.div
          initial={false}
          animate={{
            rotate: isDark ? 0 : -180,
            scale: isDark ? 1 : 0,
            opacity: isDark ? 1 : 0
          }}
          transition={{ duration: 0.3, ease: 'backInOut' }}
          className={isDark ? "relative" : "absolute"}
        >
          <Moon className="w-5 h-5 text-indigo-400" />
        </motion.div>
        
        {/* Invisible spacer to maintain layout size because one icon is absolute */}
        {!isDark && <div className="w-5 h-5 opacity-0" />}
      </div>
    </div>
  );
};

export default ThemeToggle;
