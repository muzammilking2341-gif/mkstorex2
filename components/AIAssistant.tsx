import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Loader2, ShoppingBag, Gift, Truck, HelpCircle, ChevronRight, RefreshCw } from 'lucide-react';
import { ChatMessage, ChatSender, Product } from '../types';
import { sendMessageToGemini, resetChatSession } from '../services/geminiService';
import { PLACEHOLDER_IMAGE } from '../constants';

interface AIAssistantProps {
  onProductClick: (id: number) => void;
  products: Product[];
}

const QUICK_ACTIONS = [
  { label: "⚡ Best Sellers", query: "Show me your best selling products" },
  { label: "🎁 Gift Ideas", query: "I need a gift for a friend under $50" },
  { label: "🚚 Track Order", query: "How do I track my order?" },
  { label: "❓ Return Policy", query: "What is your return policy?" },
];

const AIAssistant: React.FC<AIAssistantProps> = ({ onProductClick, products }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      sender: ChatSender.BOT,
      text: "👋 Hi there! I'm your MK Store X assistant. I can help you find products, check policies, or find the perfect gift. How can I help today?"
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestedAction, setSuggestedAction] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [messages, isOpen]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || inputText.trim();
    if (!textToSend || isLoading) return;

    // User Message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: ChatSender.USER,
      text: textToSend
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setSuggestedAction(null); // Clear previous suggestions
    setIsLoading(true);

    // AI Response
    const response = await sendMessageToGemini(textToSend);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: ChatSender.BOT,
      text: response.message,
      relatedProductIds: response.recommendedProductIds
    };

    setMessages(prev => [...prev, botMsg]);
    setSuggestedAction(response.suggestedFollowUp || null);
    setIsLoading(false);
  };

  const handleReset = () => {
    resetChatSession();
    setMessages([{
      id: Date.now().toString(),
      sender: ChatSender.BOT,
      text: "Chat cleared! 🧹 How can I help you start fresh?"
    }]);
    setSuggestedAction(null);
  };

  const getProductPreview = (id: number) => {
    const product = products.find(p => p.id === id);
    if (!product) return null;
    return (
      <div 
        key={id} 
        className="flex items-center gap-3 bg-white dark:bg-gray-700 p-2.5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-600 mt-2 cursor-pointer hover:bg-orange-50 dark:hover:bg-gray-600 hover:border-brand-orange/30 transition-all group"
        onClick={() => onProductClick(id)}
      >
        <img 
          src={product.image} 
          alt={product.title} 
          onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMAGE; }}
          className="w-12 h-12 object-cover rounded-lg bg-gray-100" 
        />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold truncate text-gray-800 dark:text-gray-200 group-hover:text-brand-orange transition-colors">{product.title}</p>
          <div className="flex justify-between items-center mt-0.5">
             <p className="text-xs text-brand-orange font-bold">${product.price}</p>
             <span className="text-[10px] text-gray-400 flex items-center gap-0.5">View <ChevronRight size={10}/></span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 bg-brand-blue text-white p-3.5 md:p-4 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-110 flex items-center gap-2 group ${isOpen ? 'hidden' : 'flex'}`}
      >
        <div className="relative">
          <Sparkles size={24} className="text-yellow-300 animate-pulse" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-orange"></span>
          </span>
        </div>
        <span className="font-bold hidden md:inline group-hover:tracking-wide transition-all">Ask AI</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 z-50 w-[95vw] md:w-[400px] h-[600px] max-h-[80vh] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 dark:border-gray-700 animate-pop-in ring-1 ring-black/5">
          
          {/* Header */}
          <div className="bg-white dark:bg-gray-800 p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-blue to-indigo-600 flex items-center justify-center text-white shadow-md">
                <Sparkles size={20} className="text-yellow-300" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 dark:text-white text-sm">Shopping Assistant</h3>
                <p className="text-xs text-green-500 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Online
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={handleReset} className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors" title="Clear Chat">
                <RefreshCw size={16} />
              </button>
              <button onClick={() => setIsOpen(false)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-gray-900 space-y-6 scroll-smooth">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex flex-col animate-slide-up ${msg.sender === ChatSender.USER ? 'items-end' : 'items-start'}`}
              >
                <div 
                  className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.sender === ChatSender.USER 
                      ? 'bg-brand-orange text-white rounded-br-none' 
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-gray-100 dark:border-gray-700 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
                
                {/* Product Suggestions in Chat */}
                {msg.sender === ChatSender.BOT && msg.relatedProductIds && msg.relatedProductIds.length > 0 && (
                   <div className="mt-2 w-[85%] space-y-2">
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider ml-1">Recommendations</p>
                     {msg.relatedProductIds.map(id => getProductPreview(id))}
                   </div>
                )}
                
                {/* Timestamp/Status */}
                <span className="text-[10px] text-gray-400 mt-1 px-1">
                  {msg.sender === ChatSender.BOT ? 'AI Assistant' : 'You'}
                </span>
              </div>
            ))}
            
            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex items-start animate-fade-in">
                <div className="bg-white dark:bg-gray-800 px-4 py-3 rounded-2xl rounded-bl-none shadow-sm border border-gray-100 dark:border-gray-700 flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-0"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-300"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions / Suggestions */}
          {!isLoading && (
            <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900 flex gap-2 overflow-x-auto no-scrollbar">
               {suggestedAction ? (
                  <button 
                    onClick={() => handleSend(suggestedAction)}
                    className="flex-shrink-0 bg-brand-blue/10 text-brand-blue dark:text-blue-300 text-xs px-3 py-1.5 rounded-full border border-brand-blue/20 hover:bg-brand-blue hover:text-white transition-colors whitespace-nowrap animate-pop-in"
                  >
                    ✨ {suggestedAction}
                  </button>
               ) : (
                 QUICK_ACTIONS.map((action, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handleSend(action.query)}
                      className="flex-shrink-0 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 hover:border-brand-orange hover:text-brand-orange transition-colors whitespace-nowrap shadow-sm"
                    >
                      {action.label}
                    </button>
                 ))
               )}
            </div>
          )}

          {/* Input Area */}
          <div className="p-3 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }} 
              className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-full px-2 py-1.5 border border-transparent focus-within:border-brand-orange/50 focus-within:bg-white dark:focus-within:bg-gray-900 transition-all"
            >
              <input 
                ref={inputRef}
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 bg-transparent border-none px-3 py-1.5 text-sm focus:ring-0 outline-none dark:text-white dark:placeholder-gray-400"
              />
              <button 
                type="submit" 
                disabled={!inputText.trim() || isLoading}
                className={`p-2 rounded-full transition-all ${
                   !inputText.trim() || isLoading 
                   ? 'bg-gray-300 dark:bg-gray-600 text-gray-500' 
                   : 'bg-brand-orange text-white shadow-md hover:bg-orange-600 hover:scale-105 active:scale-95'
                }`}
              >
                {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;