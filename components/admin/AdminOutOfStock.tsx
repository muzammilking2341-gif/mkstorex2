import React, { useState, useEffect } from 'react';
import { Edit, Trash2, X, Search, AlertTriangle, RefreshCw, Box } from 'lucide-react';
import { storageService } from '../../services/storageService';
import { Product } from '../../types';
import { PLACEHOLDER_IMAGE } from '../../constants';

const AdminOutOfStock: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [stockInput, setStockInput] = useState<number>(0);

  useEffect(() => {
    // Fetch all products but filter only those with 0 stock
    const allProducts = storageService.getProducts();
    setProducts(allProducts.filter(p => (p.stockQuantity ?? 0) <= 0));
  }, []);

  const refreshList = () => {
    const allProducts = storageService.getProducts();
    setProducts(allProducts.filter(p => (p.stockQuantity ?? 0) <= 0));
  };

  const handleQuickRestock = (product: Product) => {
    if (confirm(`Restock "${product.title}" to 100 units?`)) {
      const updated = {
        ...product,
        stockQuantity: 100,
        stockStatus: 'in_stock' as const
      };
      storageService.saveProduct(updated);
      refreshList();
    }
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      storageService.deleteProduct(id);
      refreshList();
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setStockInput(product.stockQuantity || 0);
    setIsModalOpen(true);
  };

  const handleSaveStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      const updated = {
        ...editingProduct,
        stockQuantity: stockInput,
        stockStatus: stockInput > 0 ? 'in_stock' as const : 'out_of_stock' as const
      };
      storageService.saveProduct(updated);
      setIsModalOpen(false);
      refreshList();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <AlertTriangle className="text-red-500" /> Out of Stock Products
           </h2>
           <p className="text-sm text-gray-500">Manage items that have run out of inventory.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-red-50 border-b border-red-100 text-red-800 font-medium text-xs uppercase">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="p-4 flex items-center gap-3">
                  <div className="relative w-12 h-12">
                     <img src={product.image} className="w-full h-full rounded object-cover bg-gray-100 grayscale" onError={(e) => e.currentTarget.src = PLACEHOLDER_IMAGE} />
                     <div className="absolute inset-0 bg-black/10 rounded"></div>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-800 line-clamp-1 max-w-xs">{product.title}</span>
                    {product.sold > 0 && <span className="text-xs text-gray-400">Sold: {product.sold}</span>}
                  </div>
                </td>
                <td className="p-4 font-bold text-gray-800">${product.price}</td>
                <td className="p-4">
                  <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-bold uppercase">Sold Out</span>
                </td>
                <td className="p-4 text-right flex justify-end gap-2">
                  <button 
                     onClick={() => handleQuickRestock(product)} 
                     className="bg-green-100 text-green-700 hover:bg-green-200 px-3 py-1.5 rounded flex items-center gap-1 text-xs font-bold transition-colors"
                     title="Quick Restock (100)"
                  >
                     <RefreshCw size={14} /> Quick Restock
                  </button>
                  <button onClick={() => handleEdit(product)} className="text-blue-500 hover:bg-blue-50 p-1.5 rounded" title="Edit Stock">
                     <Edit size={16} />
                  </button>
                  <button onClick={() => handleDelete(product.id)} className="text-red-500 hover:bg-red-50 p-1.5 rounded" title="Delete">
                     <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr><td colSpan={4} className="p-12 text-center text-gray-500 flex flex-col items-center justify-center gap-2">
                 <Box size={40} className="text-green-500 opacity-50" />
                 <span>Great job! No out-of-stock items found.</span>
              </td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Stock Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden animate-slide-up">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-lg font-bold">Update Inventory</h3>
              <button onClick={() => setIsModalOpen(false)}><X size={20} className="text-gray-400 hover:text-gray-600" /></button>
            </div>
            <form onSubmit={handleSaveStock} className="p-6 space-y-4">
               <div>
                  <p className="text-sm text-gray-600 mb-2">Updating stock for: <br/><span className="font-bold text-gray-900">{editingProduct?.title}</span></p>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">New Quantity</label>
                  <input 
                     type="number" 
                     min="0" 
                     autoFocus
                     className="w-full border-2 border-brand-orange rounded-lg p-3 text-lg font-bold text-center"
                     value={stockInput}
                     onChange={(e) => setStockInput(Number(e.target.value))}
                  />
               </div>
               <button type="submit" className="w-full bg-brand-orange text-white py-3 rounded-lg font-bold hover:bg-orange-600 shadow-md">
                  Update Stock
               </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOutOfStock;