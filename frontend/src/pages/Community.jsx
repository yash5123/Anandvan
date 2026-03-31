import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, Play } from 'lucide-react';
import AnimatedContent from '../components/ui/AnimatedContent';

const workingVideos = [
  { id: 'v1', src: '/videos/IMG_3711.MP4' },
  { id: 'v2', src: '/videos/IMG_3710.MP4' },
  { id: 'v3', src: '/videos/IMG_3706.MP4' },
  { id: 'v4', src: '/videos/IMG_3712.MP4' },
];

const galleryImages = [
  { id: 1, src: "/images/gallery/1.jpg", span: "row-span-2 col-span-2" },
  { id: 2, src: "/images/gallery/2.jpg", span: "col-span-1" },
  { id: 3, src: "/images/gallery/3.jpg", span: "col-span-1" },
  { id: 4, src: "/images/gallery/4.jpg", span: "col-span-2" },
  { id: 5, src: "/images/gallery/5.jpg", span: "col-span-1" },
  { id: 6, src: "/images/gallery/6.jpg", span: "col-span-1" },
];

const Community = () => {
  const [activeTab, setActiveTab] = useState('directory'); 
  const [selectedMedia, setSelectedMedia] = useState(null);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-earth-50 dark:bg-nature-900 transition-colors duration-300">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <AnimatedContent direction="up">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-earth-900 dark:text-nature-50 mb-6 transition-colors duration-300">Our Family</h1>
          <p className="text-xl text-earth-600 dark:text-nature-200 leading-relaxed transition-colors duration-300">
            Meet the resilient hearts uniting under the AnandVan canopy. 
            Every face is a story of triumph, every skill a testament to human potential.
          </p>
        </AnimatedContent>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex justify-center">
        <div className="bg-earth-200/50 dark:bg-nature-800/50 p-1 rounded-full inline-flex transition-colors duration-300">
          <button 
            onClick={() => setActiveTab('directory')}
            className={`px-8 py-3 rounded-full font-bold text-sm transition-all ${
              activeTab === 'directory' 
                ? 'bg-white dark:bg-nature-700 text-nature-700 dark:text-nature-50 shadow-md transform scale-105' 
                : 'text-earth-600 dark:text-nature-400 hover:text-earth-900 dark:hover:text-nature-100'
            }`}
          >
            Resident Directory
          </button>
          <button 
            onClick={() => setActiveTab('gallery')}
            className={`px-8 py-3 rounded-full font-bold text-sm transition-all ${
              activeTab === 'gallery' 
                ? 'bg-white dark:bg-nature-700 text-nature-700 dark:text-nature-50 shadow-md transform scale-105' 
                : 'text-earth-600 dark:text-nature-400 hover:text-earth-900 dark:hover:text-nature-100'
            }`}
          >
            Photo Gallery
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          
          {/* DIRECTORY VIEW */}
          {activeTab === 'directory' && (
            <motion.div
              key="directory"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
                {workingVideos.map((video, idx) => (
                  <motion.div 
                    key={video.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative w-full aspect-video bg-earth-200 dark:bg-nature-800 rounded-2xl overflow-hidden shadow-lg border-2 border-white/50 dark:border-nature-700/50 group cursor-pointer"
                    onClick={() => setSelectedMedia({ type: 'video', ...video })}
                  >
                    <video 
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                    >
                      <source src={video.src} type="video/mp4" />
                    </video>
                    {/* Decorative overlay badge */}
                    <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-xs font-medium flex items-center gap-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"></span>
                      Residents at Work
                    </div>
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                       <div className="bg-black/40 backdrop-blur-sm p-4 rounded-full text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300">
                         <Play className="w-8 h-8 md:w-12 md:h-12 fill-current ml-1" />
                       </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* GALLERY VIEW */}
          {activeTab === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
                {galleryImages.map((img, idx) => (
                  <motion.div 
                    key={img.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`rounded-2xl overflow-hidden group relative cursor-pointer ${img.span}`}
                    onClick={() => setSelectedMedia({ type: 'image', ...img })}
                  >
                    <img 
                      src={img.src} 
                      alt="Gallery" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-earth-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Heart className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-500 delay-100" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMedia(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-10"
          >
            <button 
              onClick={() => setSelectedMedia(null)}
              className="absolute top-6 right-6 text-white bg-black/40 hover:bg-white hover:text-black p-3 rounded-full transition-colors z-[110]"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
            
            {selectedMedia.type === 'video' ? (
              <motion.video
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                src={selectedMedia.src}
                controls
                autoPlay
                className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl object-contain outline-none"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <motion.img
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                src={selectedMedia.src}
                alt="Expanded Frame"
                className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Community;
