import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { adminNavItems } from '../dashboard/AdminDashboard';
import api from '../../services/api';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [roleFilter, setRoleFilter] = useState('all');

  const loadUsers = () => {
    api.get('/admin/users').then((r) => setUsers(r.data.users || []));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const toggleStatus = async (id) => {
    try {
      await api.put(`/admin/users/${id}/toggle`);
      toast.success('User status updated');
      loadUsers();
    } catch {
      toast.error('Failed to update user');
    }
  };

  const filtered = roleFilter === 'all' ? users : users.filter((u) => u.role === roleFilter);

  return (
    <DashboardLayout
      title="User Management"
      subtitle="Manage customers, hall owners, and service providers"
      navItems={adminNavItems}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {['all', 'customer', 'hall_owner', 'service_provider', 'admin'].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize ${
                roleFilter === r ? 'bg-[#0F2342] text-white' : 'bg-white border border-[#E5DDD0] text-[#0F2342]'
              }`}
            >
              {r.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="card-surface overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF7F2] text-xs uppercase text-gray-500">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Village</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DDD0]">
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td className="p-4 font-semibold text-[#0F2342]">{u.name}</td>
                  <td className="p-4 text-gray-600">{u.email}</td>
                  <td className="p-4 capitalize">{u.role?.replace('_', ' ')}</td>
                  <td className="p-4">{u.village || '—'}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      u.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'
                    }`}>
                      {u.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4">
                    <button onClick={() => toggleStatus(u.id)} className="btn-outline text-xs py-1 px-3">
                      {u.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
