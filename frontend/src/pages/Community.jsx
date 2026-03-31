import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, MapPin, Award, X } from 'lucide-react';
import AnimatedContent from '../components/ui/AnimatedContent';
import AnimatedList from '../components/ui/AnimatedList';

// Mock Data
const residents = [
  { _id: '1', name: "Kavita T.", role: "Master Weaver", location: "Textile Workshop", story: "Founding member of the weaving initiative. Overcame physical limitations to become the lead instructor.", img: "https://images.unsplash.com/photo-1549488344-c6a655761a29?q=80&w=600" },
  { _id: '2', name: "Raju Prasad", role: "Organic Farmer", location: "East Farm Sector", story: "Specializes in soil restoration and natural pest control. Has trained 20 others.", img: "https://images.unsplash.com/photo-1595825838089-8b0931d68305?q=80&w=600" },
  { _id: '3', name: "Sunita Devi", role: "Senior Artisan", location: "Craft Center", story: "Creates award-winning bamboo artifacts. Her work has been featured in national exhibitions.", img: "https://images.unsplash.com/photo-1620912189868-30778f9024c5?q=80&w=600" },
  { _id: '4', name: "Ramesh Bhai", role: "Woodworker", location: "Carpentry Shop", story: "Designs sustainable furniture from reclaimed wood. Mentors youth in woodworking.", img: "https://images.unsplash.com/photo-1506863530036-1efed7e2a933?q=80&w=600" },
];

const galleryImages = [
  { id: 1, src: "/images/gallery/1.jpg", span: "row-span-2 col-span-2" },
  { id: 2, src: "/images/gallery/2.jpg", span: "col-span-1" },
  { id: 3, src: "/images/gallery/3.jpg", span: "col-span-1" },
  { id: 4, src: "/images/gallery/4.jpg", span: "col-span-2" },
  { id: 5, src: "/images/gallery/5.jpg", span: "col-span-1" },
  { id: 6, src: "/images/gallery/6.jpg", span: "col-span-1" },
];

const ResidentCard = ({ resident }) => {
  return (
    <div className="group relative bg-white/60 dark:bg-nature-900/40 backdrop-blur-md rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-white/40 dark:border-nature-700/30">
      <div className="aspect-square overflow-hidden relative">
        <img 
          src={resident.img} 
          alt={resident.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-earth-900/80 dark:from-nature-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
          <p className="text-white dark:text-nature-50 text-sm font-medium leading-relaxed transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            {resident.story}
          </p>
        </div>
      </div>
      <div className="p-6 transition-colors duration-300">
        <h3 className="font-serif text-xl font-bold text-earth-900 dark:text-nature-50 mb-1">{resident.name}</h3>
        <p className="text-sm font-semibold text-nature-600 dark:text-nature-400 mb-3 flex items-center gap-1">
          <Award className="w-4 h-4" /> {resident.role}
        </p>
        <p className="text-xs text-earth-500 dark:text-nature-400/80 flex items-center gap-1">
          <MapPin className="w-3 h-3" /> {resident.location}
        </p>
      </div>
    </div>
  );
};

const Community = () => {
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' or 'gallery'
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredResidents = residents.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              {/* Featured Video Section */}
              <div className="mb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {['IMG_3711.MP4', 'IMG_3710.MP4', 'IMG_3706.MP4', 'IMG_3712.MP4'].map((vid, idx) => (
                    <motion.div 
                      key={vid}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="relative w-full aspect-video bg-earth-200 dark:bg-nature-800 rounded-2xl overflow-hidden shadow-lg border-2 border-white/50 dark:border-nature-700/50 group"
                    >
                      <video 
                        controls 
                        preload="metadata"
                        className="w-full h-full object-cover"
                      >
                        <source src={`/videos/${vid}`} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                      {/* Decorative overlay badge */}
                      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-xs font-medium flex items-center gap-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"></span>
                        Residents at Work
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center mb-10">
                <div className="relative w-full max-w-md">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-earth-400 dark:text-nature-500" />
                  <input 
                    type="text" 
                    placeholder="Search by name or role..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-full bg-white dark:bg-nature-800 border border-earth-200 dark:border-nature-700 text-earth-900 dark:text-nature-50 placeholder:text-earth-400 dark:placeholder:text-nature-500 focus:outline-none focus:border-nature-500 shadow-sm transition-all font-medium"
                  />
                </div>
              </div>

              {filteredResidents.length > 0 ? (
                <AnimatedList 
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                  items={filteredResidents}
                  renderItem={(resident) => <ResidentCard resident={resident} />}
                />
              ) : (
                <div className="text-center py-20 text-earth-500 dark:text-nature-400">
                  No residents found matching your search.
                </div>
              )}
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
                    onClick={() => setSelectedImage(img)}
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
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white bg-black/40 hover:bg-black/80 p-3 rounded-full transition-colors z-[110]"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage.src}
              alt="Expanded Gallery Image"
              className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Community;
