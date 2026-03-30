import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import BorderGlow from '../ui/BorderGlow';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  return (
    <BorderGlow className="h-full">
      <div className="p-4 bg-white/70 dark:bg-nature-900/70 transition-colors duration-300 h-full flex flex-col relative group">
        
        {/* Category Badge */}
        <div className="absolute top-6 left-6 z-10">
          <span className="px-3 py-1 bg-white/80 dark:bg-nature-800/80 backdrop-blur-md text-nature-800 dark:text-nature-100 text-xs font-bold rounded-full shadow-sm transition-colors duration-300">
            {product.category}
          </span>
        </div>

        <div className="w-full aspect-square rounded-xl overflow-hidden mb-4 relative">
          <img 
            src={product.images[0]} 
            alt={product.title} 
            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        
        {/* Product Details */}
        <div className="flex-grow flex flex-col justify-between">
          <div>
            <Link to={`/shop/${product._id}`}>
              <h3 className="font-serif font-bold text-lg text-earth-900 dark:text-nature-50 group-hover:text-nature-600 dark:group-hover:text-nature-400 transition-colors">
                {product.title}
              </h3>
            </Link>
          </div>
          <div className="mt-4 space-y-4">
            <p className="font-bold text-xl text-nature-800 dark:text-nature-200 transition-colors duration-300">₹{product.price}</p>
            <button 
              onClick={() => addToCart({ id: product._id, title: product.title, price: product.price, image: product.images[0] })}
              className="w-full py-2.5 bg-nature-600 text-white font-medium rounded-xl flex items-center justify-center gap-2 hover:bg-nature-700 transition"
            >
              <ShoppingCart className="w-4 h-4" /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </BorderGlow>
  );
};

export default ProductCard;
