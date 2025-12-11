import React, { useMemo, useState, useEffect, useRef } from 'react';
import Hero from './Hero';
import ProductCard from './ProductCard';
import { FULL_CATEGORIES } from '../constants';
import { storageService } from '../services/storageService';
import { Product, FlashSaleItem } from '../types';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Truck, ShieldCheck, Headphones, RotateCcw } from 'lucide-react';
import { useCurrency } from '../services/currencyService';

interface HomeProps {
  addToCart: (product: Product) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  showToast?: (message: string, type: 'success' | 'error' | 'info') => void;
}

const Home: React.FC<HomeProps> = ({ addToCart, searchQuery, setSearchQuery, showToast }) => {
  const [timeLeft, setTimeLeft] = useState(36000); 
  const [products, setProducts] = useState<Product[]>([]);
  const [flashSales, setFlashSales] = useState<FlashSaleItem[]>([]);
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Load dynamic products and flash sales
    const loadData = () => {
      setProducts(storageService.getProducts());
      setFlashSales(storageService.getFlashSales());
    };
    
    loadData();
    
    // Check periodically for updates
    const interval = setInterval(loadData, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 36000);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let animationFrameId: number;
    const autoScroll = () => {
      if (scrollRef.current && !isHovered) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 1) {
          scrollRef.current.scrollLeft = 0;
        } else {
          scrollRef.current.scrollLeft += 1;
        }
      }
      animationFrameId = requestAnimationFrame(autoScroll);
    };
    animationFrameId = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return (
      <div className="flex gap-1.5 text-white font-bold text-xs md:text-sm items-center">
        <span className="bg-brand-orange px-2 py-1.5 rounded-md min-w-[28px] text-center shadow-inner">{h.toString().padStart(2, '0')}</span> <span className="text-gray-400">:</span>
        <span className="bg-brand-orange px-2 py-1.5 rounded-md min-w-[28px] text-center shadow-inner">{m.toString().padStart(2, '0')}</span> <span className="text-gray-400">:</span>
        <span className="bg-brand-orange px-2 py-1.5 rounded-md min-w-[28px] text-center shadow-inner">{s.toString().padStart(2, '0')}</span>
      </div>
    );
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [searchQuery, products]);

  const displayedCategories = [...FULL_CATEGORIES, ...FULL_CATEGORIES];

  return (
    <div className="space-y-6 md:space-y-8 pb-12 animate-fade-in">

      {!searchQuery && <Hero />}

      {/* Service Guarantees Section */}
      {!searchQuery && (
         <div className="container mx-auto px-4 -mt-2 md:-mt-4 relative z-10">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 p-4 md:p-6 grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-up transition-colors duration-300">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-brand-blue dark:text-blue-400">
                     <Truck size={20} />
                  </div>
                  <div>
                     <h4 className="text-xs md:text-sm font-bold text-gray-800 dark:text-gray-200">Free Shipping</h4>
                     <p className="text-xs text-gray-500 dark:text-gray-400">On orders over $50</p>
                  </div>
               </div>
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                     <ShieldCheck size={20} />
                  </div>
                  <div>
                     <h4 className="text-xs md:text-sm font-bold text-gray-800 dark:text-gray-200">Secure Payment</h4>
                     <p className="text-xs text-gray-500 dark:text-gray-400">100% protected</p>
                  </div>
               </div>
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/30 flex items-center justify-center text-brand-orange">
                     <Headphones size={20} />
                  </div>
                  <div>
                     <h4 className="text-xs md:text-sm font-bold text-gray-800 dark:text-gray-200">24/7 Support</h4>
                     <p className="text-xs text-gray-500 dark:text-gray-400">Ready to help</p>
                  </div>
               </div>
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                     <RotateCcw size={20} />
                  </div>
                  <div>
                     <h4 className="text-xs md:text-sm font-bold text-gray-800 dark:text-gray-200">30 Day Return</h4>
                     <p className="text-xs text-gray-500 dark:text-gray-400">Money back guarantee</p>
                  </div>
               </div>
            </div>
         </div>
      )}

      {/* Categories Slider */}
      {!searchQuery && (
        <div className="animate-slide-up delay-100 relative group py-4"
             onMouseEnter={() => setIsHovered(true)}
             onMouseLeave={() => setIsHovered(false)}
        >
           <div className="container mx-auto px-4 mb-4 flex items-center justify-between">
              <h3 className="text-lg md:text-xl font-bold text-gray-800 dark:text-white border-l-4 border-brand-orange pl-3">Shop by Category</h3>
           </div>
           
           <div className="relative bg-white dark:bg-gray-800 py-8 shadow-sm border-y border-gray-100 dark:border-gray-700 transition-colors duration-300">
             <button 
               onClick={() => scroll('left')}
               className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 dark:bg-gray-700/90 p-3 rounded-full shadow-lg border border-gray-100 dark:border-gray-600 text-gray-600 dark:text-gray-200 hover:text-brand-orange hover:scale-110 transition-all opacity-0 group-hover:opacity-100 duration-300 backdrop-blur-sm"
             >
               <ChevronLeft size={24} />
             </button>

             <div 
               ref={scrollRef}
               className="flex overflow-x-auto no-scrollbar gap-6 md:gap-10 px-4 md:px-8 scroll-smooth"
               style={{ scrollBehavior: 'auto' }}
             >
                {displayedCategories.map((cat, idx) => (
                  <div 
                    key={`${cat.id}-${idx}`} 
                    className="flex flex-col items-center gap-3 group/item cursor-pointer flex-shrink-0 w-24 md:w-28"
                    onClick={() => navigate(`/category/${cat.name}`)}
                  >
                     <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-gray-50 to-white dark:from-gray-700 dark:to-gray-600 border border-gray-100 dark:border-gray-600 flex items-center justify-center relative transition-all duration-300 transform group-hover/item:-translate-y-2 group-hover/item:scale-110 group-hover/item:shadow-lg group-hover/item:border-brand-orange/30">
                        <cat.icon size={32} strokeWidth={1.5} className="text-gray-500 dark:text-gray-300 group-hover/item:text-brand-orange dark:group-hover/item:text-brand-orange transition-all duration-300 group-hover/item:scale-110 group-hover/item:rotate-6" />
                        <div className="absolute inset-0 rounded-2xl bg-brand-orange/5 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300"></div>
                     </div>
                     <span className="text-[11px] md:text-xs text-center font-medium text-gray-600 dark:text-gray-300 group-hover/item:text-brand-orange group-hover/item:font-bold transition-all duration-300">{cat.name}</span>
                  </div>
                ))}
             </div>

             <button 
               onClick={() => scroll('right')}
               className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 dark:bg-gray-700/90 p-3 rounded-full shadow-lg border border-gray-100 dark:border-gray-600 text-gray-600 dark:text-gray-200 hover:text-brand-orange hover:scale-110 transition-all opacity-0 group-hover:opacity-100 duration-300 backdrop-blur-sm"
             >
               <ChevronRight size={24} />
             </button>
           </div>
        </div>
      )}

      <div className="container mx-auto px-4">
        {/* Flash Sale Section */}
        {!searchQuery && flashSales.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 mb-10 overflow-hidden animate-slide-up delay-200 transition-colors duration-300">
             <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-orange-50/50 via-white to-white dark:from-gray-800 dark:to-gray-800">
                <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-8">
                   <h2 className="text-xl md:text-2xl font-black text-brand-orange italic uppercase tracking-wider flex items-center gap-2">
                      <span className="animate-pulse">⚡</span> Flash Sale
                   </h2>
                   <div className="flex items-center gap-3 text-xs md:text-sm text-gray-500 bg-white dark:bg-gray-700 px-3 py-1.5 rounded-full shadow-sm border border-gray-100 dark:border-gray-600">
                      <span className="font-bold text-gray-400 dark:text-gray-300 uppercase text-[10px] tracking-wide">Ending in</span>
                      {formatTime(timeLeft)}
                   </div>
                </div>
                <button className="text-brand-orange border-2 border-brand-orange px-5 py-1.5 rounded-full text-xs font-bold hover:bg-brand-orange hover:text-white transition-all uppercase tracking-wide active:scale-95">
                  Shop All
                </button>
             </div>
             <div className="p-4 md:p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {flashSales.slice(0, 6).map(product => (
                      <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                    ))}
                </div>
             </div>
          </div>
        )}

        {/* Just For You Section */}
        <div className="animate-slide-up delay-300">
          <div className="flex items-center justify-between mb-6 sticky top-[70px] z-20 bg-[#eff0f5]/90 dark:bg-gray-900/90 backdrop-blur-md py-4 transition-all rounded-b-xl">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white border-l-4 border-brand-orange pl-3">
              {searchQuery ? `Search Results: "${searchQuery}"` : "Just For You"}
            </h2>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
              {filteredProducts.map((product, idx) => (
                <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                  <ProductCard 
                    product={product} 
                    onAddToCart={addToCart} 
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 animate-pop-in">
              <div className="text-6xl mb-4 opacity-20 animate-bounce dark:text-gray-400">🔍</div>
              <h3 className="text-xl font-bold text-gray-600 dark:text-gray-300">No products found</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2">Try adjusting your search terms.</p>
              <button 
                onClick={() => { setSearchQuery(""); }}
                className="mt-6 bg-brand-orange text-white px-8 py-3 rounded-full shadow-lg hover:bg-orange-600 transition-all active:scale-95 text-sm font-bold"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;