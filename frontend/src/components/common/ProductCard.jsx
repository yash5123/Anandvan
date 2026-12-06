import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import toast from 'react-hot-toast';
import BorderGlow from '../ui/BorderGlow';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const OBJECT_ID_RE = /^[a-f\d]{24}$/i;

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user, isAuthenticated, toggleWishlist, loginWithGoogle } = useAuth();

  const productName = product.name || product.title || 'Artisan Craft';
  const imageUrl = product.images?.[0] || '/images/shop/saree.jpg';
  const makerName = product.madeBy?.name || product.maker?.name;
  const outOfStock = typeof product.stock === 'number' && product.stock <= 0;
  const isWishlisted = (user?.wishlist || []).includes(product._id);

  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!OBJECT_ID_RE.test(product._id || '')) return;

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
    <BorderGlow className="h-full">
      <div className="p-4 bg-white/70 transition-colors duration-300 h-full flex flex-col relative group">
        
        <div className="absolute top-6 left-6 right-6 z-10 flex items-center justify-between pointer-events-none">
          <span className="px-3 py-1 bg-white/85 backdrop-blur-md text-nature-800 text-xs font-bold rounded-full shadow-sm">
            {product.category}
          </span>
          {OBJECT_ID_RE.test(product._id || '') && (
            <button
              type="button"
              onClick={handleWishlist}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`pointer-events-auto p-2 rounded-full backdrop-blur-md shadow-sm transition-colors ${
                isWishlisted
                  ? 'bg-red-500 text-white'
                  : 'bg-white/85 text-earth-500 hover:text-red-500'
              }`}
            >
              <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>

        <Link to={`/product/${product.slug || product._id}`} className="w-full aspect-square rounded-xl overflow-hidden mb-4 relative block">
          <img 
            src={imageUrl} 
            alt={productName} 
            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
          />
          {outOfStock && (
            <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
              <span className="px-3 py-1 bg-white/90 text-earth-900 text-xs font-bold rounded-full uppercase tracking-wider">
                Sold Out
              </span>
            </div>
          )}
        </Link>
        
        <div className="flex-grow flex flex-col justify-between">
          <div>
            <Link to={`/product/${product.slug || product._id}`}>
              <h3 className="font-serif font-bold text-lg text-earth-900 group-hover:text-nature-600 transition-colors">
                {productName}
              </h3>
            </Link>
            {makerName && (
              <p className="text-xs text-earth-500 mt-1">Crafted by {makerName}</p>
            )}
          </div>
          <div className="mt-4 space-y-4">
            <div className="flex items-center justify-between">
              <p className="font-bold text-xl text-nature-800">₹{product.price?.toLocaleString('en-IN')}</p>
              {product.fabric && (
                <span className="text-xs text-earth-500">{product.fabric}</span>
              )}
            </div>
            <button 
              disabled={outOfStock}
              onClick={() => addToCart({ id: product._id, title: productName, price: product.price, image: imageUrl })}
              className="w-full py-2.5 bg-nature-600 text-white font-medium rounded-xl flex items-center justify-center gap-2 hover:bg-nature-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-4 h-4" /> {outOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </BorderGlow>
  );
};

export default ProductCard;
