import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import BorderGlow from '../ui/BorderGlow';

const ProductCard = ({ product }) => {
  return (
    <BorderGlow className="h-full">
      <div className="p-4 bg-white/70 dark:bg-nature-900/70 transition-colors duration-300 h-full flex flex-col relative group">
        
        {/* Category Badge */}
        <div className="absolute top-6 left-6 z-10">
          <span className="px-3 py-1 bg-white/80 dark:bg-nature-800/80 backdrop-blur-md text-nature-800 dark:text-nature-100 text-xs font-bold rounded-full shadow-sm transition-colors duration-300">
            {product.category}
          </span>
        </div>

        {/* Image Container */}
        <div className="w-full aspect-square rounded-xl overflow-hidden mb-4 relative">
          <img 
            src={product.images[0]} 
            alt={product.title} 
            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
          />
          
          {/* Quick Add Overlay */}
          <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button className="w-full py-3 bg-nature-600/90 backdrop-blur-md text-white font-medium rounded-xl flexitems-center justify-center gap-2 hover:bg-nature-700 transition">
              <ShoppingCart className="w-4 h-4" /> Add to Cart
            </button>
          </div>
        </div>
        
        {/* Product Details */}
        <div className="flex-grow flex flex-col justify-between">
          <div>
            <Link to={`/shop/${product._id}`}>
              <h3 className="font-serif font-bold text-lg text-earth-900 dark:text-nature-50 group-hover:text-nature-600 dark:group-hover:text-nature-400 transition-colors">
                {product.title}
              </h3>
            </Link>
            <p className="text-sm text-earth-600 dark:text-nature-400 font-medium mt-1 transition-colors duration-300">
              By {product.maker?.name || 'AnandVan Artisan'}
            </p>
          </div>
          <p className="font-bold text-xl text-nature-800 dark:text-nature-200 mt-4 transition-colors duration-300">₹{product.price}</p>
        </div>
      </div>
    </BorderGlow>
  );
};

export default ProductCard;
