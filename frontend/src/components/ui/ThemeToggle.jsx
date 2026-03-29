import React, { useEffect } from 'react';

const ThemeToggle = () => {
  useEffect(() => {
    // Actively enforce light mode and remove any saved dark preference
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }, []);

  // Return null so the icon disappears from the navbar
  return null;
};

export default ThemeToggle;
