import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const StatCounter = ({ endValue, label, suffix = "" }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const stepTime = 20;
      const steps = duration / stepTime;
      const increment = endValue / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= endValue) {
          setValue(endValue);
          clearInterval(timer);
        } else {
          setValue(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, endValue]);

  return (
    <div ref={ref} className="text-center p-6 rounded-2xl glass-panel bg-white/10 border-white/20 stat-card">
      <h3 className="text-5xl font-serif font-bold text-white mb-2 tracking-tight stat-number">
        {value}{suffix}
      </h3>
      <p className="text-earth-100 font-medium uppercase tracking-widest text-sm stat-label">{label}</p>
    </div>
  );
};

const ImpactStats = () => {
  return (
    <section className="py-24 bg-nature-900 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=2000&auto=format&fit=crop')] opacity-10 bg-cover bg-fixed bg-center mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-wider text-nature-300 uppercase mb-4 block">
            The Ripple Effect
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-tight">
            Measurable Impact
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <StatCounter endValue={150} suffix="+" label="Artisans Employed" />
          <StatCounter endValue={5000} suffix=" Kg" label="Organic Harvest" />
          <StatCounter endValue={2} suffix=" Cr+" label="Community Funding" />
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
