import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Globe, Users, Heart } from 'lucide-react';
import AnimatedContent from '../components/ui/AnimatedContent';
import LightRays from '../components/ui/LightRays';
import VillageDashboard from '../components/village/VillageDashboard';

const About = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-earth-50 transition-colors duration-300">
      
      <div className="relative overflow-hidden bg-nature-900 text-white min-h-[60vh] flex items-center mb-20 transition-colors duration-300">
        <LightRays />
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2000" 
            alt="Forest canopy"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-nature-900 via-nature-900/60 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-10">
          <AnimatedContent direction="up">
            <span className="text-earth-300 font-bold tracking-widest uppercase mb-4 block text-sm">Our Story</span>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-8">Healing the Earth,<br/>Healing Ourselves</h1>
            <p className="font-serif text-xl md:text-2xl text-earth-100 max-w-3xl mx-auto leading-loose italic opacity-90">
              AnandVan (Forest of Joy) is more than a sanctuary. It is a thriving ecosystem where marginalized communities and degraded environments are simultaneously restored to their full potential and dignity.
            </p>
          </AnimatedContent>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <AnimatedContent direction="right">
            <div className="glass-card p-10 h-full bg-white/60 border border-transparent transition-colors duration-300">
              <div className="w-16 h-16 bg-nature-100 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
                <Sprout className="w-8 h-8 text-nature-600" />
              </div>
              <h2 className="heading-section mb-4 text-3xl transition-colors duration-300">Our Mission</h2>
              <p className="text-earth-700 leading-loose text-lg md:text-xl font-medium transition-colors duration-300">
                To create a replicable model of sustainable living where individuals recovering from social ostracization or severe illness can find
                <span className="text-nature-600 font-semibold"> purpose, community, and economic independence</span> through organic agriculture and traditional craftsmanship.
              </p>
            </div>
          </AnimatedContent>

          <AnimatedContent direction="left" delay={0.2}>
            <div className="glass-card p-10 h-full bg-white/60 border border-transparent transition-colors duration-300">
              <div className="w-16 h-16 bg-nature-100 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
                <Globe className="w-8 h-8 text-nature-600" />
              </div>
              <h2 className="heading-section mb-4 text-3xl transition-colors duration-300">Our Vision</h2>
              <p className="text-earth-700 leading-loose text-lg md:text-xl font-medium transition-colors duration-300">
                A world where
                <span className="text-nature-600 font-semibold"> no individual is discarded by society</span> and no land is left barren. We envision a global network of self-sustaining communities living in profound harmony with nature.
              </p>
            </div>
          </AnimatedContent>
        </div>

        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="heading-section">The Journey of AnandVan</h2>
          </div>
          
          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-0.5 bg-earth-200 transform md:-translate-x-1/2 transition-colors duration-300"></div>
            
            {[
              { year: "1949", title: "The Foundation", desc: "Baba Amte founded Maharogi Sewa Samiti on rocky, barren land in Warora with a vision to restore dignity and self-reliance." },
              { year: "1951", title: "Anandwan Established", desc: "Registered as a community commune, turning barren wasteland into fertile organic farms, clinics, and artisan workshops." },
              { year: "1985", title: "Sandhiniketan & Craft", desc: "Vocational training workshops blossomed, empowering leprosy-cured and physically challenged artisans in handloom weaving and crafts." },
              { year: "2016", title: "Smart Village Initiative", desc: "Anandwan adopted sustainable water harvesting, renewable energy, and rural digital infrastructure." },
              { year: "2024", title: "The Digital Village", desc: "Connecting our artisans directly to supporters worldwide through this platform, ensuring fair trade and transparent giving." }
            ].map((event, idx) => (
              <AnimatedContent 
                key={event.year} 
                direction={idx % 2 === 0 ? "right" : "left"}
                className="relative mb-12"
              >
                <div className={`flex flex-col md:flex-row items-center justify-between ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="hidden md:block w-5/12"></div>
                  
                  <div className="absolute left-[16px] md:left-1/2 w-6 h-6 bg-nature-500 rounded-full border-4 border-earth-50 transform md:-translate-x-1/2 shadow-lg z-10 transition-colors duration-300"></div>
                  
                  <div className="w-full pl-16 md:pl-0 md:w-5/12">
                    <div className="glass-panel p-6 rounded-2xl bg-white border hover:-translate-y-1 transition-all duration-300">
                      <span className="text-nature-600 font-bold text-xl font-serif mb-2 block transition-colors duration-300">{event.year}</span>
                      <h3 className="font-bold text-earth-900 text-lg mb-2 transition-colors duration-300">{event.title}</h3>
                      <p className="text-earth-600 text-sm transition-colors duration-300">{event.desc}</p>
                    </div>
                  </div>
                </div>
              </AnimatedContent>
            ))}
          </div>
        </div>

        <div className="mb-24">
          <VillageDashboard />
        </div>

      </div>
    </div>
  );
};

export default About;
