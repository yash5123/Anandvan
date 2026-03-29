import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedContent from '../ui/AnimatedContent';

const DonationBanner = () => {
  return (
    <section className="relative py-32 overflow-hidden bg-nature-900">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1536882240095-0379873feb4e?q=80&w=2000&auto=format&fit=crop" 
          alt="Forest background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-nature-900 via-transparent to-nature-900/50" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedContent direction="up">
          <span className="text-earth-300 font-semibold tracking-widest uppercase mb-4 block">
            Make a Difference Today
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight">
            Be the Roots that Hold <br className="hidden md:block"/> Our Forest Together
          </h2>
          <p className="text-xl text-earth-100 mb-12 max-w-2xl mx-auto">
            Your donations go directly toward medical supplies, housing, and raw materials for our artisans. Together, we can build a resilient, self-sustaining community.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link 
              to="/donate" 
              className="px-8 py-4 rounded-full bg-earth-300 text-earth-900 font-bold hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(203,176,142,0.3)]"
            >
              Donate Now
            </Link>
            <Link 
              to="/community" 
              className="px-8 py-4 rounded-full border border-white/30 text-white font-medium hover:bg-white/10 transition-colors"
            >
              See Our Projects
            </Link>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
};

export default DonationBanner;
