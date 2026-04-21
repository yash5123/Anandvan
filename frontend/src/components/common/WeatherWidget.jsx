import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Cloud, Sun, CloudRain, MapPin, Wind, Droplets } from 'lucide-react';
import { motion } from 'framer-motion';

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  // Warora, Maharashtra coordinates (Anandwan / आनंदवन)
  const lat = 20.2491;
  const lon = 79.0044;

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m`);
        setWeather(response.data);
      } catch (error) {
        console.error("Error fetching weather:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, []);

  if (loading || !weather) return null;

  const current = weather.current_weather;
  const humidity = weather.hourly?.relativehumidity_2m?.[0] || 50; 

  // Map WMO Weather Interpretation Codes to Icons
  const getWeatherIcon = (code) => {
    if (code <= 3) return <Sun className="w-8 h-8 text-yellow-500" />;
    if (code <= 69) return <CloudRain className="w-8 h-8 text-blue-400" />;
    return <Cloud className="w-8 h-8 text-gray-400" />;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-6 border border-white/40 dark:border-nature-700/50 shadow-xl max-w-sm mx-auto bg-white/40 dark:bg-nature-900/60 backdrop-blur-md transition-colors duration-300"
    >
      <div className="flex items-center gap-4 border-b sm:border-b-0 sm:border-r border-earth-200 dark:border-nature-700/50 pb-4 sm:pb-0 sm:pr-6 w-full justify-center sm:justify-start transition-colors duration-300">
        {getWeatherIcon(current.weathercode)}
        <div>
          <h3 className="text-3xl font-light text-earth-800 dark:text-nature-50 transition-colors duration-300">{current.temperature}°C</h3>
          <p className="flex items-center text-xs text-earth-600 dark:text-nature-400 mt-1 uppercase tracking-wider font-semibold transition-colors duration-300">
            <MapPin className="w-3 h-3 mr-1" /> AnandVan Farm
          </p>
        </div>
      </div>
      
      <div className="flex gap-6 text-earth-700 dark:text-nature-300 w-full justify-center sm:justify-start transition-colors duration-300">
        <div className="flex flex-col items-center">
          <Wind className="w-5 h-5 mb-1 text-nature-600 dark:text-nature-400 opacity-80 transition-colors duration-300" />
          <span className="text-xs font-medium">{current.windspeed} km/h</span>
        </div>
        <div className="flex flex-col items-center">
          <Droplets className="w-5 h-5 mb-1 text-blue-500 opacity-80" />
          <span className="text-xs font-medium">{humidity}% RH</span>
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherWidget;
