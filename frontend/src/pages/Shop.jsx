import React, { useState, useEffect } from 'react';
import { Search, AlertCircle, RefreshCw } from 'lucide-react';
import ProductCard from '../components/common/ProductCard';
import { useProducts } from '../hooks/useProducts';

const categories = [
  'All',
  'Sarees',
  'Kurtas & Kurtis',
  'Shawls & Dupattas',
  "Kids' Wear",
  'Accessories',
  'Home',
  'Cloth Painting',
];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchInput), 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const { products, loading, error, refetch } = useProducts({
    category: activeCategory,
    search: debouncedSearch,
  });

  return (
    <div className="pt-24 pb-20 min-h-screen bg-earth-50 transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="relative rounded-3xl overflow-hidden glass-panel shadow-sm border border-earth-200 flex flex-col md:flex-row bg-white/60">
          <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center text-center md:text-left">
            <h1 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl mb-4 tracking-tight text-earth-900">Artisan Shop</h1>
            <p className="text-lg md:text-xl text-earth-600">
              Every piece tells a story of an unbroken spirit. Shop our premium, handcrafted, and organic goods.
            </p>
          </div>
          <div className="md:w-1/2 min-h-[300px] md:min-h-[400px] relative shrink-0">
            <img 
              src="/images/shop/artisans_banner.jpg" 
              alt="AnandVan Artisans" 
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 glass-panel p-4 md:px-8 md:py-6">
          
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full whitespace-nowrap transition-all font-medium text-sm ${
                  activeCategory === cat 
                    ? 'bg-nature-600 text-white shadow-md transform -translate-y-0.5' 
                    : 'bg-white text-earth-600 hover:bg-nature-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex w-full md:w-auto gap-4">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-earth-400" />
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full bg-white border border-earth-200 text-earth-900 placeholder:text-earth-400 focus:outline-none focus:ring-2 focus:ring-nature-500 focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="rounded-2xl bg-white/70 p-4 border border-earth-100 animate-pulse space-y-4">
                <div className="w-full aspect-square bg-earth-200/70 rounded-xl" />
                <div className="h-5 bg-earth-200/70 rounded w-3/4" />
                <div className="h-4 bg-earth-200/60 rounded w-1/2" />
                <div className="h-10 bg-earth-200/70 rounded-xl" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20 bg-white rounded-3xl glass-panel">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
            <h3 className="text-2xl font-serif text-earth-800 mb-2">Unable to load products</h3>
            <p className="text-earth-500 mb-6">{error}</p>
            <button onClick={refetch} className="btn-outline inline-flex items-center gap-2">
              <RefreshCw className="w-4 h-4" /> Retry
            </button>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl glass-panel">
            <h3 className="text-2xl font-serif text-earth-800 mb-2">No products found</h3>
            <p className="text-earth-500">Try adjusting your filters or search query.</p>
            {(activeCategory !== 'All' || searchInput) && (
              <button 
                onClick={() => { setActiveCategory('All'); setSearchInput(''); }}
                className="mt-6 btn-outline"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default Shop;
