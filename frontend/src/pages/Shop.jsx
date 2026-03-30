import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import ProductCard from '../components/common/ProductCard';
import AnimatedList from '../components/ui/AnimatedList';

// Placeholder data - replace with API fetch later
const mockProducts = [
  {
    _id: '1',
    title: "Handwoven Cotton Saree",
    price: 3500,
    images: ["https://images.unsplash.com/photo-1610030469983-98e550d615ef?q=80&w=800"],
    category: "Clothing",
    maker: { name: "AnandVan Weavers" }
  },
  {
    _id: '2',
    title: "Khadi Cotton Kurta",
    price: 1800,
    images: ["https://images.unsplash.com/photo-1596455607563-ad6193f76b19?q=80&w=800"],
    category: "Clothing",
    maker: { name: "AnandVan Weavers" }
  },
  {
    _id: '3',
    title: "Indigo Handloom Dupatta",
    price: 950,
    images: ["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800"],
    category: "Clothing",
    maker: { name: "AnandVan Weavers" }
  },
  {
    _id: '4',
    title: "Organic Cotton Stole",
    price: 750,
    images: ["https://images.unsplash.com/photo-1584305574637-23dc0189aebd?q=80&w=800"],
    category: "Accessories",
    maker: { name: "AnandVan Weavers" }
  },
  {
    _id: '5',
    title: "Woven Cotton Bedcover",
    price: 2400,
    images: ["https://images.unsplash.com/photo-1590235317765-620251fbac73?q=80&w=800"],
    category: "Home",
    maker: { name: "AnandVan Weavers" }
  },
  {
    _id: '6',
    title: "Artisan Cotton Bag",
    price: 650,
    images: ["https://images.unsplash.com/photo-1597404294360-feeeda0aa431?q=80&w=800"],
    category: "Accessories",
    maker: { name: "AnandVan Weavers" }
  }
];

const categories = ["All", "Clothing", "Food", "Home", "Accessories"];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = mockProducts.filter(p => {
    const matchCategory = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="pt-24 pb-20 min-h-screen bg-earth-50 dark:bg-nature-900 transition-colors duration-300">
      
      {/* Header Banner */}
      <div className="bg-nature-900 dark:bg-nature-950 text-white py-16 px-4 relative overflow-hidden mb-12 transition-colors duration-300">
        <div className="absolute inset-0 opacity-20 dark:opacity-10 bg-[url('https://images.unsplash.com/photo-1469504512102-900f29606341?q=80&w=2000')] bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="font-serif font-bold text-4xl md:text-6xl mb-4 tracking-tight">Artisan Shop</h1>
          <p className="text-xl text-earth-200 max-w-2xl mx-auto">
            Every piece tells a story of an unbroken spirit. Shop our premium, handcrafted, and organic goods.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 glass-panel p-4 md:px-8 md:py-6">
          
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full whitespace-nowrap transition-all font-medium ${
                  activeCategory === cat 
                    ? 'bg-nature-600 dark:bg-nature-500 text-white shadow-md transform -translate-y-0.5' 
                    : 'bg-white dark:bg-nature-800 text-earth-600 dark:text-nature-300 hover:bg-nature-50 dark:hover:bg-nature-700 border border-transparent dark:border-nature-700/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex w-full md:w-auto gap-4">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-earth-400 dark:text-nature-400" />
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full bg-white dark:bg-nature-800 border border-earth-200 dark:border-nature-700 text-earth-900 dark:text-earth-100 placeholder:text-earth-400 dark:placeholder:text-nature-500 focus:outline-none focus:ring-2 focus:ring-nature-500 focus:border-transparent transition-all"
              />
            </div>
            <button className="p-3 bg-white dark:bg-nature-800 rounded-full border border-earth-200 dark:border-nature-700 text-earth-600 dark:text-nature-300 hover:bg-earth-100 dark:hover:bg-nature-700 transition-colors flex items-center justify-center flex-shrink-0">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <AnimatedList 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            items={filteredProducts}
            renderItem={(product) => <ProductCard product={product} />}
          />
        ) : (
          <div className="text-center py-20 bg-white dark:bg-nature-800/80 rounded-3xl glass-panel transition-colors duration-300">
            <h3 className="text-2xl font-serif text-earth-800 dark:text-nature-100 mb-2">No products found</h3>
            <p className="text-earth-500 dark:text-nature-400">Try adjusting your filters or search query.</p>
            <button 
              onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}
              className="mt-6 btn-outline"
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Shop;
