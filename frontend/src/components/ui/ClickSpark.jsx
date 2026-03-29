import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * ClickSpark adds a small burst of particles when the user clicks anywhere on the screen.
 * Adds a magical, tactile feel to the interface.
 */
const ClickSpark = () => {
  const [sparks, setSparks] = useState([]);

  useEffect(() => {
    const handleClick = (e) => {
      const newSpark = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };
      setSparks(prev => [...prev, newSpark]);
      
      // Cleanup the spark after animation finishes
      setTimeout(() => {
        setSparks(prev => prev.filter(spark => spark.id !== newSpark.id));
      }, 1000);
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      <AnimatePresence>
        {sparks.map(spark => (
          <React.Fragment key={spark.id}>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`${spark.id}-${i}`}
                initial={{ 
                  x: spark.x, 
                  y: spark.y, 
                  opacity: 1, 
                  scale: 0 
                }}
                animate={{ 
                  x: spark.x + (Math.cos((i * 60) * (Math.PI / 180)) * 40), 
                  y: spark.y + (Math.sin((i * 60) * (Math.PI / 180)) * 40), 
                  opacity: 0, 
                  scale: Math.random() * 0.5 + 0.5 
                }}
                exit={{ opacity: 0 }}
                transition={{ 
                  duration: 0.6, 
                  ease: "easeOut" 
                }}
                className="absolute w-2 h-2 rounded-full bg-nature-400"
              />
            ))}
          </React.Fragment>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ClickSpark;
