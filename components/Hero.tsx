import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { storageService } from '../services/storageService';
import { Banner } from '../types';
import { FULL_CATEGORIES } from '../constants';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [banners, setBanners] = useState<Banner[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setBanners(storageService.getBanners());
  }, []);

  useEffect(() => {
    if (banners.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  if (banners.length === 0) return null;

  return (
    <div className="container mx-auto px-4 pt-4 pb-2 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Category Sidebar */}
        <div className="hidden lg:block lg:col-span-1 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-3">
          <ul className="space-y-1">
            {FULL_CATEGORIES.slice(0, 10).map((cat) => (
              <li key={cat.id}>
                <button 
                  onClick={() => navigate(`/category/${cat.name}`)}
                  className="w-full flex items-center justify-between text-left px-3 py-2 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-brand-orange transition-all text-xs font-medium group"
                >
                  <div className="flex items-center gap-3">
                    <cat.icon size={16} strokeWidth={1.5} className="text-slate-400 group-hover:text-brand-orange transition-colors" />
                    <span>{cat.name}</span>
                  </div>
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
            ))}
             <li>
                <button className="w-full flex items-center justify-between text-left px-3 py-2 rounded-md text-brand-orange font-bold hover:bg-slate-100 dark:hover:bg-slate-700 transition-all text-xs group">
                  <span>View All Categories</span>
                  <ChevronRight size={14} />
                </button>
              </li>
          </ul>
        </div>
        
        {/* Main Banner Slider */}
        <div className="col-span-1 lg:col-span-3 h-[250px] sm:h-[300px] md:h-[calc(100%-0px)] bg-slate-200 rounded-lg overflow-hidden relative shadow-sm group animate-slide-up delay-100">
           {banners.map((banner, index) => (
             <div 
                key={banner.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
             >
                <img 
                  src={banner.image} 
                  alt={banner.title} 
                  className="w-full h-full object-cover transform transition-transform duration-[6000ms] ease-linear group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                
                {index === currentSlide && (
                  <div className="absolute inset-0 flex flex-col justify-end items-start px-6 py-6 md:px-10 md:py-10 text-white">
                    <div className="animate-slide-up max-w-lg">
                      <span className="bg-brand-orange text-white text-[10px] md:text-xs font-bold px-2 py-1 rounded mb-2 md:mb-3 shadow-sm inline-block uppercase tracking-wider">
                        {banner.tag}
                      </span>
                      <h2 className="text-2xl md:text-4xl font-bold mb-2 md:mb-3 drop-shadow-lg tracking-tight leading-tight whitespace-pre-line">
                        {banner.title}
                      </h2>
                      <p className="text-xs md:text-base mb-4 md:mb-6 drop-shadow opacity-90 line-clamp-2 font-light">
                        {banner.subtitle}
                      </p>
                      <button className="bg-white text-slate-800 px-5 py-2 md:px-6 md:py-2.5 rounded-full shadow-lg font-bold hover:bg-slate-200 transition-all hover:shadow-xl hover:-translate-y-0.5 text-xs md:text-sm active:scale-95">
                        Shop Now
                      </button>
                    </div>
                  </div>
                )}
             </div>
           ))}
           
           <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
              {banners.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 md:h-2 rounded-full transition-all duration-300 shadow-sm ${idx === currentSlide ? 'bg-brand-orange w-6 md:w-8' : 'bg-white/60 w-1.5 md:w-2 hover:bg-white'}`}
                />
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;