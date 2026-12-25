import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaChartPie, FaUsers, FaBuilding, FaUserTie, FaExclamationTriangle } from 'react-icons/fa';
import DashboardLayout from '../../components/layout/DashboardLayout';
import api, { formatINR } from '../../services/api';

export const adminNavItems = [
  { path: '/admin', label: 'Admin Overview', icon: <FaChartPie /> },
  { path: '/admin/users', label: 'User Management', icon: <FaUsers /> },
  { path: '/admin/halls', label: 'Hall Verification', icon: <FaBuilding /> },
  { path: '/admin/providers', label: 'Provider Verification', icon: <FaUserTie /> },
  { path: '/admin/complaints', label: 'Complaints & Reports', icon: <FaExclamationTriangle /> },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => {
    api.get('/admin/stats').then((r) => {
      setStats(r.data.stats);
      setRecentBookings(r.data.recentBookings || []);
    }).catch(() => {});
  }, []);

  return (
    <DashboardLayout
      title="Admin Control Center"
      subtitle="Verify halls and service providers, monitor bookings, and resolve complaints"
      navItems={adminNavItems}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Total Users</p>
            <p className="text-3xl font-extrabold text-[#0F2342] mt-1">{stats?.totalUsers ?? '—'}</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Total Halls</p>
            <p className="text-3xl font-extrabold text-[#0F2342] mt-1">{stats?.totalHalls ?? '—'}</p>
            <p className="text-xs text-amber-600 font-semibold mt-1">{stats?.pendingHalls ?? 0} pending verify</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Service Providers</p>
            <p className="text-3xl font-extrabold text-[#0F2342] mt-1">{stats?.totalProviders ?? '—'}</p>
            <p className="text-xs text-amber-600 font-semibold mt-1">{stats?.pendingProviders ?? 0} pending verify</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Total Bookings</p>
            <p className="text-3xl font-extrabold text-[#1F7A5A] mt-1">{stats?.totalBookings ?? '—'}</p>
            <p className="text-xs text-gray-500 mt-1">{stats?.pendingBookings ?? 0} pending owner</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Open Complaints</p>
            <p className="text-3xl font-extrabold text-red-600 mt-1">{stats?.openReports ?? '—'}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/admin/halls" className="card-surface p-5 hover:border-[#1F7A5A] transition">
            <h3 className="font-bold text-[#0F2342]">Verify Community Halls →</h3>
            <p className="text-xs text-gray-500 mt-1">Approve or reject hall listings submitted by owners.</p>
          </Link>
          <Link to="/admin/providers" className="card-surface p-5 hover:border-[#1F7A5A] transition">
            <h3 className="font-bold text-[#0F2342]">Verify Service Providers →</h3>
            <p className="text-xs text-gray-500 mt-1">Grant verified badges to trusted rural providers.</p>
          </Link>
          <Link to="/admin/complaints" className="card-surface p-5 hover:border-[#1F7A5A] transition">
            <h3 className="font-bold text-[#0F2342]">Resolve Complaints →</h3>
            <p className="text-xs text-gray-500 mt-1">Handle pricing issues or broker interference reports.</p>
          </Link>
        </div>

        <div className="card-surface overflow-hidden">
          <div className="p-5 border-b border-[#E5DDD0]">
            <h2 className="font-bold text-[#0F2342]">Recent Platform Booking Activity</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FAF7F2] text-xs uppercase text-gray-500">
                <tr>
                  <th className="p-4">Hall</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Event Date</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DDD0]">
                {recentBookings.map((b) => (
                  <tr key={b.id}>
                    <td className="p-4 font-semibold text-[#0F2342]">{b.hall?.name}</td>
                    <td className="p-4">{b.customer?.name}</td>
                    <td className="p-4">{b.eventDate}</td>
                    <td className="p-4 font-semibold">{formatINR(b.totalAmount)}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize bg-[#EEF3FA] text-[#0F2342]">
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
