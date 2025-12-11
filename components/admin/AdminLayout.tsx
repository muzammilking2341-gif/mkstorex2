import React, { useEffect } from 'react';
import { useNavigate, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, Image as ImageIcon, Users, UserCog, LogOut, Zap, AlertTriangle } from 'lucide-react';
import { storageService } from '../../services/storageService';

const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = storageService.getCurrentUser();

  useEffect(() => {
    if (!user || (user.role !== 'admin' && user.role !== 'helper')) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    storageService.setCurrentUser(null);
    navigate('/login');
  };

  const navItems = [
    { path: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard },
    { path: '/admin/products', label: 'Products', icon: Package },
    { path: '/admin/out-of-stock', label: 'Out of Stock', icon: AlertTriangle, alert: true },
    { path: '/admin/flash-sales', label: 'Flash Sales', icon: Zap },
    { path: '/admin/banners', label: 'Banners', icon: ImageIcon },
    { path: '/admin/users', label: 'Users', icon: Users },
  ];

  if (user?.role === 'admin') {
    navItems.push({ path: '/admin/helpers', label: 'Helpers', icon: UserCog });
  }

  if (!user) return null;

  const isActive = (path: string) => location.pathname === path || (path === '/admin/dashboard' && location.pathname === '/admin');

  return (
    <div className="min-h-screen bg-slate-100 flex text-slate-800">
      <aside className="w-64 bg-slate-900 text-white flex-shrink-0 flex flex-col shadow-2xl">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-bold text-white">MK Store<span className="text-brand-orange"> X</span></h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">{user.role} Panel</p>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all text-sm relative ${
                isActive(item.path)
                  ? 'bg-brand-orange text-white font-bold shadow-md' 
                  : 'text-slate-300 hover:bg-slate-700/50'
              }`}
            >
              {isActive(item.path) && <div className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-r-full"></div>}
              <item.icon size={20} className={(item as any).alert ? "text-red-400" : ""} />
              <span className="flex-1 text-left">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto h-screen">
        <div className="p-6 lg:p-10">
           <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;