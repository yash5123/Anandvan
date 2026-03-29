import React from 'react';

/**
 * Wraps content in a relative div and adds an animated gradient border effect.
 * Perfect for emphasizing premium UI elements.
 */
const BorderGlow = ({ children, className = "" }) => {
  return (
    <div className={`relative group rounded-2xl p-[1px] ${className}`}>
      {/* 
        The background gradient that powers the glow.
        hidden by default, shows strongly on hover.
      */}
      <div 
        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-nature-400 via-earth-300 to-nature-600 opacity-20 group-hover:opacity-100 blur transition-opacity duration-500 pointer-events-none"
      />
      <div 
        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-nature-400 via-earth-300 to-nature-600 opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      />
      
      {/* The actual content container to prevent the gradient from showing inside */}
      <div className="relative h-full w-full bg-earth-50 rounded-[15px] overflow-hidden z-10 glass-panel">
        {children}
      </div>
    </div>
  );
};

export default BorderGlow;
