import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import AIAssistant from './components/AIAssistant';
import Home from './components/Home';
import ProductDetails from './components/ProductDetails';
import CategoryPage from './components/CategoryPage';
import Login from './components/Login';
import { 
  HelpCenter, HowToBuy, Returns, ContactUs, 
  AboutUs, Careers, Terms, Privacy, 
  Profile, Wishlist, Notifications,
  MyOrders, AddressBook, EditProfile
} from './components/ContentPages';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminProducts from './components/admin/AdminProducts';
import AdminFlashSales from './components/admin/AdminFlashSales';
import AdminBanners from './components/admin/AdminBanners';
import AdminUsers from './components/admin/AdminUsers';
import AdminHelpers from './components/admin/AdminHelpers';
import AdminOutOfStock from './components/admin/AdminOutOfStock';
import { PRODUCTS } from './constants';
import { CartItem, Product } from './types';
import { storageService } from './services/storageService';
import { HashRouter, Routes, Route, useNavigate, Link, useLocation } from 'react-router-dom';
import { Apple, Play, Facebook, Instagram, CheckCircle, AlertTriangle, Info, X, CloudOff } from 'lucide-react';

// --- Toast Component ---
interface ToastProps {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: (id: number) => void;
}

const Toast: React.FC<ToastProps> = ({ id, message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(id), 3000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  const colors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-slate-800',
  };

  const icons = {
    success: <CheckCircle size={20} />,
    error: <AlertTriangle size={20} />,
    info: <Info size={20} />,
  };

  return (
    <div className={`flex items-center gap-4 px-5 py-3.5 rounded-xl shadow-lg text-white mb-3 min-w-[320px] animate-slide-down ${colors[type]}`}>
      {icons[type]}
      <span className="text-sm font-medium flex-1">{message}</span>
      <button onClick={() => onClose(id)} className="p-1 rounded-full hover:bg-white/10 transition-colors"><X size={16} /></button>
    </div>
  );
};

