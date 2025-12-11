import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Shield, Copy, Edit, X, RefreshCw } from 'lucide-react';
import { storageService } from '../../services/storageService';
import { Helper } from '../../types';

const AdminHelpers: React.FC = () => {
  const [helpers, setHelpers] = useState<Helper[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingHelper, setEditingHelper] = useState<Helper | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    securityCode: ''
  });

  useEffect(() => {
    setHelpers(storageService.getHelpers());
  }, []);

  const generateCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const openAddModal = () => {
    setEditingHelper(null);
    setFormData({ email: '', password: '', securityCode: generateCode() });
    setIsFormOpen(true);
  };

  const openEditModal = (helper: Helper) => {
    setEditingHelper(helper);
    setFormData({ 
      email: helper.email, 
      password: helper.password || '', // ensure value even if older record
      securityCode: helper.securityCode 
    });
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingHelper) {
      // Update existing
      const updated: Helper = {
        ...editingHelper,
        email: formData.email,
        password: formData.password,
        securityCode: formData.securityCode,
        name: formData.email.split('@')[0]
      };
      storageService.saveHelper(updated);
    } else {
      // Create new
      const newHelper: Helper = {
        id: Date.now().toString(),
        name: formData.email.split('@')[0],
        email: formData.email,
        role: 'helper',
        joinedDate: new Date().toISOString(),
        securityCode: formData.securityCode,
        password: formData.password
      };
      storageService.addHelper(newHelper);
    }

    setHelpers(storageService.getHelpers());
    setIsFormOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Remove this helper access?')) {
      storageService.deleteHelper(id);
      setHelpers(storageService.getHelpers());
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-2xl font-bold text-gray-800">Helper Management</h2>
           <p className="text-sm text-gray-500">Create staff accounts with secure access codes.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="bg-brand-blue text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-800 transition-colors"
        >
          <Plus size={20} /> Add Helper
        </button>
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-slide-up">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-xl font-bold">{editingHelper ? 'Edit Helper' : 'Add New Helper'}</h3>
              <button onClick={() => setIsFormOpen(false)}><X size={24} className="text-gray-400 hover:text-gray-600" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Email Address</label>
                <input 
                  type="email" 
                  required 
                  className="w-full border rounded p-2" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  placeholder="staff@shopgenie.com"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Password</label>
                <input 
                  type="text" 
                  required 
                  className="w-full border rounded p-2" 
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                  placeholder="Set login password"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Security Code</label>
                <div className="flex gap-2">
                   <input 
                    type="text" 
                    required 
                    readOnly
                    className="flex-1 border rounded p-2 bg-gray-50 font-mono tracking-widest text-center font-bold" 
                    value={formData.securityCode}
                  />
                  <button 
                    type="button" 
                    onClick={() => setFormData({...formData, securityCode: generateCode()})}
                    className="p-2 border rounded hover:bg-gray-100 text-gray-600"
                    title="Generate New Code"
                  >
                    <RefreshCw size={18} />
                  </button>
                </div>
                <p className="text-[10px] text-gray-400 mt-1">This code is required during the helper login process.</p>
              </div>

              <div className="pt-2 flex gap-3">
                 <button type="submit" className="flex-1 bg-brand-orange text-white py-2 rounded font-medium shadow-sm hover:bg-orange-600">
                    {editingHelper ? 'Update Helper' : 'Create Helper'}
                 </button>
                 <button type="button" onClick={() => setIsFormOpen(false)} className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-50">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 font-medium text-xs uppercase">
            <tr>
              <th className="p-4">Staff Member</th>
              <th className="p-4">Password</th>
              <th className="p-4">Security Code</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {helpers.map(helper => (
              <tr key={helper.id}>
                <td className="p-4">
                  <div className="font-medium text-gray-800">{helper.email}</div>
                  <div className="text-xs text-gray-500">Joined: {helper.joinedDate.split('T')[0]}</div>
                </td>
                <td className="p-4 text-gray-600">{helper.password}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2 font-mono bg-gray-100 w-fit px-2 py-1 rounded border">
                    <Shield size={14} className="text-brand-orange" />
                    <span className="tracking-widest font-bold">{helper.securityCode}</span>
                  </div>
                </td>
                <td className="p-4 text-right flex justify-end gap-2">
                  <button onClick={() => openEditModal(helper)} className="text-blue-500 hover:bg-blue-50 p-2 rounded"><Edit size={18} /></button>
                  <button onClick={() => handleDelete(helper.id)} className="text-red-500 hover:bg-red-50 p-2 rounded"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
            {helpers.length === 0 && (
              <tr><td colSpan={4} className="p-8 text-center text-gray-500">No helpers added yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminHelpers;