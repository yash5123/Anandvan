import React from 'react';
import { motion } from 'framer-motion';
import AnimatedContent from '../ui/AnimatedContent';
import BorderGlow from '../ui/BorderGlow';

const OurStory = () => {
  return (
    <section className="py-24 bg-white relative vision-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <AnimatedContent direction="right">
              <BorderGlow className="aspect-[4/5] lg:aspect-square">
                <img 
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop" 
                  alt="AnandVan Community"
                  className="w-full h-full object-cover"
                />
              </BorderGlow>
            </AnimatedContent>
            
            {/* Floating Info Box */}
            <AnimatedContent 
              direction="up" 
              delay={0.4}
              className="absolute -bottom-8 -right-8 md:-bottom-12 md:-right-12 z-10 hidden sm:block w-64"
            >
              <div className="glass-panel p-6 shadow-xl border-white/60 since-badge">
                <p className="font-serif font-bold text-4xl text-nature-700 mb-2">Since 2010</p>
                <p className="text-earth-600 text-sm font-medium">Empowering lives through sustainable agriculture and craft.</p>
              </div>
            </AnimatedContent>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <AnimatedContent direction="left">
              <span className="text-sm font-semibold tracking-wider text-nature-600 uppercase mb-4 block eyebrow-label">
                The AnandVan Vision
              </span>
              <h2 className="heading-section mb-6">
                A Journey of Healing and Self-Reliance
              </h2>
              <div className="space-y-6 text-earth-700 text-lg leading-relaxed">
                <p>
                  Nestled in the serene landscapes of Maharashtra, AnandVan is more than an agrotourism destination—it's a thriving community built by those who refused to let physical challenges define their limits.
                </p>
                <p>
                  Here, residents cultivate organic produce, weave intricate textiles, and construct a life of dignity. By visiting or supporting AnandVan, you aren't just buying a product; you are validating human resilience.
                </p>
                <p className="font-serif italic text-xl text-earth-900 border-l-4 border-nature-400 pl-6 my-8 pull-quote">
                  "We seek not pity, but opportunity. Our hands may tremble, but our resolve is steady."
                </p>
              </div>
            </AnimatedContent>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurStory;
