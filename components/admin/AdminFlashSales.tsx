import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, Search, Zap, Clock, Link as LinkIcon, Video, Layers, Box, Upload, Image as ImageIcon, Film } from 'lucide-react';
import { storageService } from '../../services/storageService';
import { FlashSaleItem } from '../../types';
import { FULL_CATEGORIES, PLACEHOLDER_IMAGE } from '../../constants';

const AdminFlashSales: React.FC = () => {
  const [flashSales, setFlashSales] = useState<FlashSaleItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<FlashSaleItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState<Partial<FlashSaleItem>>({
    title: '', price: 0, originalPrice: 0, category: 'Electronics', subCategory: '', 
    description: '', image: '', images: [], endTime: '', affiliateLink: '', videoUrl: '', stockQuantity: 50
  });

  useEffect(() => {
    const loadSales = () => setFlashSales(storageService.getFlashSales());
    loadSales();
    window.addEventListener('storage', loadSales);
    return () => window.removeEventListener('storage', loadSales);
  }, []);

  const handleDelete = (id: number) => {
    if (confirm('Remove this item from Flash Sales?')) {
      storageService.deleteFlashSale(id);
    }
  };

  const handleEdit = (item: FlashSaleItem) => {
    setEditingItem(item);
    setFormData({
       ...item,
       stockQuantity: item.stockQuantity ?? 50,
       images: item.images && item.images.length > 0 ? item.images : [item.image]
    });
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setFormData({ 
      title: '', price: 0, originalPrice: 0, category: 'Electronics', subCategory: '', 
      description: '', image: '', images: [], rating: 5, reviews: 0, 
      endTime: '', affiliateLink: '', videoUrl: '', stockQuantity: 50
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.endTime) {
      alert("Please set a time limit for the flash sale.");
      return;
    }

    const qty = formData.stockQuantity || 0;
    const mainImage = formData.images && formData.images.length > 0 ? formData.images[0] : (formData.image || PLACEHOLDER_IMAGE);

    const itemToSave = {
      ...formData,
      id: editingItem ? editingItem.id : Date.now(),
      image: mainImage,
      images: formData.images || [mainImage],
      rating: formData.rating || 5,
      reviews: formData.reviews || 0,
      sold: editingItem?.sold || 0,
      stockQuantity: qty,
      stockStatus: qty > 0 ? 'in_stock' : 'out_of_stock'
    } as FlashSaleItem;

    storageService.saveFlashSale(itemToSave);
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
      if (file.size > 10 * 1024 * 1024) { alert("Video too large for demo."); return; }
      const reader = new FileReader();
      reader.onloadend = () => setFormData({ ...formData, videoUrl: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const filtered = flashSales.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
  const currentCategoryData = FULL_CATEGORIES.find(c => c.name === formData.category);
  const subCategories = currentCategoryData ? currentCategoryData.subCategories : [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
             <Zap className="text-brand-orange" /> Flash Sales
           </h2>
           <p className="text-sm text-slate-500 mt-1">Manage limited-time deal products.</p>
        </div>
        <button onClick={handleAddNew} className="bg-brand-orange text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-orange-600 transition-colors shadow-sm font-medium">
          <Plus size={20} /> Add Deal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(item => (
           <div key={item.id} className="bg-white rounded-xl shadow-card border border-slate-200 overflow-hidden flex flex-col">
              <div className="relative h-48">
                 <img src={item.image} className="w-full h-full object-cover" onError={(e) => e.currentTarget.src = PLACEHOLDER_IMAGE} />
                 <div className="absolute top-2 right-2 bg-black/50 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-sm">
                    <Clock size={12} /> Ends: {new Date(item.endTime).toLocaleDateString()}
                 </div>
                 {(item.stockQuantity ?? 0) === 0 && (
                     <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="text-white font-bold border-2 border-white px-3 py-1 uppercase rotate-12">Sold Out</span>
                     </div>
                 )}
              </div>
              <div className="p-4 flex-1 flex flex-col">
                 <h4 className="font-bold text-slate-800 line-clamp-1">{item.title}</h4>
                 <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-xl font-bold text-brand-orange">${item.price}</span>
                    <span className="text-sm text-slate-400 line-through">${item.originalPrice}</span>
                 </div>
                 <div className="mt-2 text-xs font-bold text-slate-600">
                    {(item.stockQuantity ?? 0) > 0 ? `${item.stockQuantity} items left` : <span className="text-red-500">Out of Stock</span>}
                 </div>
                 <div className="mt-auto pt-4 flex gap-2">
                    <button onClick={() => handleEdit(item)} className="w-full border border-blue-500 text-blue-500 py-2 rounded-lg hover:bg-blue-50 text-sm font-bold flex items-center justify-center gap-2"><Edit size={14} /> Edit</button>
                    <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg"><Trash2 size={16} /></button>
                 </div>
              </div>
           </div>
        ))}
        {filtered.length === 0 && (
           <div className="col-span-full text-center py-16 text-slate-500 bg-white rounded-xl border-2 border-dashed">
              No flash sales active. Add a new deal!
           </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden animate-slide-up">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-xl font-bold flex items-center gap-2 text-brand-orange"><Clock size={24} /> {editingItem ? 'Edit Flash Deal' : 'New Flash Deal'}</h3>
              <button onClick={() => setIsModalOpen(false)}><X size={24} className="text-slate-400 hover:text-slate-600" /></button>
            </div>
            {/* Reusing product form layout for consistency */}
            <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-y-auto">
              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                  <input required placeholder="Product Title" className="w-full border rounded p-3 font-bold text-lg" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                  <textarea required placeholder="Product Description..." className="w-full border rounded p-3 text-sm min-h-[120px]" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                  <div>
                    <label className="block text-sm font-bold text-slate-600 mb-2 flex items-center gap-2"><ImageIcon size={16} /> Images</label>
                    <div className="space-y-3">
                       {formData.images && formData.images.length > 0 && (
                         <div className="grid grid-cols-4 gap-3">
                           {formData.images.map((img, idx) => (
                             <div key={idx} className="relative aspect-square rounded-lg border bg-slate-50 overflow-hidden group">
                               <img src={img} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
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
                
                <div className="space-y-4">
                  <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                     <label className="block text-xs font-bold text-orange-700 mb-1">Sale Ends At</label>
                     <input required type="datetime-local" className="w-full border rounded p-2" value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} />
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 grid grid-cols-2 gap-3">
                     <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1">Sale Price</label>
                        <input required type="number" step="0.01" className="w-full border rounded p-2 font-bold text-brand-orange" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
                     </div>
                     <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1">Original Price</label>
                        <input required type="number" step="0.01" className="w-full border rounded p-2" value={formData.originalPrice} onChange={e => setFormData({...formData, originalPrice: Number(e.target.value)})} />
                     </div>
                  </div>
                   <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                      <label className="block text-xs font-bold text-slate-500 mb-1"><Box size={14} className="inline-block -mt-1 mr-1"/>Stock</label>
                      <input required type="number" min="0" className="w-full border rounded p-2 font-bold" value={formData.stockQuantity} onChange={e => setFormData({...formData, stockQuantity: Number(e.target.value)})} />
                   </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                     <label className="block text-xs font-bold text-slate-500 mb-1">Category</label>
                     <select className="w-full border rounded p-2" value={formData.category} onChange={handleCategoryChange}>
                       {FULL_CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                     </select>
                  </div>
                </div>
              </div>
              <div className="bg-slate-100 p-4 flex justify-end gap-3 sticky bottom-0 border-t">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded font-medium">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-brand-orange text-white rounded font-bold hover:bg-orange-600 shadow-sm">Save Deal</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminFlashSales;