import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Heart, ShieldCheck, Leaf, User, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import AnimatedContent from '../ui/AnimatedContent';
import ProductCard from '../common/ProductCard';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useProduct } from '../../hooks/useProducts';

const ProductDetail = () => {
  const { id } = useParams();
  const { product, loading, error } = useProduct(id);
  const [viewState, setViewState] = useState({ id, activeImage: 0, quantity: 1 });
  const { addToCart } = useCart();
  const { user, isAuthenticated, toggleWishlist, loginWithGoogle } = useAuth();

  const activeImage = viewState.id === id ? viewState.activeImage : 0;
  const quantity = viewState.id === id ? viewState.quantity : 1;
  const setActiveImage = (idx) => setViewState({ id, activeImage: idx, quantity });
  const setQuantity = (qty) => setViewState({ id, activeImage, quantity: qty });

  if (loading) {
    return (
      <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-square bg-earth-200/70 rounded-2xl" />
          <div className="space-y-5 py-6">
            <div className="h-6 bg-earth-200/70 rounded w-1/4" />
            <div className="h-10 bg-earth-200/70 rounded w-3/4" />
            <div className="h-8 bg-earth-200/70 rounded w-1/3" />
            <div className="h-24 bg-earth-200/60 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="pt-32 pb-20 max-w-2xl mx-auto px-4 text-center">
        <AlertCircle className="w-14 h-14 text-red-500 mx-auto mb-4" />
        <h1 className="font-serif text-3xl font-bold text-earth-900 mb-3">Product Not Found</h1>
        <p className="text-earth-600 mb-8">{error || 'This handcrafted item is currently unavailable.'}</p>
        <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>
      </div>
    );
  }

  const images = product.images?.length ? product.images : ['/images/shop/saree.jpg'];
  const maxStock = Math.max(0, product.stock ?? 1);
  const outOfStock = maxStock <= 0;
  const isWishlisted = (user?.wishlist || []).includes(product._id);

  const handleWishlist = async () => {
    if (!isAuthenticated) {
      toast((t) => (
        <div className="flex flex-col gap-2">
          <span className="font-medium">Sign in with Google to save favorites</span>
          <button
            onClick={() => {
              toast.dismiss(t.id);
              loginWithGoogle();
            }}
            className="bg-nature-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium w-full hover:bg-nature-700 transition-colors"
          >
            Login with Google
          </button>
        </div>
      ), { duration: 4000, icon: '💚' });
      return;
    }

    const res = await toggleWishlist(product._id);
    if (res.success) {
      toast.success(res.message);
    } else {
      toast.error(res.error || 'Could not update wishlist');
    }
  };

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <Link to="/shop" className="inline-flex items-center text-earth-500 hover:text-nature-600 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        
        <AnimatedContent direction="right" className="space-y-4">
          <div className="aspect-[4/5] md:aspect-square w-full rounded-2xl overflow-hidden glass-panel p-2">
            <motion.img 
              key={activeImage}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              src={images[activeImage]} 
              alt={product.name}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {images.map((img, idx) => (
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

        <AnimatedContent direction="left" className="flex flex-col justify-center">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-nature-100 text-nature-800 text-xs font-bold rounded-full">
              {product.category}
            </span>
            <span className={`px-3 py-1 text-xs font-bold rounded-full ${
              outOfStock ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
            }`}>
              {outOfStock ? 'Out of Stock' : `${maxStock} in stock`}
            </span>
          </div>
          
          <h1 className="heading-section text-4xl mb-4">{product.name}</h1>
          
          <p className="text-3xl font-bold text-earth-900 mb-6">₹{product.price?.toLocaleString('en-IN')}</p>
          
          <p className="text-earth-700 leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="space-y-3 mb-8 text-sm">
            {product.fabric && (
              <div className="flex items-center gap-3 text-earth-700">
                <Leaf className="w-5 h-5 text-nature-500 flex-shrink-0" />
                <span><strong>Fabric / Material:</strong> {product.fabric}</span>
              </div>
            )}
            {product.colors?.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-earth-700 mr-1">Colors:</span>
                {product.colors.map((c) => (
                  <span key={c} className="px-2.5 py-0.5 rounded-full bg-earth-100 text-earth-700 text-xs font-medium">{c}</span>
                ))}
              </div>
            )}
            {product.sizes?.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-earth-700 mr-1">Sizes:</span>
                {product.sizes.map((s) => (
                  <span key={s} className="px-2.5 py-0.5 rounded-full border border-earth-200 text-earth-700 text-xs font-medium">{s}</span>
                ))}
              </div>
            )}
          </div>

          {product.madeBy && (
            <div className="mb-8 p-4 rounded-2xl bg-white/70 border border-earth-200 flex items-center gap-4">
              {product.madeBy.photos?.[0] ? (
                <img src={product.madeBy.photos[0]} alt={product.madeBy.name} className="w-12 h-12 rounded-full object-cover" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-nature-100 flex items-center justify-center text-nature-700">
                  <User className="w-6 h-6" />
                </div>
              )}
              <div>
                <p className="text-xs uppercase tracking-wider text-nature-600 font-bold">Crafted By</p>
                <p className="font-serif font-bold text-earth-900">{product.madeBy.name}</p>
                {product.madeBy.craftSpecialty && (
                  <p className="text-xs text-earth-600">{product.madeBy.craftSpecialty}</p>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-6 mb-8 pt-6 border-t border-earth-200">
            <div className="flex items-center border border-earth-300 rounded-full bg-white h-14 px-2 w-full sm:w-auto">
              <button 
                disabled={outOfStock}
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center text-earth-600 hover:text-nature-600 hover:bg-earth-100 rounded-full transition-colors disabled:opacity-40"
              >
                -
              </button>
              <span className="w-12 text-center font-bold text-earth-900">{quantity}</span>
              <button 
                disabled={outOfStock}
                onClick={() => setQuantity(Math.min(maxStock, quantity + 1))}
                className="w-10 h-10 flex items-center justify-center text-earth-600 hover:text-nature-600 hover:bg-earth-100 rounded-full transition-colors disabled:opacity-40"
              >
                +
              </button>
            </div>
            
            <button 
              disabled={outOfStock}
              onClick={() => addToCart({ id: product._id, title: product.name, price: product.price, image: images[0] }, quantity)}
              className="btn-primary flex-1 h-14 flex items-center justify-center gap-3 text-lg w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-5 h-5" /> {outOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
            
            <button
              type="button"
              onClick={handleWishlist}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`w-14 h-14 rounded-full border flex items-center justify-center transition-colors flex-shrink-0 ${
                isWishlisted
                  ? 'border-red-500 bg-red-50 text-red-500'
                  : 'border-earth-300 text-earth-500 hover:text-red-500 hover:border-red-500'
              }`}
            >
              <Heart className="w-6 h-6" fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4 bg-earth-100/50 p-6 rounded-2xl glass-panel border-none">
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

      {product.related?.length > 0 && (
        <div className="mt-20 pt-12 border-t border-earth-200">
          <h2 className="font-serif text-3xl font-bold text-earth-900 mb-8">More From This Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {product.related.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
