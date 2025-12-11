import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Image as ImageIcon, Upload } from 'lucide-react';
import { storageService } from '../../services/storageService';
import { Banner } from '../../types';

const AdminBanners: React.FC = () => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [newBanner, setNewBanner] = useState<Partial<Banner>>({ image: '', title: '', subtitle: '', tag: '' });

  useEffect(() => {
    setBanners(storageService.getBanners());
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBanner.image || !newBanner.title) return;
    
    storageService.saveBanner({
      id: Date.now().toString(),
      image: newBanner.image,
      title: newBanner.title || '',
      subtitle: newBanner.subtitle || '',
      tag: newBanner.tag || 'New'
    } as Banner);

    setBanners(storageService.getBanners());
    setNewBanner({ image: '', title: '', subtitle: '', tag: '' });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewBanner({ ...newBanner, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDelete = (id: string) => {
    storageService.deleteBanner(id);
    setBanners(storageService.getBanners());
  };

  return (
    <div className="space-y-6 animate-fade-in">
       <h2 className="text-2xl font-bold text-gray-800">Slider & Banner Control</h2>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
            <h3 className="font-bold mb-4 flex items-center gap-2"><Plus size={18}/> Add New Slide</h3>
            <form onSubmit={handleAdd} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-gray-500 mb-1 block">Banner Image</label>
                <div className="space-y-2">
                   {newBanner.image && (
                      <img src={newBanner.image} alt="Preview" className="w-full h-32 object-cover rounded border bg-gray-50" />
                   )}
                   <label className="block w-full cursor-pointer bg-gray-50 border border-dashed border-gray-300 rounded-lg p-3 flex flex-col items-center justify-center hover:bg-gray-100 transition-colors">
                      <Upload size={20} className="text-gray-400 mb-1" />
                      <span className="text-xs text-gray-500 font-medium">Click to Browse</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleImageUpload} 
                      />
                   </label>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Title</label>
                <textarea required className="w-full border rounded p-2 text-sm" value={newBanner.title} onChange={e => setNewBanner({...newBanner, title: e.target.value})} placeholder="Main Headline" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Subtitle</label>
                <input className="w-full border rounded p-2 text-sm" value={newBanner.subtitle} onChange={e => setNewBanner({...newBanner, subtitle: e.target.value})} placeholder="Short description" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Tag</label>
                <input className="w-full border rounded p-2 text-sm" value={newBanner.tag} onChange={e => setNewBanner({...newBanner, tag: e.target.value})} placeholder="e.g., Sale, New" />
              </div>
              <button type="submit" className="w-full bg-brand-orange text-white py-2 rounded font-bold hover:bg-orange-600">Add to Slider</button>
            </form>
          </div>

          {/* Preview List */}
          <div className="lg:col-span-2 space-y-4">
             {banners.map(banner => (
               <div key={banner.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
                  <img src={banner.image} className="w-32 h-20 object-cover rounded bg-gray-100" />
                  <div className="flex-1">
                     <span className="text-xs font-bold bg-brand-orange/10 text-brand-orange px-2 py-0.5 rounded">{banner.tag}</span>
                     <h4 className="font-bold text-gray-800 whitespace-pre-line leading-tight mt-1">{banner.title}</h4>
                     <p className="text-xs text-gray-500">{banner.subtitle}</p>
                  </div>
                  <button onClick={() => handleDelete(banner.id)} className="text-red-500 hover:bg-red-50 p-2 rounded"><Trash2 size={20}/></button>
               </div>
             ))}
          </div>
       </div>
    </div>
  );
};

export default AdminBanners;