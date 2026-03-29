import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedContent from '../ui/AnimatedContent';
import BorderGlow from '../ui/BorderGlow';

const ResidentSpotlight = () => {
  return (
    <section className="py-24 bg-earth-100 relative overflow-hidden artisan-spotlight-section">
      <div className="absolute -left-32 -top-32 w-96 h-96 bg-white/40 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
          
          <div className="w-full lg:w-1/2 relative">
            <AnimatedContent direction="left">
              <BorderGlow className="aspect-[3/4] lg:aspect-square overflow-hidden rounded-[2rem] artisan-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1549488344-c6a655761a29?q=80&w=1000&auto=format&fit=crop" 
                  alt="AnandVan Artisan"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
                />
              </BorderGlow>
            </AnimatedContent>
            
            {/* Signature overlay */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="absolute -bottom-6 -left-6 md:bottom-12 md:-left-12 z-20 bg-earth-900 text-white px-8 py-4 rounded-xl shadow-2xl"
            >
              <p className="font-serif italic text-2xl tracking-wider text-nature-300">~ Kavita T.</p>
              <p className="text-sm font-medium uppercase tracking-widest mt-1 opacity-80">Master Weaver</p>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2">
            <AnimatedContent direction="right">
              <span className="text-sm font-semibold tracking-wider text-nature-600 uppercase mb-4 block section-label">
                Artisan Spotlight
              </span>
              <h2 className="heading-section mb-8">
                Weaving Dreams Into Reality
              </h2>
              
              <blockquote className="text-xl md:text-2xl text-earth-800 font-serif leading-relaxed mb-8 italic">
                "Before AnandVan, I thought my physical limitations meant I had no future. Now, my hands create fabrics that travel the world. I don't just weave thread; I weave my independence."
              </blockquote>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-12">
                <Link to="/community" className="btn-primary">
                  Meet All Residents
                </Link>
                <Link to="/shop" className="btn-secondary">
                  Shop Kavita's Collection
                </Link>
              </div>
            </AnimatedContent>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ResidentSpotlight;
