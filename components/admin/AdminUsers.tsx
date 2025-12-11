import React, { useEffect, useState } from 'react';
import { storageService } from '../../services/storageService';
import { User } from '../../types';
import { User as UserIcon, Trash2 } from 'lucide-react';

const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    setUsers(storageService.getUsers());
  }, []);

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete user "${name}"? This action cannot be undone.`)) {
      storageService.deleteUser(id);
      setUsers(storageService.getUsers());
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
       <h2 className="text-2xl font-bold text-gray-800">Registered Users</h2>
       
       <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
             <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 font-medium text-xs uppercase">
               <tr>
                 <th className="p-4">User</th>
                 <th className="p-4">Email</th>
                 <th className="p-4">Role</th>
                 <th className="p-4">Joined Date</th>
                 <th className="p-4 text-right">Actions</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-gray-100 text-sm">
               {users.map(user => (
                 <tr key={user.id}>
                    <td className="p-4 flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                          <UserIcon size={16} />
                       </div>
                       <span className="font-bold text-gray-800">{user.name}</span>
                    </td>
                    <td className="p-4 text-gray-600">{user.email}</td>
                    <td className="p-4"><span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs uppercase font-bold">{user.role}</span></td>
                    <td className="p-4 text-gray-500">{new Date(user.joinedDate).toLocaleDateString()}</td>
                    <td className="p-4 text-right">
                       <button 
                          onClick={() => handleDelete(user.id, user.name)}
                          className="text-red-500 hover:bg-red-50 p-2 rounded transition-colors"
                          title="Delete User"
                       >
                          <Trash2 size={18} />
                       </button>
                    </td>
                 </tr>
               ))}
               {users.length === 0 && (
                  <tr><td colSpan={5} className="p-8 text-center text-gray-500">No users found.</td></tr>
               )}
             </tbody>
          </table>
       </div>
    </div>
  );
};

export default AdminUsers;