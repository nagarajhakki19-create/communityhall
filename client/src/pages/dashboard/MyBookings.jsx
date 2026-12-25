import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { customerNavItems } from './Dashboard';
import api, { formatINR } from '../../services/api';

export default function MyBookings({ title = 'My Hall Bookings' }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadBookings = () => {
    setLoading(true);
    api.get('/bookings')
      .then((r) => setBookings(r.data.bookings || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (id) => {
    try {
      await api.put(`/bookings/${id}/cancel`, { reason: 'Cancelled by customer' });
      toast.success('Booking cancelled');
      loadBookings();
    } catch {
      toast.error('Could not cancel booking');
    }
  };

  const handleConfirmPayment = async (id) => {
    try {
      await api.post('/payments/confirm-offline', { bookingId: id, paymentMethod: 'upi' });
      toast.success('Booking confirmed & payment recorded!');
      loadBookings();
    } catch {
      toast.error('Failed to confirm payment');
    }
  };

  return (
    <DashboardLayout
      title={title}
      subtitle="Track hall owner approvals, notes, and booking history"
      navItems={customerNavItems}
    >
      <div className="space-y-4">
        <div className="flex justify-end">
          <Link to="/halls" className="btn-accent text-xs">+ Book Another Hall</Link>
        </div>

        {loading ? (
          <div className="card-surface p-8 text-center text-gray-500">Loading bookings...</div>
        ) : bookings.length === 0 ? (
          <div className="card-surface p-10 text-center">
            <p className="font-semibold text-[#0F2342]">No hall bookings found.</p>
            <Link to="/halls" className="btn-navy text-xs mt-4">Explore Community Halls</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="card-surface p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="font-bold text-lg text-[#0F2342]">{b.hall?.name}</h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                      b.status === 'approved' || b.status === 'confirmed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : b.status === 'rejected' || b.status === 'cancelled'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {b.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">
                    📅 Event Date: <strong>{b.eventDate}</strong> • 👥 {b.numberOfGuests} Guests • 📍 {b.hall?.village}
                  </p>
                  <p className="text-xs text-gray-600">
                    Owner Contact: {b.hall?.owner?.name} ({b.hall?.owner?.phone})
                  </p>
                  {b.ownerNotes && (
                    <p className="text-xs text-[#1F7A5A] bg-[#E8F5F0] px-3 py-1.5 rounded-lg inline-block mt-1">
                      <strong>Owner Note:</strong> {b.ownerNotes}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
                  <div className="text-left sm:text-right">
                    <p className="text-lg font-extrabold text-[#0F2342]">{formatINR(b.totalAmount)}</p>
                    <p className="text-[11px] text-gray-500 capitalize">Payment: {b.paymentStatus}</p>
                  </div>
                  {b.status === 'approved' && b.paymentStatus === 'pending' && (
                    <button onClick={() => handleConfirmPayment(b.id)} className="btn-accent text-xs py-2">
                      Confirm UPI / Cash
                    </button>
                  )}
                  {b.status === 'pending' && (
                    <button onClick={() => handleCancel(b.id)} className="btn-outline text-xs py-2 text-red-600 border-red-200">
                      Cancel Request
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
