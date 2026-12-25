import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaCalendarAlt, FaClipboardList, FaEnvelopeOpenText, FaBuilding,
  FaUtensils, FaPalette, FaBus, FaBalanceScale, FaExclamationCircle
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import api, { formatINR } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export const customerNavItems = [
  { path: '/dashboard', label: 'Customer Overview', icon: <FaClipboardList /> },
  { path: '/my-bookings', label: 'My Bookings', icon: <FaCalendarAlt /> },
  { path: '/booking-requests', label: 'Booking Requests', icon: <FaBuilding /> },
  { path: '/enquiries', label: 'Service Enquiries', icon: <FaEnvelopeOpenText /> },
  { path: '/services/planning', label: 'Event Planner', icon: <FaClipboardList /> },
  { path: '/catering', label: 'Catering Marketplace', icon: <FaUtensils /> },
  { path: '/decoration', label: 'Decoration Marketplace', icon: <FaPalette /> },
  { path: '/transportation', label: 'Transportation', icon: <FaBus /> },
  { path: '/compare-prices', label: 'Price Comparison', icon: <FaBalanceScale /> },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportForm, setReportForm] = useState({ subject: '', category: 'pricing_issue', description: '' });

  useEffect(() => {
    api.get('/bookings').then((r) => setBookings(r.data.bookings || [])).catch(() => {});
    api.get('/enquiries/customer').then((r) => setEnquiries(r.data.enquiries || [])).catch(() => {});
  }, []);

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/reports', reportForm);
      toast.success('Complaint submitted to Admin');
      setShowReportModal(false);
      setReportForm({ subject: '', category: 'pricing_issue', description: '' });
    } catch {
      toast.error('Failed to submit complaint');
    }
  };

  const pendingCount = bookings.filter((b) => b.status === 'pending').length;
  const approvedCount = bookings.filter((b) => ['approved', 'confirmed'].includes(b.status)).length;
  const respondedEnquiries = enquiries.filter((e) => e.status === 'responded').length;

  return (
    <DashboardLayout
      title={`Welcome, ${user?.name || 'Customer'}`}
      subtitle="Plan your rural event, track hall approvals, and manage direct provider enquiries"
      navItems={customerNavItems}
    >
      <div className="space-y-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Total Hall Bookings</p>
            <p className="text-3xl font-extrabold text-[#0F2342] mt-1">{bookings.length}</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Approved Bookings</p>
            <p className="text-3xl font-extrabold text-[#1F7A5A] mt-1">{approvedCount}</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Pending Owner Approval</p>
            <p className="text-3xl font-extrabold text-amber-600 mt-1">{pendingCount}</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Provider Quotes Received</p>
            <p className="text-3xl font-extrabold text-[#0F2342] mt-1">{respondedEnquiries} / {enquiries.length}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card-surface p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-[#0F2342]">Quick Event Actions</h2>
            <p className="text-xs text-gray-500">Explore halls, compare service rates, or report an issue.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/halls" className="btn-navy text-xs py-2">Find Community Hall</Link>
            <Link to="/services/planning" className="btn-accent text-xs py-2">Open Event Planner</Link>
            <button onClick={() => setShowReportModal(true)} className="btn-outline text-xs py-2 gap-1.5">
              <FaExclamationCircle className="text-amber-600" /> Report Issue
            </button>
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="card-surface overflow-hidden">
          <div className="p-5 border-b border-[#E5DDD0] flex items-center justify-between">
            <h2 className="font-bold text-[#0F2342]">Recent Hall Booking Requests</h2>
            <Link to="/my-bookings" className="text-xs font-semibold text-[#1F7A5A] hover:underline">View All →</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FAF7F2] text-xs uppercase text-gray-500">
                <tr>
                  <th className="p-4">Community Hall</th>
                  <th className="p-4">Event Date</th>
                  <th className="p-4">Guests</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DDD0]">
                {bookings.slice(0, 5).map((b) => (
                  <tr key={b.id}>
                    <td className="p-4 font-semibold text-[#0F2342]">{b.hall?.name}</td>
                    <td className="p-4 text-gray-600">{b.eventDate}</td>
                    <td className="p-4 text-gray-600">{b.numberOfGuests}</td>
                    <td className="p-4 font-semibold">{formatINR(b.totalAmount)}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                        b.status === 'approved' || b.status === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : b.status === 'rejected' || b.status === 'cancelled'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr><td colSpan="5" className="p-6 text-center text-gray-500">No bookings yet. Explore community halls to get started!</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#0F2342]">Submit Complaint / Report to Admin</h3>
            <form onSubmit={handleReportSubmit} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Subject (e.g., Price mismatch)"
                value={reportForm.subject}
                onChange={(e) => setReportForm({ ...reportForm, subject: e.target.value })}
                className="input-field text-sm"
              />
              <select
                value={reportForm.category}
                onChange={(e) => setReportForm({ ...reportForm, category: e.target.value })}
                className="input-field text-sm"
              >
                <option value="pricing_issue">Pricing Issue</option>
                <option value="broker_interference">Broker Interference</option>
                <option value="service_quality">Service Quality</option>
                <option value="fake_listing">Fake Listing</option>
                <option value="other">Other</option>
              </select>
              <textarea
                rows="3"
                required
                placeholder="Describe the issue..."
                value={reportForm.description}
                onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                className="input-field text-sm"
              />
              <div className="flex gap-2">
                <button type="button" onClick={() => setShowReportModal(false)} className="flex-1 btn-outline text-sm">Cancel</button>
                <button type="submit" className="flex-1 btn-navy text-sm">Submit Report</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
