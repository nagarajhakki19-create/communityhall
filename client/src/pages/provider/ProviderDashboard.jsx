import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBriefcase, FaEnvelopeOpenText, FaChartBar, FaCheckCircle } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import api from '../../services/api';

export const providerNavItems = [
  { path: '/provider/dashboard', label: 'Provider Overview', icon: <FaChartBar /> },
  { path: '/provider/services', label: 'Manage Services', icon: <FaBriefcase /> },
  { path: '/provider/enquiries', label: 'Customer Enquiries', icon: <FaEnvelopeOpenText /> },
];

export default function ProviderDashboard() {
  const [provider, setProvider] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ businessName: '', description: '', village: '', phone: '', whatsapp: '', categories: [] });

  const loadData = () => {
    api.get('/providers/me').then((r) => {
      const p = r.data.provider;
      setProvider(p);
      setForm({
        businessName: p.businessName || '',
        description: p.description || '',
        village: p.village || '',
        phone: p.phone || '',
        whatsapp: p.whatsapp || '',
        categories: p.categories || [],
      });
    });
    api.get('/enquiries/provider').then((r) => setEnquiries(r.data.enquiries || []));
  };

  useEffect(() => {
    loadData();
  }, []);

  const toggleCat = (cat) => {
    setForm((prev) => {
      const exists = prev.categories.includes(cat);
      const next = exists ? prev.categories.filter((c) => c !== cat) : [...prev.categories, cat];
      return { ...prev, categories: next.length ? next : [cat] };
    });
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await api.put('/providers/me', form);
      toast.success('Business profile updated');
      setEditing(false);
      loadData();
    } catch {
      toast.error('Failed to update profile');
    }
  };

  const pendingEnq = enquiries.filter((e) => e.status === 'pending').length;

  return (
    <DashboardLayout
      title={provider?.businessName || 'Service Provider Dashboard'}
      subtitle="Manage your service categories, transparent packages, and direct customer enquiries"
      navItems={providerNavItems}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Active Services</p>
            <p className="text-3xl font-extrabold text-[#0F2342] mt-1">{provider?.services?.length || 0}</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Pending Enquiries</p>
            <p className="text-3xl font-extrabold text-amber-600 mt-1">{pendingEnq}</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Total Enquiries</p>
            <p className="text-3xl font-extrabold text-[#1F7A5A] mt-1">{enquiries.length}</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase">Verification Status</p>
            <p className="text-lg font-bold text-[#1F7A5A] mt-2 flex items-center gap-1.5">
              {provider?.isVerified ? <><FaCheckCircle /> Verified</> : 'Pending Admin Review'}
            </p>
          </div>
        </div>

        {/* Business Profile */}
        <div className="card-surface p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg text-[#0F2342]">Business Profile (Multi-Category Supported)</h2>
            <button onClick={() => setEditing(!editing)} className="btn-outline text-xs py-1.5">
              {editing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          {editing ? (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Business Name"
                  value={form.businessName}
                  onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                  className="input-field text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Village / Town"
                  value={form.village}
                  onChange={(e) => setForm({ ...form, village: e.target.value })}
                  className="input-field text-sm"
                />
                <input
                  type="tel"
                  required
                  placeholder="Direct Phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="input-field text-sm"
                />
                <input
                  type="tel"
                  placeholder="WhatsApp Number"
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  className="input-field text-sm"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#0F2342] mb-1.5">Service Categories:</p>
                <div className="flex flex-wrap gap-2">
                  {['catering', 'decoration', 'transportation'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleCat(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize border ${
                        form.categories.includes(cat) ? 'bg-[#1F7A5A] text-white border-[#1F7A5A]' : 'bg-white text-[#0F2342]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                rows="3"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="input-field text-sm"
              />
              <button type="submit" className="btn-accent text-xs">Save Business Profile</button>
            </form>
          ) : (
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>Categories:</strong> {(provider?.categories || []).join(', ')}</p>
              <p><strong>Location:</strong> {provider?.village}, {provider?.district}</p>
              <p><strong>Direct Contact:</strong> {provider?.phone} {provider?.whatsapp ? `| WhatsApp: ${provider.whatsapp}` : ''}</p>
              <p className="text-gray-600">{provider?.description}</p>
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <Link to="/provider/services" className="btn-navy text-xs">Manage Service Packages</Link>
          <Link to="/provider/enquiries" className="btn-accent text-xs">View Customer Enquiries</Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
