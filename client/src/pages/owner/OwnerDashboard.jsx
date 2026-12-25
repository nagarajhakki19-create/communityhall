import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBuilding, FaCalendarAlt, FaClipboardCheck, FaChartBar, FaCheck, FaTimes } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import api, { formatINR } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export const ownerNavItems = [
  { path: '/owner/dashboard', label: 'Owner Overview', icon: <FaChartBar /> },
  { path: '/owner/halls', label: 'Manage Halls', icon: <FaBuilding /> },
  { path: '/owner/availability', label: 'Manage Availability', icon: <FaCalendarAlt /> },
  { path: '/owner/bookings', label: 'Booking Requests', icon: <FaClipboardCheck /> },
];

export default function OwnerDashboard() {
  const { user } = useAuth();
  const [halls, setHalls] = useState([]);
  const [bookings, setBookings] = useState([]);

  const loadData = () => {
    api.get('/halls/owner/my-halls').then((r) => setHalls(r.data.halls || [])).catch(() => {});
    api.get('/bookings/owner/requests').then((r) => setBookings(r.data.bookings || [])).catch(() => {});
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAction = async (id, action) => {
    try {
      await api.put(`/bookings/${id}/${action}`, {
        ownerNotes: action === 'approve' ? 'Approved by hall owner. Please coordinate advance.' : 'Date unavailable / declined.',
      });
      toast.success(`Booking ${action === 'approve' ? 'approved' : 'rejected'}!`);
      loadData();
    } catch {
      toast.error('Action failed');
    }
  };

  const pending = bookings.filter((b) => b.status === 'pending');
  const approved = bookings.filter((b) => ['approved', 'confirmed'].includes(b.status));

  return (
    <DashboardLayout
      title={`Hall Owner Portal — ${user?.name || ''}`}
      subtitle="Manage your community halls, availability calendar, and approve customer booking requests"
      navItems={ownerNavItems}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">My Community Halls</p>
            <p className="text-3xl font-extrabold text-[#0F2342] mt-1">{halls.length}</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Pending Requests</p>
            <p className="text-3xl font-extrabold text-amber-600 mt-1">{pending.length}</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Approved Bookings</p>
            <p className="text-3xl font-extrabold text-[#1F7A5A] mt-1">{approved.length}</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Est. Confirmed Value</p>
            <p className="text-2xl font-extrabold text-[#0F2342] mt-1">
              {formatINR(approved.reduce((s, b) => s + Number(b.totalAmount || 0), 0))}
            </p>
          </div>
        </div>

        {/* Pending Approval Queue */}
        <div className="card-surface overflow-hidden">
          <div className="p-5 border-b border-[#E5DDD0] flex items-center justify-between">
            <div>
              <h2 className="font-bold text-[#0F2342]">Pending Booking Requests (Action Required)</h2>
              <p className="text-xs text-gray-500">Requests remain pending until you approve or reject them.</p>
            </div>
            <Link to="/owner/bookings" className="text-xs font-semibold text-[#1F7A5A] hover:underline">All Requests →</Link>
          </div>

          <div className="divide-y divide-[#E5DDD0]">
            {pending.map((b) => (
              <div key={b.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-[#0F2342]">{b.hall?.name}</h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Customer: <strong>{b.contactName}</strong> ({b.contactPhone}) • Date: <strong>{b.eventDate}</strong> • {b.numberOfGuests} guests
                  </p>
                  {b.specialRequests && (
                    <p className="text-xs text-gray-500 mt-1">Note: {b.specialRequests}</p>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-bold text-[#0F2342] mr-2">{formatINR(b.totalAmount)}</span>
                  <button onClick={() => handleAction(b.id, 'approve')} className="btn-accent text-xs py-2 px-3.5 gap-1">
                    <FaCheck /> Approve
                  </button>
                  <button onClick={() => handleAction(b.id, 'reject')} className="btn-outline text-xs py-2 px-3.5 text-red-600 border-red-200 gap-1">
                    <FaTimes /> Reject
                  </button>
                </div>
              </div>
            ))}
            {pending.length === 0 && (
              <div className="p-6 text-center text-sm text-gray-500">No pending booking requests right now.</div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
