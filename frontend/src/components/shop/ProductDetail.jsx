import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Heart, ShieldCheck, Leaf } from 'lucide-react';
import AnimatedContent from '../ui/AnimatedContent';
import { useCart } from '../../context/CartContext';

// Placeholder data - replace with API fetch later
const mockProducts = {
  '1': {
    _id: '1',
    name: "Handwoven Cotton Saree",
    price: 3500,
    description: "Experience the sheer elegance of our authentic, handwoven cotton saree. Each thread is carefully spun by our master artisans at AnandVan, using traditional wooden looms. The fabric breathes with the rhythm of nature, making it perfect for Indian summers. Every purchase directly empowers the weaver.",
    images: [
      "/images/shop/saree.jpg",
      "https://images.unsplash.com/photo-1583391733959-1f4862590494?q=80&w=1200"
    ],
    category: "Clothing",
    stock: 5,
    features: [
      "100% Organic Cotton",
      "Natural Dyes",
      "Comes with unstitched blouse piece"
    ]
  }
};

const ProductDetail = () => {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  
  const product = mockProducts[id] || mockProducts['1']; // fallback for now

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Breadcrumb */}
      <Link to="/shop" className="inline-flex items-center text-earth-500 hover:text-nature-600 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        
        {/* Left: Image Gallery */}
        <AnimatedContent direction="right" className="space-y-4">
          <div className="aspect-[4/5] md:aspect-square w-full rounded-2xl overflow-hidden glass-panel p-2">
            <motion.img 
              key={activeImage}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              src={product.images[activeImage]} 
              alt={product.name}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                    activeImage === idx ? 'border-nature-500 opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </AnimatedContent>

        {/* Right: Product Info */}
        <AnimatedContent direction="left" className="flex flex-col justify-center">
          <div className="mb-2">
            <span className="px-3 py-1 bg-nature-100 text-nature-800 text-xs font-bold rounded-full">
              {product.category}
            </span>
          </div>
          
          <h1 className="heading-section text-4xl mb-6">{product.name}</h1>
          
          <p className="text-3xl font-bold text-earth-900 mb-8">₹{product.price}</p>
          
          <p className="text-earth-700 leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="space-y-4 mb-10">
            {product.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 text-earth-700">
                <Leaf className="w-5 h-5 text-nature-500 flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 mb-8 pt-8 border-t border-earth-200">
            <div className="flex items-center border border-earth-300 rounded-full bg-white h-14 px-2 w-full sm:w-auto">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center text-earth-600 hover:text-nature-600 hover:bg-earth-100 rounded-full transition-colors"
              >
                -
              </button>
              <span className="w-12 text-center font-bold text-earth-900">{quantity}</span>
              <button 
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="w-10 h-10 flex items-center justify-center text-earth-600 hover:text-nature-600 hover:bg-earth-100 rounded-full transition-colors"
              >
                +
              </button>
            </div>
            
            <button 
              onClick={() => addToCart({ id: product._id, title: product.name, price: product.price, image: product.images[0] }, quantity)}
              className="btn-primary flex-1 h-14 flex items-center justify-center gap-3 text-lg w-full"
            >
              <ShoppingCart className="w-5 h-5" /> Add to Cart
            </button>
            
            <button className="w-14 h-14 rounded-full border border-earth-300 flex items-center justify-center text-earth-500 hover:text-red-500 hover:border-red-500 transition-colors flex-shrink-0">
              <Heart className="w-6 h-6" />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-4 mt-8 bg-earth-100/50 p-6 rounded-2xl glass-panel border-none">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-nature-600" />
              <span className="text-sm font-medium text-earth-800">100% Authentic<br/>Handmade</span>
            </div>
            <div className="flex items-center gap-3">
              <Heart className="w-6 h-6 text-nature-600" />
              <span className="text-sm font-medium text-earth-800">Support goes direct<br/>to artisan</span>
            </div>
          </div>

        </AnimatedContent>

      </div>
    </div>
  );
};

export default ProductDetail;
