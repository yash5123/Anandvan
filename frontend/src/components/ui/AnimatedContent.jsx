import React from 'react';
import { motion } from 'framer-motion';

/**
 * AnimatedContent wraps its children and animates them when they scroll into view.
 */
const AnimatedContent = ({ 
  children, 
  delay = 0, 
  direction = "up", 
  distance = 30, 
  duration = 0.8,
  className = "" 
}) => {
  const directions = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: {}
  };

  const initialValues = {
    opacity: 0,
    ...directions[direction]
  };

  return (
    <motion.div
      initial={initialValues}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedContent;
