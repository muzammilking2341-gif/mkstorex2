import React, { useEffect, useState } from 'react';
import { Package, Users, ShoppingBag, RefreshCw, CheckCircle, CloudOff } from 'lucide-react';
import { storageService } from '../../services/storageService';
import { Product } from '../../types';
import { PLACEHOLDER_IMAGE } from '../../constants';

const AdminDashboard: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [users, setUsers] = useState(storageService.getUsers());
  const [isFirebaseConnected, setIsFirebaseConnected] = useState<boolean | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    const loadData = () => {
      setProducts(storageService.getProducts());
      setUsers(storageService.getUsers());
    };
    loadData();
    checkFirebase();

    window.addEventListener('storage', loadData);
    return () => window.removeEventListener('storage', loadData);
  }, []);

  const checkFirebase = async () => {
    setIsSyncing(true);
    const status = await storageService.checkConnection();
    setIsFirebaseConnected(status);
    setIsSyncing(false);
  };

  const handleManualSync = async () => {
    setIsSyncing(true);
    storageService.resetConnectionStatus(); // Reset the offline flag first
    const success = await storageService.syncWithFirebase();
    setIsFirebaseConnected(success);
    // Reload data from storage after sync
    setProducts(storageService.getProducts());
    setUsers(storageService.getUsers());
    setIsSyncing(false);
  };
  
  const totalProducts = products.length;
  const totalUsers = users.length;

  const StatCard = ({ title, value, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-card border border-slate-200 flex items-start justify-between">
      <div>
        <p className="text-slate-500 text-sm font-medium">{title}</p>
        <h3 className="text-3xl font-bold text-slate-800 mt-1">{value}</h3>
      </div>
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white shadow-md ${color}`}>
        <Icon size={20} />
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
      {isFirebaseConnected === false && (
        <div className="bg-red-500 text-white p-4 rounded-lg flex items-center gap-4 shadow-lg">
          <CloudOff size={24} />
          <div>
            <h3 className="font-bold">Offline Mode Active</h3>
            <p className="text-sm opacity-90">
              Could not connect to Firebase. All changes are being saved locally.
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-3xl font-bold text-slate-800">Dashboard</h2>
           <p className="text-sm text-slate-500 mt-1">Welcome back, here is your store's overview.</p>
        </div>
        
        <div className={`flex items-center gap-3 px-4 py-2 rounded-lg border ${
            isFirebaseConnected === null ? 'bg-slate-100 border-slate-200' :
            isFirebaseConnected ? 'bg-green-100 border-green-200' : 'bg-orange-100 border-orange-200'
        }`}>
           {isFirebaseConnected === null ? <RefreshCw size={16} className="animate-spin text-slate-500" /> :
            isFirebaseConnected ? <CheckCircle size={16} className="text-green-600" /> :
            <CloudOff size={16} className="text-orange-600" />}
           <div className="flex flex-col">
              <span className={`text-xs font-bold ${
                  isFirebaseConnected === null ? 'text-slate-600' :
                  isFirebaseConnected ? 'text-green-700' : 'text-orange-700'
              }`}>
                 {isFirebaseConnected === null ? 'Checking...' : isFirebaseConnected ? 'Online (Firebase)' : 'Offline (Local)'}
              </span>
           </div>
           <button onClick={handleManualSync} disabled={isSyncing} className="ml-2 p-1 rounded-full hover:bg-white/50 text-slate-600 transition-colors" title="Force Sync">
             <RefreshCw size={14} className={isSyncing ? "animate-spin" : ""} />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard title="Total Products" value={totalProducts} icon={Package} color="bg-blue-500" />
        <StatCard title="Total Users" value={totalUsers} icon={Users} color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-card border border-slate-200 p-6">
           <h3 className="text-lg font-bold text-slate-800 mb-4">Recent Orders</h3>
           <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                 <thead className="text-slate-500 font-medium text-xs border-b border-slate-200">
                    <tr>
                       <th className="py-2">Order ID</th>
                       <th className="py-2">Customer</th>
                       <th className="py-2">Total</th>
                       <th className="py-2">Status</th>
                    </tr>
                 </thead>
                 <tbody>
                    <tr>
                      <td colSpan={4} className="py-12 text-center text-slate-500">
                        <div className="flex flex-col items-center justify-center gap-2">
                           <ShoppingBag size={32} className="text-slate-300" />
                           <span className="font-medium">No recent orders to display.</span>
                           <span className="text-xs">This is a placeholder for the order management feature.</span>
                        </div>
                      </td>
                    </tr>
                 </tbody>
              </table>
           </div>
        </div>

        {/* Top Selling Products */}
        <div className="bg-white rounded-xl shadow-card border border-slate-200 p-6">
           <h3 className="text-lg font-bold text-slate-800 mb-4">Top Selling Products</h3>
           <div className="space-y-4">
              {products.slice().sort((a,b) => (b.sold || 0) - (a.sold || 0)).slice(0, 4).map(p => (
                 <div key={p.id} className="flex items-center gap-3">
                    <img src={p.image} onError={(e) => e.currentTarget.src = PLACEHOLDER_IMAGE} className="w-10 h-10 rounded-md object-cover bg-slate-100" />
                    <div className="flex-1">
                       <p className="text-xs font-bold line-clamp-1">{p.title}</p>
                       {p.sold > 0 && <p className="text-xs text-slate-500">{p.sold} sold</p>}
                    </div>
                 </div>
              ))}
              {products.filter(p => p.sold > 0).length === 0 && (
                <div className="text-center text-slate-400 text-xs py-8">
                  No sales data yet.
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;