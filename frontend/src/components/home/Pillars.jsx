import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Users, HeartHandshake } from 'lucide-react';
import AnimatedContent from '../ui/AnimatedContent';
import BorderGlow from '../ui/BorderGlow';

const Pillars = () => {
  const pillars = [
    {
      title: "Sustainable Living",
      icon: <Leaf className="w-8 h-8 text-nature-600" />,
      desc: "Every product is crafted using eco-friendly materials, minimizing our footprint and returning back to nature."
    },
    {
      title: "Empowering Artisans",
      icon: <Users className="w-8 h-8 text-nature-600" />,
      desc: "We provide dignified livelihoods for physically challenged individuals, celebrating their unique talents and unbreakable spirit."
    },
    {
      title: "Community First",
      icon: <HeartHandshake className="w-8 h-8 text-nature-600" />,
      desc: "More than a workshop, AnandVan is a family. Your support directly funds healthcare, housing, and education."
    }
  ];

  return (
    <section className="py-24 bg-white relative values-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <AnimatedContent direction="up" className="text-center mb-16">
          <h2 className="heading-section mb-6">Our Three Pillars</h2>
          <p className="text-earth-600 max-w-2xl mx-auto text-lg">
            The values that drive us. Every purchase and donation strengthens the foundation of AnandVan.
          </p>
        </AnimatedContent>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <AnimatedContent 
              key={idx} 
              direction="up" 
              delay={idx * 0.2} 
              className="h-full"
            >
              <BorderGlow className="h-full">
                <div className="p-8 h-full flex flex-col items-start bg-earth-50/50 value-card">
                  <div className="p-3 rounded-xl bg-nature-100 mb-6 icon-wrapper">
                    {pillar.icon}
                  </div>
                  <h3 className="text-2xl font-serif font-semibold text-earth-800 mb-4">
                    {pillar.title}
                  </h3>
                  <p className="text-earth-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </BorderGlow>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pillars;
