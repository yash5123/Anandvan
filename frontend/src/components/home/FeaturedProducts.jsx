import React from 'react';
import { Link } from 'react-router-dom';
import AnimatedContent from '../ui/AnimatedContent';
import BorderGlow from '../ui/BorderGlow';
import { useProducts } from '../../hooks/useProducts';

const FeaturedProducts = () => {
  const { products, loading } = useProducts({ featured: true });
  const displayProducts = products.slice(0, 4);

  return (
    <section className="py-24 bg-earth-50 relative overflow-hidden products-section">
      <div className="absolute top-0 right-0 w-64 h-64 bg-nature-200 rounded-full blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <AnimatedContent direction="left">
            <h2 className="heading-section text-earth-800">Featured Creations</h2>
            <p className="text-earth-600 mt-4 max-w-xl text-lg">
              Explore our most popular handmade goods. Every purchase directly empowers the artisan who created it.
            </p>
          </AnimatedContent>
          <AnimatedContent direction="right" delay={0.2} className="mt-6 md:mt-0">
            <Link to="/shop" className="btn-outline view-all-btn">
              View All Products
            </Link>
          </AnimatedContent>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="p-4 bg-white/70 rounded-2xl border border-earth-100 animate-pulse space-y-4">
                <div className="w-full h-64 bg-earth-200/70 rounded-xl" />
                <div className="h-5 bg-earth-200/70 rounded w-3/4" />
                <div className="h-6 bg-earth-200/60 rounded w-1/3" />
                <div className="h-10 bg-earth-200/70 rounded-xl" />
              </div>
            ))}
          </div>
        ) : displayProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayProducts.map((product, idx) => (
              <AnimatedContent key={product._id} direction="up" delay={idx * 0.1}>
                <BorderGlow className="h-full">
                  <div className="p-4 bg-white/70 h-full flex flex-col">
                    <div className="w-full h-64 rounded-xl overflow-hidden mb-4 group">
                      <img 
                        src={product.images?.[0] || '/images/shop/saree.jpg'} 
                        alt={product.name} 
                        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex-grow flex flex-col justify-between mt-4 space-y-3">
                      <div>
                        <h3 className="font-serif font-bold text-lg text-earth-800">{product.name}</h3>
                        {product.madeBy?.name && (
                          <p className="text-xs text-earth-500 mt-1">By {product.madeBy.name}</p>
                        )}
                      </div>
                      <p className="font-bold text-xl text-nature-900 border-t border-earth-100 pt-4">₹{product.price?.toLocaleString('en-IN')}</p>
                    </div>
                    <Link 
                      to={`/product/${product.slug || product._id}`} 
                      className="w-full py-3 mt-6 text-center rounded-xl bg-earth-100 text-earth-800 font-medium hover:bg-earth-200 transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </BorderGlow>
              </AnimatedContent>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white/60 rounded-2xl border border-earth-200">
            <p className="text-earth-600 mb-4">Explore all handcrafted creations in our shop.</p>
            <Link to="/shop" className="btn-primary inline-block">Browse Shop</Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
