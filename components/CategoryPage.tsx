import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FULL_CATEGORIES } from '../constants';
import { storageService } from '../services/storageService';
import ProductCard from './ProductCard';
import { Product } from '../types';

interface CategoryPageProps {
  onAddToCart: (product: Product) => void;
}

const CategoryPage: React.FC<CategoryPageProps> = ({ onAddToCart }) => {
  const { categoryName, subCategoryName } = useParams<{ categoryName: string; subCategoryName?: string }>();
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Fetch products dynamically from storageService to include admin-added items
    const allProducts = storageService.getProducts();
    setProducts(allProducts);
  }, []);

  // Find the category object in FULL_CATEGORIES based on name
  const currentCategory = FULL_CATEGORIES.find(
    c => c.name.toLowerCase() === categoryName?.toLowerCase()
  );

  // Filter products matching this category AND optional subCategory
  const categoryProducts = products.filter(p => {
    const matchCategory = p.category.toLowerCase() === categoryName?.toLowerCase();
    
    if (subCategoryName) {
      // If SubCategory is in URL, filter strictly by it
      return matchCategory && p.subCategory?.toLowerCase() === subCategoryName.toLowerCase();
    }
    
    // Otherwise return all in category
    return matchCategory;
  });

  const decodedName = decodeURIComponent(categoryName || "Category");
  const decodedSubName = subCategoryName ? decodeURIComponent(subCategoryName) : null;

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex items-center gap-2 animate-slide-up">
        <span className="cursor-pointer hover:text-brand-orange transition-colors" onClick={() => navigate('/')}>Home</span>
        <span>/</span>
        <span 
          className={`cursor-pointer hover:text-brand-orange transition-colors ${!decodedSubName ? 'font-bold text-gray-800 dark:text-white' : ''}`}
          onClick={() => navigate(`/category/${categoryName}`)}
        >
          {decodedName}
        </span>
        {decodedSubName && (
          <>
            <span>/</span>
            <span className="font-bold text-gray-800 dark:text-white">{decodedSubName}</span>
          </>
        )}
      </div>

      {/* Category Header with Subcategories */}
      {currentCategory && (
        <div className="mb-10 animate-slide-up delay-100">
           {/* Banner - Now with Icon & Gradient */}
           <div className="relative h-40 md:h-52 rounded-2xl overflow-hidden mb-8 shadow-lg bg-gradient-to-r from-brand-blue to-indigo-600 flex items-center justify-between px-8 md:px-16">
             <div className="z-10 text-white">
                <h1 className="text-3xl md:text-5xl font-bold mb-2 drop-shadow-md tracking-wide">
                  {decodedSubName || currentCategory.name}
                </h1>
                <p className="opacity-80 text-sm md:text-base">
                  {decodedSubName ? `Browse all ${decodedSubName}` : `Explore the best in ${currentCategory.name}`}
                </p>
             </div>
             <div className="z-10 opacity-20 transform rotate-12 scale-150">
                <currentCategory.icon size={200} className="text-white" />
             </div>
             
             {/* Decorative Circles */}
             <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
             <div className="absolute bottom-[-50px] left-[-50px] w-40 h-40 bg-brand-orange opacity-10 rounded-full blur-2xl"></div>
           </div>

           {/* Subcategories */}
           <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors duration-300">
             <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-6 border-b dark:border-gray-700 pb-2">
               {decodedSubName ? 'Related Departments' : 'Shop by Department'}
             </h3>
             <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
               {currentCategory.subCategories.map((sub, idx) => (
                 <div 
                  key={sub.id} 
                  className={`flex flex-col items-center gap-3 group cursor-pointer hover:-translate-y-1 transition-transform ${sub.name.toLowerCase() === subCategoryName?.toLowerCase() ? 'opacity-100' : 'opacity-80 hover:opacity-100'}`}
                  onClick={() => navigate(`/category/${encodeURIComponent(categoryName || '')}/${encodeURIComponent(sub.name)}`)}
                 >
                   <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm group-hover:shadow-md group-hover:scale-110 ${sub.name.toLowerCase() === subCategoryName?.toLowerCase() ? 'bg-brand-orange text-white ring-4 ring-orange-100 dark:ring-orange-900' : 'bg-blue-50/50 dark:bg-gray-700 text-brand-blue dark:text-blue-300 group-hover:bg-brand-orange group-hover:text-white'}`}>
                     <sub.icon size={32} className="transform transition-transform duration-300 group-hover:rotate-6" />
                   </div>
                   <span className={`text-xs text-center font-medium transition-colors ${sub.name.toLowerCase() === subCategoryName?.toLowerCase() ? 'text-brand-orange font-bold' : 'text-gray-600 dark:text-gray-300 group-hover:text-brand-orange'}`}>
                     {sub.name}
                   </span>
                 </div>
               ))}
             </div>
           </div>
        </div>
      )}

      {/* Products Grid */}
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 border-l-4 border-brand-orange pl-3">
        {decodedSubName ? `${decodedSubName} Products` : 'All Products'}
      </h3>
      
      {categoryProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 animate-slide-up delay-200">
          {categoryProducts.map((product, idx) => (
            <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                <ProductCard product={product} onAddToCart={onAddToCart} />
            </div>
          ))}
        </div>
      ) : (
         <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="inline-block p-4 bg-gray-50 dark:bg-gray-700 rounded-full mb-4">
               {currentCategory ? <currentCategory.icon size={48} className="text-gray-300 dark:text-gray-500" /> : null}
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-lg">No products found in this section yet.</p>
            {subCategoryName && (
              <button onClick={() => navigate(`/category/${categoryName}`)} className="mt-4 text-brand-orange font-medium hover:underline">
                 View all {decodedName}
              </button>
            )}
         </div>
      )}
    </div>
  );
};

export default CategoryPage;