import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, Play, Activity, Award, Sparkles } from 'lucide-react';
import AnimatedContent from '../components/ui/AnimatedContent';
import api from '../api/axios';

const residentStories = [
  {
    id: 'v1',
    src: '/videos/IMG_3711.MP4',
    title: "Weaving Resilience",
    struggle: "Many of our artisans arrived at Anandvan carrying the profound weight of severe physical disabilities or having endured extreme social marginalization. Excluded from traditional employment and facing immense daily hardships, their spirits remained unbroken despite the stark limitation of opportunities.",
    process: "Seated before the rhythmic clatter of the traditional pit loom, they transform raw, organic cotton into exquisite textiles. The meticulous process requires immense upper body strength, intense focus, and a profound mastery of ancient techniques-turning their past struggles into tangible threads of hope and independence."
  },
  {
    id: 'v2',
    src: '/videos/IMG_3710.MP4',
    title: "Threads of Independence",
    struggle: "Battling societal isolation and a chronic lack of formal education, finding a sustainable livelihood seemed impossible for many in our community. The constant battle for basic dignity laid heavily upon them, creating barriers that felt insurmountable.",
    process: "Today, they masterfully coordinate complex foot pedals and heavy hand shuttles in perfect sync. This rhythmic, highly detailed work not only produces beautiful, sustainable fabrics but acts as a daily meditation, rebuilding lost confidence with every flawless pass of the shuttle."
  },
  {
    id: 'v3',
    src: '/videos/IMG_3706.MP4',
    title: "The Artisan's Rhythm",
    struggle: "The deepest challenge was often internal-finding self-worth and purpose after years of continuous dependency on others. Overcoming the physical pain of their ailments was only the first step in a long journey toward self-reliance.",
    process: "Intensely focused on the loom, every movement is deliberate and practiced. The continuous back-and-forth required to spin and weave the yarn is physically demanding, yet they execute it with an effortless grace that hides the sheer stamina the craft demands."
  },
  {
    id: 'v4',
    src: '/videos/IMG_3712.MP4',
    title: "A Tapestry of Hope",
    struggle: "Escaping a life of entrenched poverty and destitution, many residents came to Anandvan with nothing but the clothes on their backs. The struggle was not just for survival, but for a chance to contribute meaningfully to the world.",
    process: "Using extreme precision and patience, they painstakingly thread looms and craft complex patterns. The dedication required to sit for hours, ensuring not a single thread is out of place, is a powerful visual representation of their reclaimed agency and mastery over their own lives."
  }
];

const localGalleryFallback = [
  { id: 1, src: "/images/gallery/1.jpg", category: "Crafting", span: "row-span-2 col-span-2" },
  { id: 2, src: "/images/gallery/2.jpg", category: "Farm Life", span: "col-span-1" },
  { id: 3, src: "/images/gallery/3.jpg", category: "Daily Life", span: "col-span-1" },
  { id: 4, src: "/images/gallery/4.jpg", category: "Crafting", span: "col-span-2" },
  { id: 5, src: "/images/gallery/5.jpg", category: "Farm Life", span: "col-span-1" },
  { id: 6, src: "/images/gallery/6.jpg", category: "Celebrations", span: "col-span-1" },
  { id: 7, src: "/images/gallery/IMG_3701.JPG.jpeg", category: "Crafting", span: "row-span-2 col-span-2" },
  { id: 8, src: "/images/gallery/IMG_3696.JPG.jpeg", category: "Daily Life", span: "col-span-1" },
  { id: 9, src: "/images/gallery/IMG_3698.JPG.jpeg", category: "Crafting", span: "col-span-1" },
  { id: 10, src: "/images/gallery/IMG_3700.JPG.jpeg", category: "Farm Life", span: "col-span-2 row-span-2" },
  { id: 11, src: "/images/gallery/IMG_3703.JPG.jpeg", category: "Daily Life", span: "col-span-1 row-span-2" },
  { id: 12, src: "/images/gallery/IMG_3705.JPG.jpeg", category: "Crafting", span: "col-span-1" },
];

