import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { adminNavItems } from '../dashboard/AdminDashboard';
import api from '../../services/api';

export default function ComplaintManagement() {
  const [reports, setReports] = useState([]);

  const loadReports = () => {
    api.get('/admin/reports').then((r) => setReports(r.data.reports || []));
  };

  useEffect(() => {
    loadReports();
  }, []);

  const updateReport = async (id, status) => {
    try {
      await api.put(`/admin/reports/${id}`, {
        status,
        adminNotes: `Marked ${status} by Admin`,
      });
      toast.success(`Complaint marked ${status}`);
      loadReports();
    } catch {
      toast.error('Failed to update complaint');
    }
  };

  return (
    <DashboardLayout
      title="Complaint Management"
      subtitle="Review and resolve user reports on pricing, listings, or broker interference"
      navItems={adminNavItems}
    >
      <div className="space-y-4">
        {reports.map((rep) => (
          <div key={rep.id} className="card-surface p-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="px-2 py-0.5 rounded bg-[#EEF3FA] text-[#0F2342] text-xs font-bold capitalize mr-2">
                  {rep.category?.replace('_', ' ')}
                </span>
                <span className="font-bold text-[#0F2342]">{rep.subject}</span>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                rep.status === 'resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {rep.status}
              </span>
            </div>
            <p className="text-xs text-gray-500">Reported by: {rep.reporter?.name} ({rep.reporter?.email})</p>
            <p className="text-sm text-gray-700 bg-[#FAF7F2] p-3 rounded-xl border border-[#E5DDD0]">{rep.description}</p>
            <div className="flex gap-2 pt-2">
              <button onClick={() => updateReport(rep.id, 'investigating')} className="btn-outline text-xs py-1.5">
                Mark Investigating
              </button>
              <button onClick={() => updateReport(rep.id, 'resolved')} className="btn-accent text-xs py-1.5">
                Mark Resolved
              </button>
            </div>
          </div>
        ))}
        {reports.length === 0 && (
          <div className="card-surface p-8 text-center text-gray-500">No complaints or reports submitted.</div>
        )}
      </div>
    </DashboardLayout>
  );
}
