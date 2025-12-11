import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { PLACEHOLDER_IMAGE } from '../constants';
import { useCurrency } from '../services/currencyService';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const qty = product.stockQuantity ?? 100;
  const isOutOfStock = qty <= 0;

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    if (!isOutOfStock) {
      onAddToCart(product);
    }
  };

  return (
    <div 
      onClick={handleCardClick}
      className={`bg-white dark:bg-slate-800 rounded-lg shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group overflow-hidden border border-slate-200 dark:border-slate-700 cursor-pointer relative ${isOutOfStock ? 'opacity-70' : ''}`}
    >
      <div className="relative pt-[100%] bg-slate-100 dark:bg-slate-700 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.title} 
          onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMAGE; }}
          className={`absolute top-0 left-0 w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal transition-transform duration-500 group-hover:scale-105 ${isOutOfStock ? 'grayscale' : ''}`}
        />
        {discountPercent > 0 && !isOutOfStock && (
          <span className="absolute top-2 left-2 bg-brand-orange text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md animate-fade-in">
            -{discountPercent}%
          </span>
        )}
        
        {isOutOfStock && (
           <div className="absolute inset-0 bg-black/30 flex items-center justify-center backdrop-blur-[1px]">
              <span className="bg-white/90 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wider border border-slate-200 dark:border-slate-600 shadow-lg">
                Sold Out
              </span>
           </div>
        )}

        {!isOutOfStock && (
           <button 
             onClick={handleAddToCart}
             className="absolute bottom-0 left-0 right-0 bg-brand-blue/90 text-white py-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2 font-bold text-sm backdrop-blur-sm hover:bg-brand-blue"
           >
             <ShoppingCart size={16} /> Add to Cart
           </button>
        )}
      </div>
      
      <div className="p-3 flex flex-col flex-1 bg-white dark:bg-slate-800 z-10 transition-colors">
        <h3 className="text-xs font-medium text-slate-800 dark:text-slate-100 line-clamp-2 leading-snug min-h-[2.25em] group-hover:text-brand-orange transition-colors">
          {product.title}
        </h3>
        
        <div className="mt-auto pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-brand-orange">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-[11px] text-slate-400 dark:text-slate-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          
          <div className="flex items-center justify-between mt-1.5">
            <div className="flex items-center gap-1">
               <div className="flex text-yellow-400">
                 {[...Array(5)].map((_, i) => (
                   <Star key={i} size={12} className={i < Math.floor(product.rating) ? "fill-current" : "text-slate-200 dark:text-slate-600 fill-current"} />
                 ))}
               </div>
               <span className="text-[10px] text-slate-500 dark:text-slate-400">({product.reviews})</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;