const bentoSpans = [
  'row-span-2 col-span-2',
  'col-span-1',
  'col-span-1',
  'col-span-2',
  'col-span-1',
  'col-span-1',
];

const galleryCategories = ['All', 'Farm Life', 'Crafting', 'Celebrations', 'Daily Life'];

const Community = () => {
  const [activeTab, setActiveTab] = useState('directory');
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [residents, setResidents] = useState([]);
  const [galleryItems, setGalleryItems] = useState(localGalleryFallback);
  const [galleryCategory, setGalleryCategory] = useState('All');

  useEffect(() => {
    const loadCommunityData = async () => {
      try {
        const [resResult, galResult] = await Promise.allSettled([
          api.get('/residents?limit=20'),
          api.get('/gallery?limit=30'),
        ]);

        if (resResult.status === 'fulfilled' && resResult.value.data?.success) {
          setResidents(resResult.value.data.data || []);
        }

        if (
          galResult.status === 'fulfilled' &&
          galResult.value.data?.success &&
          galResult.value.data.data?.length > 0
        ) {
          const remoteItems = galResult.value.data.data.map((item, idx) => ({
            id: item._id,
            src: item.imageUrl,
            caption: item.caption,
            category: item.category,
            span: bentoSpans[idx % bentoSpans.length],
          }));
          setGalleryItems([...localGalleryFallback, ...remoteItems]);
        }
      } catch {
        // Keep local fallback assets if offline
      }
    };

    loadCommunityData();
  }, []);

  const visibleGallery =
    galleryCategory === 'All'
      ? galleryItems
      : galleryItems.filter((img) => img.category === galleryCategory);

  return (
    <div className="pt-24 pb-20 min-h-screen bg-earth-50 transition-colors duration-300">

      <div className="text-center max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <AnimatedContent direction="up">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-earth-900 mb-6">Our Family</h1>
          <p className="text-xl text-earth-600 leading-relaxed">
            Meet the resilient hearts uniting under the AnandVan canopy.
            Every face is a story of triumph, every skill a testament to human potential.
          </p>
        </AnimatedContent>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex justify-center">
        <div className="bg-earth-200/50 p-1 rounded-full inline-flex">
          <button
            onClick={() => setActiveTab('directory')}
            className={`px-8 py-3 rounded-full font-bold text-sm transition-all ${activeTab === 'directory'
                ? 'bg-white text-nature-700 shadow-md transform scale-105'
                : 'text-earth-600 hover:text-earth-900'
              }`}
          >
            Resident Stories
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`px-8 py-3 rounded-full font-bold text-sm transition-all ${activeTab === 'gallery'
                ? 'bg-white text-nature-700 shadow-md transform scale-105'
                : 'text-earth-600 hover:text-earth-900'
              }`}
          >
            Photo Gallery
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">

          {activeTab === 'directory' && (
            <motion.div
              key="directory"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col gap-24 py-10">
                {residentStories.map((story, idx) => {
                  const isEven = idx % 2 === 0;
                  return (
                    <motion.div
                      key={story.id}
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                      className={`flex flex-col md:flex-row gap-8 lg:gap-16 items-center ${isEven ? '' : 'md:flex-row-reverse'}`}
                    >
                      <div
                        className="w-full md:w-1/2 relative group rounded-3xl overflow-hidden shadow-2xl border-4 border-white/60 cursor-pointer"
                        onClick={() => setSelectedMedia({ type: 'video', ...story })}
                      >
                        <div className="aspect-[4/3] w-full relative">
                          <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                          >
                            <source src={story.src} type="video/mp4" />
                          </video>
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="bg-black/40 backdrop-blur-sm p-4 rounded-full text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300">
                              <Play className="w-10 h-10 md:w-14 md:h-14 fill-current ml-1" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="w-full md:w-1/2 flex flex-col justify-center space-y-8">
                        <div className="space-y-2">
                          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-earth-900">
                            {story.title}
                          </h2>
                          <div className="h-1 w-20 bg-nature-500 rounded-full"></div>
                        </div>

                        <div className="space-y-6">
                          <div className="bg-white/60 p-6 md:p-8 rounded-3xl glass-panel relative overflow-hidden group hover:shadow-lg transition-shadow duration-300">
                            <div className="absolute top-0 left-0 w-1.5 h-full bg-earth-500"></div>
                            <h3 className="text-xl font-bold text-earth-800 flex items-center gap-3 mb-3">
                              <span className="p-2 bg-earth-100 rounded-xl text-earth-600">
                                <Heart className="w-5 h-5" />
                              </span>
                              The Struggle
                            </h3>
                            <p className="text-earth-600 leading-relaxed text-base md:text-lg">
                              {story.struggle}
                            </p>
                          </div>

                          <div className="bg-white/60 p-6 md:p-8 rounded-3xl glass-panel relative overflow-hidden group hover:shadow-lg transition-shadow duration-300">
                            <div className="absolute top-0 left-0 w-1.5 h-full bg-nature-500"></div>
                            <h3 className="text-xl font-bold text-earth-800 flex items-center gap-3 mb-3">
                              <span className="p-2 bg-nature-100 rounded-xl text-nature-600">
                                <Activity className="w-5 h-5" />
                              </span>
                              The Process
                            </h3>
                            <p className="text-earth-600 leading-relaxed text-base md:text-lg">
                              {story.process}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {residents.length > 0 && (
                <div className="mt-20 pt-16 border-t border-earth-200">
                  <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-nature-600 font-bold tracking-widest uppercase text-xs mb-2 inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Master Artisans
                    </span>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-earth-900">
                      Meet Our Resident Makers
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {residents.map((resident) => (
                      <div key={resident._id} className="glass-card bg-white/75 p-6 rounded-2xl flex flex-col">
                        <div className="flex items-center gap-4 mb-4">
                          <img
                            src={resident.photos?.[0] || '/images/gallery/1.jpg'}
                            alt={resident.name}
                            className="w-16 h-16 rounded-full object-cover border-2 border-nature-200"
                          />
                          <div>
                            <h3 className="font-serif text-xl font-bold text-earth-900">{resident.name}</h3>
                            <p className="text-sm font-medium text-nature-700 flex items-center gap-1">
                              <Award className="w-3.5 h-3.5" /> {resident.craftSpecialty}
                            </p>
                            <p className="text-xs text-earth-500">
                              Age {resident.age} · {resident.yearsAtAnandVan} yrs at AnandVan
                            </p>
                          </div>
                        </div>
                        <p className="text-xs font-semibold text-earth-700 bg-earth-100/80 px-3 py-1.5 rounded-lg mb-3">
                          {resident.condition}
                        </p>
                        <p className="text-sm text-earth-600 leading-relaxed flex-grow">
                          {resident.bio}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {galleryCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setGalleryCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                      galleryCategory === cat
                        ? 'bg-nature-600 text-white shadow-sm'
                        : 'bg-white text-earth-600 hover:bg-nature-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
                {visibleGallery.map((img, idx) => (
                  <motion.div
                    key={img.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: Math.min(idx * 0.05, 0.4) }}
                    className={`rounded-2xl overflow-hidden group relative cursor-pointer ${img.span || 'col-span-1'}`}
                    onClick={() => setSelectedMedia({ type: 'image', ...img })}
                  >
                    <img
                      src={img.src}
                      alt={img.caption || 'Gallery'}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-earth-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                      <Heart className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-500 delay-100" />
                      {img.caption && (
                        <p className="text-white text-xs mt-2 line-clamp-2">{img.caption}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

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
                alt={selectedMedia.caption || 'Expanded Frame'}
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
