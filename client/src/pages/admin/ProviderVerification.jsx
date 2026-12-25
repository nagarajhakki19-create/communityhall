import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { FaCheck, FaTimes } from 'react-icons/fa';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { adminNavItems } from '../dashboard/AdminDashboard';
import api from '../../services/api';

export default function ProviderVerification() {
  const [providers, setProviders] = useState([]);

  const loadProviders = () => {
    api.get('/admin/providers').then((r) => setProviders(r.data.providers || []));
  };

  useEffect(() => {
    loadProviders();
  }, []);

  const handleVerify = async (id, status) => {
    try {
      await api.put(`/admin/providers/${id}/verify`, { status });
      toast.success(`Provider ${status}`);
      loadProviders();
    } catch {
      toast.error('Verification failed');
    }
  };

  return (
    <DashboardLayout
      title="Provider Verification"
      subtitle="Verify local caterers, decorators, and transport providers"
      navItems={adminNavItems}
    >
      <div className="card-surface overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#FAF7F2] text-xs uppercase text-gray-500">
            <tr>
              <th className="p-4">Business Name</th>
              <th className="p-4">Categories</th>
              <th className="p-4">Village</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DDD0]">
            {providers.map((p) => (
              <tr key={p.id}>
                <td className="p-4 font-semibold text-[#0F2342]">{p.businessName}</td>
                <td className="p-4 capitalize">{(p.categories || []).join(', ')}</td>
                <td className="p-4">{p.village}</td>
                <td className="p-4">{p.phone}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                    p.isVerified ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {p.verificationStatus}
                  </span>
                </td>
                <td className="p-4 flex gap-2">
                  <button onClick={() => handleVerify(p.id, 'approved')} className="btn-accent text-xs py-1.5 px-3 gap-1">
                    <FaCheck /> Verify
                  </button>
                  <button onClick={() => handleVerify(p.id, 'rejected')} className="btn-outline text-xs py-1.5 px-3 text-red-600 gap-1">
                    <FaTimes /> Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
