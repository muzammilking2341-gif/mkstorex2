import React from 'react';
import { X, Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';
import { PLACEHOLDER_IMAGE } from '../constants';
import { useCurrency } from '../services/currencyService';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  onCheckout: (items: CartItem[]) => void;
  showToast?: (message: string, type: 'success' | 'error' | 'info') => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemove, onCheckout, showToast }) => {
  const { formatPrice } = useCurrency();
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    // Removed browser confirm alert for smoother UX with Toasts (handled in App.tsx)
    onCheckout(items);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-fade-in" onClick={onClose}></div>
      
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white dark:bg-gray-800 shadow-2xl flex flex-col h-full transform transition-transform animate-slide-in-right transition-colors duration-300">
          
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-6 border-b border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 z-10">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
               <ShoppingBag className="text-brand-orange"/> Shopping Cart ({items.length})
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:rotate-90 transition-all p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
              <X size={24} />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50 dark:bg-gray-900/50">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 dark:text-gray-400 animate-fade-in">
                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-6 text-4xl shadow-sm">🛒</div>
                <p className="text-lg font-medium text-gray-700 dark:text-gray-300">Your cart is empty.</p>
                <p className="text-sm text-gray-400 mt-1">Looks like you haven't added anything yet.</p>
                <button onClick={onClose} className="mt-8 bg-brand-orange text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-orange-600 transition-all hover:shadow-xl active:scale-95">Start Shopping</button>
              </div>
            ) : (
              items.map((item, index) => (
                <div 
                  key={item.id} 
                  className="flex gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 animate-slide-up transition-colors"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMAGE; }}
                      className="h-full w-full object-cover mix-blend-multiply dark:mix-blend-normal" 
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex justify-between text-base font-bold text-gray-800 dark:text-white">
                        <h3 className="line-clamp-1">{item.title}</h3>
                        <p className="ml-4 text-brand-orange">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{item.category}</p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700">
                        <button 
                          className="px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-500 dark:text-gray-300 active:bg-gray-200 rounded-l-lg transition-colors"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-2 text-sm font-bold text-gray-800 dark:text-white min-w-[24px] text-center">{item.quantity}</span>
                        <button 
                          className="px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-500 dark:text-gray-300 active:bg-gray-200 rounded-r-lg transition-colors"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button 
                        type="button" 
                        className="text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 p-1.5 rounded-lg transition-colors"
                        onClick={() => onRemove(item.id)}
                        title="Remove Item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-gray-200 dark:border-gray-700 px-6 py-6 bg-white dark:bg-gray-800 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20">
              <div className="flex justify-between text-base font-bold text-gray-900 dark:text-white mb-2">
                <p>Subtotal</p>
                <p className="text-xl text-brand-orange">{formatPrice(subtotal)}</p>
              </div>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400 mb-6">Shipping and taxes calculated at checkout.</p>
              <button
                onClick={handleCheckout}
                className="w-full flex items-center justify-center rounded-xl border border-transparent bg-brand-orange px-6 py-4 text-base font-bold text-white shadow-lg hover:bg-orange-600 active:scale-95 transition-all hover:shadow-xl"
              >
                Checkout Now
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Cart;