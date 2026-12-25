import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { FaCheck, FaTimes } from 'react-icons/fa';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { adminNavItems } from '../dashboard/AdminDashboard';
import api, { formatINR } from '../../services/api';

export default function HallVerification() {
  const [halls, setHalls] = useState([]);

  const loadHalls = () => {
    api.get('/admin/halls').then((r) => setHalls(r.data.halls || []));
  };

  useEffect(() => {
    loadHalls();
  }, []);

  const handleVerify = async (id, status) => {
    try {
      await api.put(`/admin/halls/${id}/verify`, { status });
      toast.success(`Hall ${status}`);
      loadHalls();
    } catch {
      toast.error('Verification failed');
    }
  };

  return (
    <DashboardLayout
      title="Hall Verification"
      subtitle="Approve or reject community hall listings"
      navItems={adminNavItems}
    >
      <div className="card-surface overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#FAF7F2] text-xs uppercase text-gray-500">
            <tr>
              <th className="p-4">Hall Name</th>
              <th className="p-4">Owner</th>
              <th className="p-4">Village</th>
              <th className="p-4">Rate</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DDD0]">
            {halls.map((h) => (
              <tr key={h.id}>
                <td className="p-4 font-semibold text-[#0F2342]">{h.name}</td>
                <td className="p-4">{h.owner?.name}</td>
                <td className="p-4">{h.village}</td>
                <td className="p-4 font-semibold">{formatINR(h.price)}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                    h.isVerified ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {h.verificationStatus}
                  </span>
                </td>
                <td className="p-4 flex gap-2">
                  <button onClick={() => handleVerify(h.id, 'approved')} className="btn-accent text-xs py-1.5 px-3 gap-1">
                    <FaCheck /> Verify
                  </button>
                  <button onClick={() => handleVerify(h.id, 'rejected')} className="btn-outline text-xs py-1.5 px-3 text-red-600 gap-1">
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
