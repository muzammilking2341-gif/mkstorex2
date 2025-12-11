import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, Search, Menu, User, X, Heart, Bell, Globe, Moon, Sun } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { storageService } from '../services/storageService';
import { User as UserType } from '../types';
import { useCurrency, currencyService } from '../services/currencyService';
import { CURRENCIES } from '../constants';

interface NavbarProps {
  cartCount: number;
  onSearch: (term: string) => void;
  onOpenCart: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onSearch, onOpenCart, isDarkMode, toggleTheme }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [cartWiggle, setCartWiggle] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const prevCartCount = useRef(cartCount);
  const navigate = useNavigate();
  const { code: currencyCode } = useCurrency();

  useEffect(() => {
    const checkUser = () => {
      setCurrentUser(storageService.getCurrentUser());
    };
    checkUser();
    const interval = setInterval(checkUser, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (cartCount > prevCartCount.current) {
      setCartWiggle(true);
      const timer = setTimeout(() => setCartWiggle(false), 500);
      return () => clearTimeout(timer);
    }
    prevCartCount.current = cartCount;
  }, [cartCount]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
    navigate('/');
  };

  const handleLogout = () => {
    storageService.setCurrentUser(null);
    navigate('/login');
  };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-md py-2' : 'bg-white dark:bg-slate-900 shadow-sm py-4'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <button 
              className="md:hidden p-1 text-slate-600 dark:text-slate-300 active:scale-95 transition-transform"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center gap-3 cursor-pointer select-none group" onClick={() => navigate('/')}>
              {/* Stylish Logo Icon */}
              <div className="w-10 h-10 bg-gradient-to-br from-brand-blue to-indigo-700 rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-2xl border-2 border-white/20">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 20V4L12 14L22 4V20" />
                  </svg>
              </div>
              {/* Text */}
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black text-slate-800 dark:text-white leading-none tracking-tight flex items-center transition-colors">
                  MK Store
                  <span className="text-brand-orange ml-1">X</span>
                </span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-3xl hidden md:flex relative group">
            <input
              type="text"
              placeholder="Search in MK Store X..."
              className="w-full bg-slate-100 dark:bg-slate-800 dark:text-white dark:placeholder-slate-400 border-2 border-transparent rounded-lg py-2.5 px-4 focus:outline-none focus:border-brand-orange/50 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm group-hover:shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="absolute right-1 top-1 bottom-1 bg-brand-orange text-white px-6 rounded-md hover:bg-orange-600 transition-all active:scale-95 flex items-center justify-center shadow-sm">
              <Search size={18} />
            </button>
          </form>

          <div className="flex items-center gap-5">
            <button onClick={toggleTheme} className="hidden md:flex p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-yellow-300 hover:scale-110 transition-transform shadow-sm">
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} className="text-brand-blue" />}
            </button>

            <div className="hidden md:flex items-center relative group">
               <button className="flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-brand-orange transition-colors bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full">
                  <Globe size={14} /> {currencyCode}
               </button>
               <div className="absolute top-full right-0 mt-2 w-32 bg-white dark:bg-slate-800 shadow-xl rounded-lg border border-slate-100 dark:border-slate-700 overflow-hidden hidden group-hover:block animate-fade-in origin-top-right z-50">
                  {CURRENCIES.map(c => (
                     <button key={c.code} onClick={() => currencyService.setCurrency(c.code)} className={`block w-full text-left px-4 py-2 text-xs hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${c.code === currencyCode ? 'font-bold text-brand-orange' : 'text-slate-600 dark:text-slate-300'}`}>
                        {c.code} ({c.symbol})
                     </button>
                  ))}
               </div>
            </div>

            {currentUser ? (
              <div className="hidden md:flex items-center gap-3">
                <div className="flex items-center gap-1 cursor-pointer hover:text-brand-orange transition-colors group" onClick={() => navigate('/profile')}>
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-brand-orange/10 transition-colors">
                     <User size={18} className="text-slate-600 dark:text-slate-300 group-hover:text-brand-orange" />
                  </div>
                  <div className="text-xs">
                    <p className="text-slate-500 dark:text-slate-400">Hi, {currentUser.name}</p>
                    <p className="font-bold text-slate-700 dark:text-slate-200 group-hover:text-brand-orange transition-colors">My Account</p>
                  </div>
                </div>
                <button onClick={handleLogout} className="text-xs text-red-500 hover:underline">Logout</button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-1 cursor-pointer hover:text-brand-orange transition-colors group" onClick={() => navigate('/login')}>
                 <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-brand-orange/10 transition-colors">
                     <User size={18} className="text-slate-600 dark:text-slate-300 group-hover:text-brand-orange" />
                  </div>
                <div className="text-xs">
                  <p className="text-slate-500 dark:text-slate-400">Welcome</p>
                  <p className="font-bold text-slate-700 dark:text-slate-200 group-hover:text-brand-orange transition-colors">Sign In / Register</p>
                </div>
              </div>
            )}
            
            <button className="hidden md:flex text-slate-600 dark:text-slate-300 hover:text-brand-orange transition-all hover:-translate-y-1 relative active:scale-90" onClick={() => navigate('/wishlist')}>
               <Heart size={22} />
            </button>
             <button className="hidden md:flex text-slate-600 dark:text-slate-300 hover:text-brand-orange transition-all hover:-translate-y-1 relative active:scale-90" onClick={() => navigate('/notifications')}>
               <Bell size={22} />
            </button>

            <button className={`relative text-slate-600 dark:text-slate-300 hover:text-brand-orange transition-all hover:scale-105 active:scale-90 ${cartWiggle ? 'animate-wiggle text-brand-orange' : ''}`} onClick={onOpenCart}>
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className={`absolute -top-2 -right-2 bg-brand-orange text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center shadow-sm ${cartWiggle ? 'scale-125' : 'scale-100'} transition-transform`}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="md:hidden mt-3 pb-1 flex gap-2">
          <form onSubmit={handleSearchSubmit} className="relative w-full flex-1">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-slate-100 dark:bg-slate-800 dark:text-white dark:placeholder-slate-400 border border-transparent rounded-lg py-2 px-4 focus:outline-none focus:border-brand-orange text-sm transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
             <button type="submit" className="absolute right-0 top-0 bottom-0 px-3 text-slate-500 dark:text-slate-400">
                <Search size={16} />
              </button>
          </form>
          <button onClick={toggleTheme} className="bg-slate-100 dark:bg-slate-800 rounded-lg p-2 text-slate-600 dark:text-yellow-300">
             {isDarkMode ? <Sun size={18}/> : <Moon size={18}/>}
          </button>
          <select className="bg-slate-100 dark:bg-slate-800 dark:text-slate-300 rounded-lg text-xs font-bold px-2 border-transparent focus:border-brand-orange focus:outline-none" value={currencyCode} onChange={(e) => currencyService.setCurrency(e.target.value)}>
             {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 md:hidden animate-fade-in" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="bg-white dark:bg-slate-900 w-4/5 h-full shadow-2xl p-0 transform transition-transform animate-slide-in-right" onClick={(e) => e.stopPropagation()}>
            <div className="bg-brand-blue p-4 flex justify-between items-center text-white">
              <h2 className="text-lg font-bold">Menu</h2>
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={24} /></button>
            </div>
            <div className="p-4">
               <ul className="space-y-4 text-slate-700 dark:text-slate-300 font-medium">
                <li className="py-2 border-b border-slate-100 dark:border-slate-800 active:bg-slate-50 dark:active:bg-slate-800" onClick={() => {navigate('/'); setIsMobileMenuOpen(false)}}>Home</li>
                {!currentUser ? (
                  <li className="py-2 border-b border-slate-100 dark:border-slate-800 text-brand-orange" onClick={() => {navigate('/login'); setIsMobileMenuOpen(false)}}>Login / Register</li>
                ) : (
                  <>
                    <li className="py-2 border-b border-slate-100 dark:border-slate-800 font-bold">Hi, {currentUser.name}</li>
                    <li className="py-2 border-b border-slate-100 dark:border-slate-800" onClick={handleLogout}>Logout</li>
                  </>
                )}
                <li className="py-2 border-b border-slate-100 dark:border-slate-800" onClick={() => {navigate('/wishlist'); setIsMobileMenuOpen(false)}}>My Wishlist</li>
                <li className="py-2" onClick={() => {navigate('/profile'); setIsMobileMenuOpen(false)}}>Account Settings</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;