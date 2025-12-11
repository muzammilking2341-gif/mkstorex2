import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, Search, Link as LinkIcon, Video, Layers, Box, Upload, Image as ImageIcon, Film } from 'lucide-react';
import { storageService } from '../../services/storageService';
import { Product } from '../../types';
import { FULL_CATEGORIES, PLACEHOLDER_IMAGE } from '../../constants';

const AdminProducts: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState<Partial<Product>>({
    title: '', price: 0, category: 'Electronics', subCategory: '', description: '', 
    image: '', images: [], affiliateLink: '', videoUrl: '', stockQuantity: 100
  });

  useEffect(() => {
    const loadProducts = () => setProducts(storageService.getProducts());
    loadProducts();
    window.addEventListener('storage', loadProducts);
    return () => window.removeEventListener('storage', loadProducts);
  }, []);

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      storageService.deleteProduct(id);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      ...product,
      stockQuantity: product.stockQuantity ?? 100,
      images: product.images && product.images.length > 0 ? product.images : [product.image]
    });
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setFormData({ 
      title: '', price: 0, category: 'Electronics', subCategory: '', description: '', 
      image: '', images: [], rating: 4.5, reviews: 0, affiliateLink: '', videoUrl: '', stockQuantity: 100
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = formData.stockQuantity || 0;
    const mainImage = formData.images && formData.images.length > 0 ? formData.images[0] : (formData.image || PLACEHOLDER_IMAGE);

    const productToSave = {
      ...formData,
      id: editingProduct ? editingProduct.id : Date.now(),
      image: mainImage,
      images: formData.images || [mainImage],
      rating: formData.rating || 0,
      reviews: formData.reviews || 0,
      sold: editingProduct?.sold || 0,
      stockQuantity: qty,
      stockStatus: qty > 0 ? 'in_stock' : 'out_of_stock'
    } as Product;

    storageService.saveProduct(productToSave);
    setIsModalOpen(false);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCategory = e.target.value;
    setFormData({ ...formData, category: newCategory, subCategory: '' });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const promises = files.map((file: File) => new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      }));
      Promise.all(promises).then(base64Images => {
        setFormData(prev => ({ ...prev, images: [...(prev.images || []), ...base64Images], image: prev.image || base64Images[0] }));
      });
    }
  };

  const removeImage = (index: number) => {
    setFormData(prev => {
      const newImages = [...(prev.images || [])];
      newImages.splice(index, 1);
      return { ...prev, images: newImages, image: newImages.length > 0 ? newImages[0] : '' };
    });
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { alert("Video file is too large (Max 10MB)."); return; }
      const reader = new FileReader();
      reader.onloadend = () => setFormData({ ...formData, videoUrl: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const filtered = products.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
  const currentCategoryData = FULL_CATEGORIES.find(c => c.name === formData.category);
  const subCategories = currentCategoryData ? currentCategoryData.subCategories : [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-slate-800">Products</h2>
        <button onClick={handleAddNew} className="bg-brand-orange text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-orange-600 transition-colors shadow-sm font-medium">
          <Plus size={20} /> Add Product
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
        <input type="text" placeholder="Search products..." className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-lg focus:outline-none focus:border-brand-orange transition-colors" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
      </div>

      <div className="bg-white rounded-xl shadow-card border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium text-xs uppercase">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Inventory</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.map(product => (
              <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4 flex items-center gap-4">
                  <img src={product.image} className="w-12 h-12 rounded-lg object-cover bg-slate-100" onError={(e) => e.currentTarget.src = PLACEHOLDER_IMAGE} />
                  <div>
                    <span className="font-bold text-slate-800 line-clamp-1 max-w-xs">{product.title}</span>
                    <span className="text-xs text-slate-500 block">{product.subCategory || 'General'}</span>
                  </div>
                </td>
                <td className="p-4 text-slate-600">{product.category}</td>
                <td className="p-4 font-bold text-slate-800">${product.price}</td>
                <td className="p-4">
                  {(product.stockQuantity ?? 0) > 0 ? (
                    <div className="flex items-center gap-2"><span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-[10px] font-bold">In Stock</span> <span className="text-xs text-slate-500">({product.stockQuantity})</span></div>
                  ) : (
                    <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-full text-[10px] font-bold">Sold Out</span>
                  )}
                </td>
                <td className="p-4 text-right flex justify-end gap-2">
                  <button onClick={() => handleEdit(product)} className="text-blue-600 hover:bg-blue-100 p-2 rounded-md"><Edit size={16} /></button>
                  <button onClick={() => handleDelete(product.id)} className="text-red-600 hover:bg-red-100 p-2 rounded-md"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="p-8 text-center text-slate-500">No products found.</div>}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden animate-slide-up">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-xl font-bold">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={() => setIsModalOpen(false)}><X size={24} className="text-slate-400 hover:text-slate-600" /></button>
            </div>
            <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-y-auto">
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="md:col-span-2 space-y-4">
                  <input required placeholder="Product Title" className="w-full border rounded p-3 font-bold text-lg" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                  <textarea required placeholder="Product Description..." className="w-full border rounded p-3 text-sm min-h-[120px]" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                  
                  {/* Image Upload Section */}
                  <div>
                    <label className="block text-sm font-bold text-slate-600 mb-2 flex items-center gap-2"><ImageIcon size={16} /> Product Images</label>
                    <div className="space-y-3">
                       {formData.images && formData.images.length > 0 && (
                         <div className="grid grid-cols-4 gap-3">
                           {formData.images.map((img, idx) => (
                             <div key={idx} className="relative aspect-square rounded-lg border bg-slate-50 overflow-hidden group">
                               <img src={img} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                               {idx === 0 && <span className="absolute bottom-1 left-1 bg-black/50 text-white text-[9px] px-1.5 py-0.5 rounded">Cover</span>}
                               <button type="button" onClick={() => removeImage(idx)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100"><X size={12} /></button>
                             </div>
                           ))}
                         </div>
                       )}
                       <label className="block w-full cursor-pointer bg-slate-50 border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center hover:bg-slate-100">
                          <Upload size={32} className="text-slate-400 mb-2" />
                          <span className="text-sm font-bold text-slate-600">Click to Upload</span>
                          <input type="file" accept="image/*" multiple className="hidden" onChange={handleImageUpload} />
                       </label>
                    </div>
                  </div>
                </div>
                
                {/* Right Column */}
                <div className="space-y-4">
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                     <label className="block text-xs font-bold text-slate-500 mb-1 flex items-center gap-2"><Layers size={14} /> Category</label>
                     <select className="w-full border rounded p-2" value={formData.category} onChange={handleCategoryChange}>
                       {FULL_CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                     </select>
                     {subCategories.length > 0 && (
                       <select className="w-full border rounded p-2 mt-2" value={formData.subCategory || ''} onChange={e => setFormData({...formData, subCategory: e.target.value})}>
                         <option value="">-- Select Sub-Category --</option>
                         {subCategories.map(sub => <option key={sub.id} value={sub.name}>{sub.name}</option>)}
                       </select>
                     )}
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 grid grid-cols-2 gap-3">
                     <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1">Price ($)</label>
                        <input required type="number" step="0.01" className="w-full border rounded p-2" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
                     </div>
                     <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1 flex items-center gap-2"><Box size={14} /> Stock</label>
                        <input required type="number" min="0" className="w-full border rounded p-2 font-bold" value={formData.stockQuantity} onChange={e => setFormData({...formData, stockQuantity: Number(e.target.value)})} />
                     </div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                     <label className="block text-xs font-bold text-slate-500 mb-1 flex items-center gap-2"><LinkIcon size={14} /> Affiliate Link</label>
                     <input type="text" className="w-full border rounded p-2 text-sm" placeholder="Optional external URL" value={formData.affiliateLink || ''} onChange={e => setFormData({...formData, affiliateLink: e.target.value})} />
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <label className="block text-xs font-bold text-slate-500 mb-1 flex items-center gap-2"><Video size={14} /> Product Video</label>
                    {formData.videoUrl ? (
                       <div className="flex items-center gap-2 bg-slate-200 p-2 rounded">
                          <Film size={18} /> <span className="text-xs truncate flex-1">Video ready</span>
                          <button type="button" onClick={() => setFormData({...formData, videoUrl: ''})} className="text-red-500 p-1 rounded"><Trash2 size={16} /></button>
                       </div>
                    ) : (
                      <label className="cursor-pointer bg-white border rounded p-2 flex items-center justify-center gap-2 hover:bg-slate-100">
                         <Upload size={14} /> <span className="text-xs">Browse Video...</span>
                         <input type="file" accept="video/*" className="hidden" onChange={handleVideoUpload} />
                      </label>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-slate-100 p-4 flex justify-end gap-3 sticky bottom-0 border-t">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded font-medium">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-brand-orange text-white rounded font-bold hover:bg-orange-600 shadow-sm">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;