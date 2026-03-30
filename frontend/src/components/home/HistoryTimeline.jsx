import React from 'react';
import { motion } from 'framer-motion';

const milestones = [
  {
    year: "1949",
    title: "Foundation",
    description: "Baba Amte founds Maharogi Sewa Samiti with a vision to heal the afflicted."
  },
  {
    year: "1951",
    title: "Anandwan Established",
    description: "Registered as a society. A self-reliant commune begins turning barren land into a productive farm."
  },
  {
    year: "1973",
    title: "Education Expansion",
    description: "Anand Andha Vidyalaya (School for the Blind) is established to empower through learning."
  },
  {
    year: "1985",
    title: "House of Opportunities",
    description: "Sandhiniketan is founded, teaching vocational skills and creating master artisans."
  },
  {
    year: "2016",
    title: "Smart Village Initiative",
    description: "Anandwan embarks on its journey towards modern sustainability and technology."
  },
  {
    year: "2024",
    title: "The Digital Era",
    description: "E-commerce platform launched, bringing Anandwan's beautiful crafts directly to the world."
  }
];

const HistoryTimeline = () => {
  return (
    <section className="py-24 bg-white dark:bg-nature-950 transition-colors duration-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20 mb-16">
          <motion.h2 
            className="font-serif text-4xl md:text-5xl font-bold text-earth-900 dark:text-nature-50 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Journey
          </motion.h2>
          <motion.p 
            className="text-lg text-earth-600 dark:text-nature-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            From a barren wasteland to an oasis of hope. A timeline of resilience and empowerment.
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-1 bg-earth-200 dark:bg-nature-800 transform md:-translate-x-1/2 rounded-full hidden sm:block">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-nature-500 rounded-full"
              initial={{ height: "0%" }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </div>

          <div className="space-y-12 md:space-y-0">
            {milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="relative flex items-center md:justify-between flex-col md:flex-row w-full sm:pl-[60px] md:pl-0">
                  
                  {/* Content Box */}
                  <div className={`md:w-5/12 w-full ${isEven ? 'md:pr-10 md:text-right' : 'md:pl-10 md:text-left'} mb-8 md:mb-0 order-2 md:order-none`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="bg-earth-50 dark:bg-nature-900 p-6 rounded-2xl shadow-sm border border-earth-100 dark:border-nature-800 hover:shadow-lg transition-shadow duration-300"
                    >
                      <h3 className="font-serif text-2xl font-bold text-earth-800 dark:text-nature-100 mb-2">{milestone.title}</h3>
                      <p className="text-earth-600 dark:text-nature-300 leading-relaxed text-sm md:text-base">
                        {milestone.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Center Dot */}
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    className="absolute left-[20px] md:left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full border-4 border-white dark:border-nature-950 bg-nature-500 shadow-md z-10 flex items-center justify-center font-bold text-xs text-white hidden sm:flex order-1 md:order-none top-4 md:top-auto"
                  />

                  {/* Year Tag */}
                  <div className={`w-full md:w-5/12 flex items-center ${isEven ? 'md:justify-start' : 'md:justify-end'} mb-2 md:mb-0 order-1 md:order-none`}>
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                      className="inline-flex py-1 px-4 rounded-full bg-nature-100 dark:bg-nature-800/50 text-nature-700 dark:text-nature-400 font-bold text-xl md:text-2xl font-serif shadow-sm border border-nature-200 dark:border-nature-700"
                    >
                      {milestone.year}
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default HistoryTimeline;
