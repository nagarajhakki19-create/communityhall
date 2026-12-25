import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { FaCheck, FaTimes } from 'react-icons/fa';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { ownerNavItems } from './OwnerDashboard';
import api, { formatINR } from '../../services/api';

export default function BookingManagement() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('all');

  const loadBookings = () => {
    api.get('/bookings/owner/requests').then((r) => setBookings(r.data.bookings || []));
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleAction = async (id, action) => {
    const ownerNotes = action === 'approve'
      ? 'Approved by hall owner. Date reserved.'
      : 'Declined by hall owner.';
    try {
      await api.put(`/bookings/${id}/${action}`, { ownerNotes });
      toast.success(`Booking ${action}d`);
      loadBookings();
    } catch {
      toast.error('Failed to update booking');
    }
  };

  const filtered = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <DashboardLayout
      title="Booking Management"
      subtitle="Review, approve, or reject customer booking requests"
      navItems={ownerNavItems}
    >
      <div className="space-y-4">
        <div className="flex gap-2">
          {['all', 'pending', 'approved', 'rejected', 'confirmed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize ${
                filter === f ? 'bg-[#0F2342] text-white' : 'bg-white border border-[#E5DDD0] text-[#0F2342]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="card-surface overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF7F2] text-xs uppercase text-gray-500">
              <tr>
                <th className="p-4">Hall</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Event Date</th>
                <th className="p-4">Guests</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DDD0]">
              {filtered.map((b) => (
                <tr key={b.id}>
                  <td className="p-4 font-semibold text-[#0F2342]">{b.hall?.name}</td>
                  <td className="p-4">
                    <p className="font-medium">{b.contactName}</p>
                    <p className="text-xs text-gray-500">{b.contactPhone}</p>
                  </td>
                  <td className="p-4">{b.eventDate}</td>
                  <td className="p-4">{b.numberOfGuests}</td>
                  <td className="p-4 font-bold">{formatINR(b.totalAmount)}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                      b.status === 'approved' || b.status === 'confirmed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : b.status === 'rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="p-4">
                    {b.status === 'pending' ? (
                      <div className="flex gap-2">
                        <button onClick={() => handleAction(b.id, 'approve')} className="btn-accent text-xs py-1.5 px-3 gap-1">
                          <FaCheck /> Approve
                        </button>
                        <button onClick={() => handleAction(b.id, 'reject')} className="btn-outline text-xs py-1.5 px-3 text-red-600 gap-1">
                          <FaTimes /> Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">Processed</span>
                    )}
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