const AppContent: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toasts, setToasts] = useState<{id: number, message: string, type: 'success'|'error'|'info'}[]>([]);
  const [isOffline, setIsOffline] = useState(false);
  
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark';
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const performSync = async () => {
      const isOnline = await storageService.syncWithFirebase();
      setIsOffline(!isOnline);
    };
    performSync();
  }, []);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const isSpecialPage = location.pathname === '/login' || location.pathname.startsWith('/admin');

  const showToast = (message: string, type: 'success'|'error'|'info' = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + ((product as any).quantity || 1) } : item
        );
      }
      return [...prev, { ...product, quantity: (product as any).quantity || 1 }];
    });
    showToast(`Added ${product.title} to cart`, 'success');
  };

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    showToast('Item removed from cart', 'info');
  };

  const handleCheckout = (items: CartItem[]) => {
    items.forEach(item => storageService.updateStock(item.id, item.quantity));
    setCartItems([]);
    showToast("Order placed successfully! Stock levels updated.", 'success');
    navigate('/');
  };

  const handleProductFocus = (id: number) => {
    navigate(`/product/${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-light dark:bg-slate-900 flex flex-col font-sans transition-colors duration-300">
      
      <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[100] flex flex-col items-center pointer-events-none">
        <div className="pointer-events-auto">
          {toasts.map(t => <Toast key={t.id} {...t} onClose={removeToast} />)}
        </div>
      </div>

      {isOffline && !isSpecialPage && (
        <div className="bg-red-500 text-white text-xs text-center py-1.5 px-4 font-bold flex items-center justify-center gap-2 animate-fade-in z-[51]">
          <CloudOff size={14} />
          <span>Offline Mode: You are viewing local data. Changes may not be saved online.</span>
        </div>
      )}

      {!isSpecialPage && (
        <Navbar 
          cartCount={cartCount} 
          onSearch={setSearchQuery} 
          onOpenCart={() => setIsCartOpen(true)}
          isDarkMode={isDarkMode}
          toggleTheme={toggleTheme}
        />
      )}
      
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} searchQuery={searchQuery} setSearchQuery={setSearchQuery} showToast={showToast} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/product/:id" element={<ProductDetails onAddToCart={addToCart} showToast={showToast} />} />
          <Route path="/category/:categoryName" element={<CategoryPage onAddToCart={addToCart} />} />
          <Route path="/category/:categoryName/:subCategoryName" element={<CategoryPage onAddToCart={addToCart} />} />
          
          <Route path="/help-center" element={<HelpCenter />} />
          <Route path="/how-to-buy" element={<HowToBuy />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/orders" element={<MyOrders />} />
          <Route path="/addresses" element={<AddressBook />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="out-of-stock" element={<AdminOutOfStock />} />
            <Route path="flash-sales" element={<AdminFlashSales />} />
            <Route path="banners" element={<AdminBanners />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="helpers" element={<AdminHelpers />} />
          </Route>
        </Routes>
      </main>

      {!isSpecialPage && (
        <>
          <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cartItems} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} onCheckout={handleCheckout} showToast={showToast} />
          <AIAssistant onProductClick={handleProductFocus} products={PRODUCTS} />
          <footer className="bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-sm mt-auto relative z-10 transition-colors duration-300 border-t border-slate-200 dark:border-slate-700">
             <div className="container mx-auto px-4">
               {/* Main Footer Content */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
                  {/* About Section */}
                  <div>
                     <h4 className="font-bold text-slate-800 dark:text-white text-base mb-4">MK Store X</h4>
                     <p className="text-xs leading-relaxed mb-4">Your one-stop shop for modern electronics, fashion, and home goods. Experience premium quality and exceptional service.</p>
                     <div className="flex gap-3">
                        <a href="https://www.facebook.com/share/1ApSZmH3Ez/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-full flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all"><Facebook size={16} /></a>
                        <a href="https://www.instagram.com/mk.fashion36?igsh=MTFwemgyMTQxZ2lpMw==" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-full flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all"><Instagram size={16} /></a>
                        {/* TikTok Icon Added */}
                        <a href="https://www.tiktok.com/@mk.fashion37?_r=1&_t=ZS-920xpQ3i4LI" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-full flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                            </svg>
                        </a>
                     </div>
                  </div>
                  {/* Quick Links */}
                  <div>
                     <h4 className="font-bold text-slate-800 dark:text-white text-base mb-4">Quick Links</h4>
                     <ul className="space-y-3 text-xs">
                        <li><Link to="/about-us" className="hover:text-brand-orange transition-colors">About Us</Link></li>
                        <li><Link to="/contact-us" className="hover:text-brand-orange transition-colors">Contact Us</Link></li>
                        <li><Link to="/careers" className="hover:text-brand-orange transition-colors">Careers</Link></li>
                        <li><Link to="/terms" className="hover:text-brand-orange transition-colors">Terms & Conditions</Link></li>
                     </ul>
                  </div>
                  {/* Customer Care */}
                  <div>
                     <h4 className="font-bold text-slate-800 dark:text-white text-base mb-4">Customer Care</h4>
                     <ul className="space-y-3 text-xs">
                        <li><Link to="/help-center" className="hover:text-brand-orange transition-colors">Help Center</Link></li>
                        <li><Link to="/how-to-buy" className="hover:text-brand-orange transition-colors">How to Buy</Link></li>
                        <li><Link to="/returns" className="hover:text-brand-orange transition-colors">Returns & Refunds</Link></li>
                        <li><Link to="/privacy" className="hover:text-brand-orange transition-colors">Privacy Policy</Link></li>
                     </ul>
                  </div>
                  {/* Download App */}
                  <div>
                     <h4 className="font-bold text-slate-800 dark:text-white text-base mb-4">Download Our App</h4>
                     <p className="text-xs mb-4">Get exclusive offers and a smoother shopping experience on our mobile app.</p>
                     <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3">
                        <a href="https://sites.google.com/view/mkstorex/home" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-slate-800 dark:bg-black text-white px-3 py-2 rounded-lg hover:bg-black dark:hover:bg-slate-900 transition-all text-left">
                           <Apple size={24} />
                           <div>
                              <p className="text-[9px] opacity-70">Download on the</p>
                              <p className="text-xs font-bold">App Store</p>
                           </div>
                        </a>
                        <a href="https://sites.google.com/view/mkstorex/home" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-slate-800 dark:bg-black text-white px-3 py-2 rounded-lg hover:bg-black dark:hover:bg-slate-900 transition-all text-left">
                           <Play size={20} fill="white"/>
                           <div>
                              <p className="text-[9px] opacity-70">GET IT ON</p>
                              <p className="text-xs font-bold">Google Play</p>
                           </div>
                        </a>
                     </div>
                  </div>
               </div>
               {/* Sub-Footer */}
               <div className="border-t border-slate-200 dark:border-slate-700 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
                 <div className="text-xs text-slate-500 dark:text-slate-400 text-center md:text-left">
                   &copy; {new Date().getFullYear()} MK Store X E-commerce. All rights reserved.
                 </div>
                 <div className="flex gap-4">
                    <img src="https://img.alicdn.com/tfs/TB1xcMWdEKF3KVjSZFEXXXExFXa-32-32.png" alt="Visa" className="h-6"/>
                    <img src="https://img.alicdn.com/tfs/TB1I_5gdGS55eJjSZFmXXXeMVXa-32-32.png" alt="Mastercard" className="h-6"/>
                 </div>
               </div>
             </div>
          </footer>
        </>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;