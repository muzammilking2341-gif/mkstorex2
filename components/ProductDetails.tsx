import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Truck, ShieldCheck, Minus, Plus, ExternalLink, AlertTriangle, PlayCircle, Heart, Share2, ArrowRight, RotateCcw, MessageSquare, Send } from 'lucide-react';
import { Product, Review } from '../types';
import { MOCK_REVIEWS, PLACEHOLDER_IMAGE } from '../constants';
import { storageService } from '../services/storageService';
import { useCurrency } from '../services/currencyService';
import ProductCard from './ProductCard';

interface ProductDetailsProps {
  onAddToCart: (product: Product) => void;
  showToast?: (message: string, type: 'success' | 'error' | 'info') => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ onAddToCart, showToast }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const [product, setProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  
  // Review Form State
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [newReview, setNewReview] = useState({ name: '', comment: '', rating: 5 });

  useEffect(() => {
    const allProducts = storageService.getProducts();
    const found = allProducts.find(p => p.id === Number(id)) || storageService.getFlashSales().find(p => p.id === Number(id));
    
    if (found) {
       setProduct(found);
       setActiveImage(found.image);

       // Find related products (same category, exclude current)
       const related = allProducts
          .filter(p => p.category === found.category && p.id !== found.id)
          .slice(0, 5);
       setRelatedProducts(related);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col animate-fade-in dark:text-white">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Product Not Found</h2>
        <button onClick={() => navigate('/')} className="mt-4 text-brand-orange underline">Go Home</button>
      </div>
    );
  }
  
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;
  
  const currentStock = product.stockQuantity ?? 100;
  const isOutOfStock = currentStock <= 0;
  
  // Gallery Logic
  const gallery = product.images && product.images.length > 0 ? product.images : [product.image];

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    if (product.affiliateLink) {
      window.open(product.affiliateLink, '_blank');
    } else {
      // FIX: Object literal may only specify known properties, and 'quantity' does not exist in type 'Product'. Cast to Product to bypass the strict type check, as the receiving function is designed to handle this property.
      onAddToCart({ ...product, quantity } as Product);
      navigate('/'); 
    }
  };

  const handleAddToCart = () => {
     if(!isOutOfStock) {
        // FIX: Object literal may only specify known properties, and 'quantity' does not exist in type 'Product'. Cast to Product to bypass the strict type check, as the receiving function is designed to handle this property.
        onAddToCart({ ...product, quantity } as Product);
     }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    if(showToast) showToast('Link copied to clipboard!', 'info');
    else alert('Link copied!');
  };

  const handleWishlist = () => {
     if(showToast) showToast('Added to Wishlist', 'success');
  };

  const increaseQty = () => {
    if (quantity < currentStock) {
      setQuantity(quantity + 1);
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;

    const reviewToAdd: Review = {
      id: Date.now().toString(),
      user: newReview.name,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0]
    };

    setReviews(prev => [reviewToAdd, ...prev]);
    setNewReview({ name: '', comment: '', rating: 5 });
    if(showToast) showToast('Review submitted successfully!', 'success');
  };

  const averageRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length) || product.rating;

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex items-center gap-2 animate-slide-up">
        <span className="cursor-pointer hover:text-brand-orange transition-colors" onClick={() => navigate('/')}>Home</span>
        <span>/</span>
        <span className="cursor-pointer hover:text-brand-orange transition-colors" onClick={() => navigate(`/category/${product.category}`)}>{product.category}</span>
        <span>/</span>
        <span className="text-gray-800 dark:text-gray-200 font-medium truncate max-w-[200px]">{product.title}</span>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 md:p-8 animate-slide-up delay-100 transition-colors duration-300">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left: Image Gallery */}
          <div className="md:col-span-5">
            <div className="aspect-square bg-gray-50 dark:bg-gray-700 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-600 mb-4 relative group">
              <img 
                 src={activeImage || product.image} 
                 alt={product.title} 
                 onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMAGE; }}
                 className={`w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal transition-transform duration-700 group-hover:scale-105 ${isOutOfStock ? 'grayscale opacity-75' : ''}`} 
              />
              {isOutOfStock && (
                 <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
                    <span className="bg-red-500 text-white font-bold px-4 py-2 rounded shadow-lg uppercase tracking-widest text-lg transform -rotate-12 border-2 border-white">
                       Out of Stock
                    </span>
                 </div>
              )}
              {/* Share/Wishlist Overlay */}
              <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button onClick={handleWishlist} className="bg-white dark:bg-gray-700 p-2 rounded-full shadow-md hover:bg-red-50 dark:hover:bg-red-900 text-gray-400 hover:text-red-500"><Heart size={20}/></button>
                 <button onClick={handleShare} className="bg-white dark:bg-gray-700 p-2 rounded-full shadow-md hover:bg-blue-50 dark:hover:bg-blue-900 text-gray-400 hover:text-blue-500"><Share2 size={20}/></button>
              </div>
            </div>
            
            {/* Gallery Thumbnails */}
            <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
              {gallery.map((img, i) => (
                <div 
                   key={i} 
                   className={`w-20 h-20 flex-shrink-0 rounded-lg border-2 cursor-pointer p-1 transition-all hover:-translate-y-1 ${activeImage === img ? 'border-brand-orange ring-2 ring-brand-orange/20' : 'border-gray-100 dark:border-gray-600 hover:border-brand-orange/50'}`}
                   onClick={() => setActiveImage(img)}
                >
                  <img 
                    src={img} 
                    alt="thumb" 
                    onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMAGE; }}
                    className={`w-full h-full object-cover rounded-md ${isOutOfStock ? 'grayscale' : ''}`} 
                  />
                </div>
              ))}
            </div>

            {/* Video Preview if Available */}
            {product.videoUrl && (
               <div className="mt-6 border-t dark:border-gray-700 pt-4">
                  <p className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2"><PlayCircle size={16} /> Product Video</p>
                  <div className="rounded-xl overflow-hidden shadow-lg">
                    <video controls className="w-full bg-black max-h-[250px]">
                       <source src={product.videoUrl} type="video/mp4" />
                       Your browser does not support the video tag.
                    </video>
                  </div>
               </div>
            )}
          </div>

          {/* Middle: Details */}
          <div className="md:col-span-4 space-y-6">
            <div>
               <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white leading-tight mb-2">{product.title}</h1>
               <div className="flex items-center gap-4">
                 <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/30 px-2 py-1 rounded-md border border-yellow-100 dark:border-yellow-800">
                    <div className="flex text-yellow-400">
                      <Star size={14} className="fill-current" />
                    </div>
                    <span className="text-xs font-bold text-gray-700 dark:text-gray-300 ml-1">{averageRating.toFixed(1)}</span>
                 </div>
                 <span className="text-sm text-gray-400">|</span>
                 <span className="text-sm text-brand-blue dark:text-blue-400 font-medium">{reviews.length} Reviews</span>
                 {product.sold && product.sold > 0 && (
                    <>
                      <span className="text-sm text-gray-400">|</span>
                      <span className="text-sm text-green-600 dark:text-green-400 font-medium">{product.sold} Sold</span>
                    </>
                 )}
               </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-xl border border-gray-100 dark:border-gray-600">
              <div className="flex items-baseline gap-3">
                 <div className="text-4xl font-bold text-brand-orange">{formatPrice(product.price)}</div>
                 {product.originalPrice && (
                   <div className="text-lg text-gray-400 line-through">{formatPrice(product.originalPrice)}</div>
                 )}
              </div>
              {product.originalPrice && (
                 <div className="inline-block bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-300 text-xs font-bold px-2 py-0.5 rounded mt-2">
                    Save {discountPercent}%
                 </div>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 block">Quantity</span>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border-2 border-gray-200 dark:border-gray-600 rounded-lg opacity-100 disabled:opacity-50">
                    <button 
                      className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 active:bg-gray-200 transition-colors disabled:opacity-50 rounded-l-md"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={isOutOfStock}
                    >
                      <Minus size={16} />
                    </button>
                    <span className="px-4 font-bold text-gray-800 dark:text-white">{quantity}</span>
                     <button 
                      className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 active:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed rounded-r-md"
                      onClick={increaseQty}
                      disabled={isOutOfStock || quantity >= currentStock}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  {isOutOfStock ? (
                     <span className="text-sm text-red-500 font-bold flex items-center gap-1 bg-red-50 dark:bg-red-900/30 px-3 py-1 rounded-full"><AlertTriangle size={14} /> Sold Out</span>
                  ) : (
                     <div className="flex flex-col">
                       <span className="text-sm text-green-600 dark:text-green-400 font-medium">In Stock</span>
                       {currentStock < 10 && <span className="text-xs text-brand-orange font-bold animate-pulse">Only {currentStock} left!</span>}
                     </div>
                  )}
                </div>
              </div>

              <div className="flex gap-4 pt-2">
                <button 
                  className={`flex-1 border-2 border-brand-blue dark:border-blue-500 text-brand-blue dark:text-blue-400 py-3.5 rounded-xl font-bold transition-all hover:bg-blue-50 dark:hover:bg-blue-900/30 active:scale-95 ${isOutOfStock ? 'opacity-50 cursor-not-allowed' : ''}`}
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                >
                  Add to Cart
                </button>
                <button 
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  className={`flex-1 py-3.5 rounded-xl font-bold transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg ${isOutOfStock ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed shadow-none' : 'bg-brand-orange text-white hover:bg-orange-600 hover:shadow-xl hover:-translate-y-1'}`}
                >
                  {product.affiliateLink ? (
                    <>Buy Now <ExternalLink size={18} /></>
                  ) : 'Buy Now'}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Delivery & Service */}
          <div className="md:col-span-3 bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm h-fit space-y-6 text-sm animate-slide-up delay-200">
            <div>
               <h4 className="font-bold text-gray-800 dark:text-white mb-3 border-b dark:border-gray-700 pb-2">Delivery Options</h4>
               <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5"><Truck size={18} className="text-brand-orange" /></div>
                    <div>
                      <p className="font-medium text-gray-800 dark:text-gray-200">Standard Delivery</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">3 - 5 days</p>
                      <p className="text-xs font-bold text-gray-800 dark:text-gray-200 mt-1">{formatPrice(4.00)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5"><RotateCcw size={18} className="text-brand-orange" /></div>
                    <div>
                      <p className="font-medium text-gray-800 dark:text-gray-200">Cash on Delivery</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Available</p>
                    </div>
                  </div>
               </div>
            </div>

            <div>
               <h4 className="font-bold text-gray-800 dark:text-white mb-3 border-b dark:border-gray-700 pb-2">Service</h4>
               <div className="flex items-start gap-3">
                 <div className="mt-0.5"><ShieldCheck size={18} className="text-green-600 dark:text-green-400" /></div>
                 <div>
                   <p className="font-medium text-gray-800 dark:text-gray-200">7 Days Return</p>
                   <p className="text-xs text-gray-500 dark:text-gray-400">Change of mind is not applicable</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Description Section */}
      <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden animate-slide-up delay-200">
         <div className="p-6 md:p-8">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
               Product Description
            </h3>
            <div className="prose max-w-none text-sm text-gray-700 dark:text-gray-300 leading-relaxed animate-fade-in">
               <p className="whitespace-pre-line">{product.description}</p>
            </div>
         </div>
      </div>

      {/* Ratings & Reviews Section */}
      <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden animate-slide-up delay-300">
        <div className="p-6 md:p-8">
           <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
              Ratings & Reviews <span className="text-sm font-normal text-gray-500 dark:text-gray-400">({reviews.length})</span>
           </h3>

           {/* Review Summary */}
           <div className="flex items-center gap-6 mb-8 p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="text-center px-4 border-r dark:border-gray-600">
                 <div className="text-4xl font-black text-gray-800 dark:text-white">{averageRating.toFixed(1)}</div>
                 <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">out of 5.0</div>
              </div>
              <div className="flex-1">
                 <div className="flex gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                       <Star key={i} size={20} className={i < Math.round(averageRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300 dark:text-gray-600"} />
                    ))}
                 </div>
                 <p className="text-sm text-gray-600 dark:text-gray-300">Based on {reviews.length} user reviews</p>
              </div>
           </div>

           <div className="grid md:grid-cols-2 gap-12">
              {/* Write Review Form */}
              <div className="bg-gray-50 dark:bg-gray-700/30 p-6 rounded-xl border border-gray-100 dark:border-gray-700 h-fit">
                  <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                     <MessageSquare size={18} className="text-brand-orange" /> Write a Review
                  </h4>
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                     <div>
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">Your Rating</label>
                        <div className="flex gap-2">
                           {[1, 2, 3, 4, 5].map(star => (
                              <button 
                                 key={star} 
                                 type="button"
                                 onClick={() => setNewReview({...newReview, rating: star})}
                                 className="focus:outline-none hover:scale-110 transition-transform"
                              >
                                 <Star size={24} className={star <= newReview.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300 dark:text-gray-600"} />
                              </button>
                           ))}
                        </div>
                     </div>
                     <input 
                        type="text" 
                        placeholder="Your Name" 
                        required
                        className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-brand-orange dark:text-white transition-colors"
                        value={newReview.name}
                        onChange={e => setNewReview({...newReview, name: e.target.value})}
                     />
                     <textarea 
                        placeholder="Share your thoughts about this product..."
                        required
                        rows={3}
                        className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-brand-orange dark:text-white resize-none transition-colors"
                        value={newReview.comment}
                        onChange={e => setNewReview({...newReview, comment: e.target.value})}
                     ></textarea>
                     <button type="submit" className="w-full bg-brand-orange text-white px-6 py-3 rounded-lg font-bold text-sm hover:bg-orange-600 transition-all shadow-md flex items-center justify-center gap-2 active:scale-95">
                        <Send size={16} /> Submit Review
                     </button>
                  </form>
              </div>

              {/* Reviews List */}
              <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                 {reviews.length > 0 ? reviews.map((review, idx) => (
                   <div key={review.id} className="border-b border-gray-100 dark:border-gray-700 pb-6 last:border-0 animate-slide-up" style={{ animationDelay: `${idx * 100}ms` }}>
                      <div className="flex justify-between items-start">
                         <div className="flex gap-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 font-bold border border-gray-200 dark:border-gray-500 shadow-sm">
                               {review.user.charAt(0)}
                            </div>
                            <div>
                               <p className="text-sm font-bold text-gray-800 dark:text-gray-200">{review.user}</p>
                               <div className="flex text-yellow-400 text-xs my-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={12} className={i < review.rating ? "fill-current" : "text-gray-300 dark:text-gray-600 fill-current"} />
                                  ))}
                               </div>
                               <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg rounded-tl-none inline-block border border-gray-100 dark:border-gray-700/50">{review.comment}</p>
                            </div>
                         </div>
                         {/* FIX: `review.date` is a string, so it should not be called as a function. */}
                         <span className="text-xs text-gray-400 font-medium whitespace-nowrap ml-2">{review.date}</span>
                      </div>
                   </div>
                 )) : (
                    <div className="text-center text-gray-500 dark:text-gray-400 py-10">
                       <p>No reviews yet. Be the first to review!</p>
                    </div>
                 )}
              </div>
           </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
         <div className="mt-12 animate-slide-up delay-300">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
               You May Also Like <ArrowRight size={20} className="text-brand-orange" />
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
               {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
               ))}
            </div>
         </div>
      )}
    </div>
  );
};

export default ProductDetails;