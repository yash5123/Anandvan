import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedContent from '../ui/AnimatedContent';
import BorderGlow from '../ui/BorderGlow';
import { default as ProductCard } from '../common/ProductCard'; // We'll create this later

const FeaturedProducts = () => {
  // Placeholder data until API integration
  const products = [
    {
      _id: '1',
      name: "Handwoven Cotton Saree",
      price: 1500,
      images: ["https://images.unsplash.com/photo-1610030469983-98e550d615ef?q=80&w=800&auto=format&fit=crop"],
      category: "Clothing",
      maker: { name: "Sunita" }
    },
    {
      _id: '2',
      name: "Organic Honey 500g",
      price: 450,
      images: ["https://images.unsplash.com/photo-1587049352847-4d4b12b14185?q=80&w=800&auto=format&fit=crop"],
      category: "Food",
      maker: { name: "Raju" }
    },
    {
      _id: '3',
      name: "Handcrafted Bamboo Basket",
      price: 850,
      images: ["https://images.unsplash.com/photo-1599813580459-3fb76f18dd1b?q=80&w=800&auto=format&fit=crop"],
      category: "Home",
      maker: { name: "Ramesh" }
    }
  ];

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <AnimatedContent key={product._id} direction="up" delay={idx * 0.1}>
              <BorderGlow className="h-full">
                <div className="p-4 bg-white/70 h-full flex flex-col">
                  <div className="w-full h-64 rounded-xl overflow-hidden mb-4 group">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-grow flex items-start justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-lg text-earth-800">{product.name}</h3>
                      <p className="text-sm text-nature-600 font-medium">By {product.maker.name}</p>
                    </div>
                    <p className="font-bold text-lg text-earth-900">₹{product.price}</p>
                  </div>
                  <Link 
                    to={`/product/${product._id}`} 
                    className="w-full py-3 mt-6 text-center rounded-xl bg-earth-100 text-earth-800 font-medium hover:bg-earth-200 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </BorderGlow>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
