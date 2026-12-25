import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaMapMarkerAlt, FaUsers, FaCheckCircle, FaPhoneAlt, FaCalendarAlt, FaInfoCircle } from 'react-icons/fa';
import api, { formatINR } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function HallDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, selectForPlan } = useAuth();
  const [hall, setHall] = useState(null);
  const [bookedDates, setBookedDates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [availabilityStatus, setAvailabilityStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    eventDate: '',
    startTime: '08:00',
    endTime: '22:00',
    numberOfGuests: 200,
    eventType: 'wedding',
    specialRequests: '',
    contactName: user?.name || '',
    contactEmail: user?.email || '',
    contactPhone: user?.phone || '',
    village: user?.village || 'Haliyal',
  });

  useEffect(() => {
    api.get(`/halls/${id}`)
      .then((res) => {
        setHall(res.data.hall);
        setBookedDates(res.data.bookedDates || []);
      })
      .catch(() => toast.error('Hall not found'))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        contactName: prev.contactName || user.name || '',
        contactEmail: prev.contactEmail || user.email || '',
        contactPhone: prev.contactPhone || user.phone || '',
        village: prev.village || user.village || 'Haliyal',
      }));
    }
  }, [user]);

  const checkDate = async (dateVal) => {
    setForm((prev) => ({ ...prev, eventDate: dateVal }));
    if (!dateVal) {
      setAvailabilityStatus(null);
      return;
    }
    try {
      const res = await api.get(`/halls/${id}/check-availability?date=${dateVal}`);
      setAvailabilityStatus(res.data);
    } catch {
      setAvailabilityStatus(null);
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please log in to submit a booking request');
      navigate('/login');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/bookings', {
        hallId: parseInt(id, 10),
        ...form,
      });
      toast.success('Booking request submitted! Awaiting hall owner approval.');
      navigate('/my-bookings');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not submit booking request');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="py-20 text-center text-gray-500">Loading hall details...</div>;
  if (!hall) return <div className="py-20 text-center text-gray-500">Hall not found.</div>;

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/halls" className="text-sm font-semibold text-[#1F7A5A] hover:underline">
          ← Back to Explore Halls
        </Link>

        <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Hall Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card-surface overflow-hidden">
              <img
                src={hall.images?.[0] || 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80'}
                alt={hall.name}
                className="w-full h-72 sm:h-96 object-cover"
              />
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2342]">{hall.name}</h1>
                  {hall.isVerified && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F5F0] text-[#1F7A5A] text-xs font-bold">
                      <FaCheckCircle /> Admin Verified
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 flex items-center gap-1.5 mt-2">
                  <FaMapMarkerAlt className="text-[#1F7A5A]" /> {hall.address} ({hall.village}, {hall.district})
                </p>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#FAF7F2] border border-[#E5DDD0]">
                  <div>
                    <p className="text-xs text-gray-500">Full-Day Rate</p>
                    <p className="text-lg font-extrabold text-[#0F2342]">{formatINR(hall.price)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Guest Capacity</p>
                    <p className="text-lg font-extrabold text-[#0F2342] flex items-center gap-1">
                      <FaUsers className="w-4 h-4 text-[#1F7A5A]" /> {hall.capacity}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Dining Hall</p>
                    <p className="text-sm font-bold text-[#0F2342] mt-1">{hall.diningHall ? 'Included' : 'Optional'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Power Backup</p>
                    <p className="text-sm font-bold text-[#0F2342] mt-1">{hall.generatorBackup ? 'Generator Ready' : 'Standard'}</p>
                  </div>
                </div>

                <h2 className="text-lg font-bold text-[#0F2342] mt-6 mb-2">About This Community Hall</h2>
                <p className="text-sm text-gray-600 leading-relaxed">{hall.description}</p>

                <h2 className="text-lg font-bold text-[#0F2342] mt-6 mb-3">Facilities & Amenities</h2>
                <div className="flex flex-wrap gap-2">
                  {(hall.amenities || []).map((am, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] text-xs font-medium text-[#0F2342]">
                      ✓ {am}
                    </span>
                  ))}
                </div>

                {hall.owner && (
                  <div className="mt-6 p-4 rounded-2xl bg-[#EEF3FA] flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#1B365D] uppercase">Direct Hall Owner Contact (No Broker)</p>
                      <p className="text-sm font-bold text-[#0F2342] mt-0.5">{hall.owner.name}</p>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-semibold text-[#0F2342]">
                      <FaPhoneAlt className="text-[#1F7A5A]" /> {hall.owner.phone || '+91 98451 22334'}
                    </div>
                  </div>
                )}

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => {
                      selectForPlan('hall', hall);
                      toast.success('Added hall to your Event Coordination Planner');
                    }}
                    className="btn-outline text-xs"
                  >
                    + Save Hall to Event Coordination Planner
                  </button>
                </div>
              </div>
            </div>

            {bookedDates.length > 0 && (
              <div className="card-surface p-6">
                <h3 className="font-bold text-[#0F2342] text-sm mb-3">Upcoming Booked / Requested Dates</h3>
                <div className="flex flex-wrap gap-2">
                  {bookedDates.map((b) => (
                    <span key={b.id} className="px-3 py-1 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800">
                      {b.eventDate} ({b.status})
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Booking Request Form */}
          <div className="card-surface p-6 h-fit sticky top-24">
            <h2 className="text-xl font-bold text-[#0F2342] flex items-center gap-2">
              <FaCalendarAlt className="text-[#1F7A5A]" /> Request Hall Booking
            </h2>
            <p className="text-xs text-gray-500 mt-1 mb-4">
              Booking requests are reviewed by the hall owner before confirmation.
            </p>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F2342] mb-1">Select Event Date</label>
                <input
                  type="date"
                  required
                  value={form.eventDate}
                  onChange={(e) => checkDate(e.target.value)}
                  className="input-field text-sm"
                />
                {availabilityStatus && (
                  <p className={`text-xs mt-1.5 font-semibold ${availabilityStatus.available ? 'text-[#1F7A5A]' : 'text-red-600'}`}>
                    {availabilityStatus.available
                      ? '✓ Date is available for booking request'
                      : `✕ Unavailable: ${availabilityStatus.reason}`}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#0F2342] mb-1">Event Type</label>
                  <select
                    value={form.eventType}
                    onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                    className="input-field text-sm"
                  >
                    <option value="wedding">Wedding</option>
                    <option value="engagement">Engagement</option>
                    <option value="naming_ceremony">Naming Ceremony</option>
                    <option value="community_meeting">Community Meeting</option>
                    <option value="cultural">Cultural Event</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F2342] mb-1">Guests (Max {hall.capacity})</label>
                  <input
                    type="number"
                    min="1"
                    max={hall.capacity}
                    required
                    value={form.numberOfGuests}
                    onChange={(e) => setForm({ ...form, numberOfGuests: e.target.value })}
                    className="input-field text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F2342] mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  className="input-field text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#0F2342] mb-1">Phone</label>
                  <input
                    type="tel"
                    required
                    value={form.contactPhone}
                    onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                    className="input-field text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F2342] mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={form.contactEmail}
                    onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                    className="input-field text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F2342] mb-1">Special Requests</label>
                <textarea
                  rows="2"
                  value={form.specialRequests}
                  onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                  placeholder="Dining timing, water drums, stage setup notes..."
                  className="input-field text-sm"
                />
              </div>

              <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] flex items-center justify-between text-sm">
                <span className="text-gray-600">Estimated Hall Rent</span>
                <span className="font-extrabold text-[#0F2342]">{formatINR(hall.price)}</span>
              </div>

              <button
                type="submit"
                disabled={submitting || (availabilityStatus && !availabilityStatus.available)}
                className="w-full btn-accent py-3 text-sm disabled:opacity-50"
              >
                {submitting ? 'Submitting Request...' : 'Send Booking Request'}
              </button>

              <p className="text-[11px] text-gray-500 flex items-start gap-1.5">
                <FaInfoCircle className="mt-0.5 shrink-0 text-[#1F7A5A]" />
                <span>Requests start as Pending. The hall owner will approve or reject your request.</span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
