import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { FaPlus, FaTrash, FaCheckCircle } from 'react-icons/fa';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { ownerNavItems } from './OwnerDashboard';
import api, { formatINR } from '../../services/api';

export default function ManageHalls() {
  const [halls, setHalls] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    village: 'Haliyal',
    district: 'Uttara Kannada',
    address: '',
    capacity: 400,
    price: 25000,
    description: '',
    imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80',
    amenitiesText: 'Dining Hall, Generator Backup, Parking',
  });

  const loadHalls = () => {
    api.get('/halls/owner/my-halls').then((r) => setHalls(r.data.halls || []));
  };

  useEffect(() => {
    loadHalls();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/halls', {
        ...form,
        images: [form.imageUrl],
        amenities: form.amenitiesText.split(',').map((s) => s.trim()).filter(Boolean),
      });
      toast.success('Hall added and submitted for Admin verification!');
      setShowForm(false);
      loadHalls();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create hall');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/halls/${id}`);
      toast.success('Hall removed');
      loadHalls();
    } catch {
      toast.error('Failed to delete hall');
    }
  };

  return (
    <DashboardLayout
      title="Manage Community Halls"
      subtitle="Add, update, and manage your hall listings, capacity, and pricing"
      navItems={ownerNavItems}
    >
      <div className="space-y-6">
        <div className="flex justify-end">
          <button onClick={() => setShowForm(!showForm)} className="btn-accent text-xs gap-1.5">
            <FaPlus /> {showForm ? 'Close Form' : 'Add New Community Hall'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} className="card-surface p-6 space-y-4">
            <h2 className="font-bold text-lg text-[#0F2342]">Add New Hall Listing</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Hall Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field text-sm"
              />
              <input
                type="text"
                required
                placeholder="Village / Town (e.g., Haliyal)"
                value={form.village}
                onChange={(e) => setForm({ ...form, village: e.target.value })}
                className="input-field text-sm"
              />
              <input
                type="text"
                required
                placeholder="Full Address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="input-field text-sm"
              />
              <input
                type="text"
                required
                placeholder="District"
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
                className="input-field text-sm"
              />
              <input
                type="number"
                required
                placeholder="Capacity (Guests)"
                value={form.capacity}
                onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                className="input-field text-sm"
              />
              <input
                type="number"
                required
                placeholder="Daily Price (₹)"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="input-field text-sm"
              />
            </div>
            <input
              type="text"
              placeholder="Photo URL"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              className="input-field text-sm"
            />
            <input
              type="text"
              placeholder="Amenities (comma-separated)"
              value={form.amenitiesText}
              onChange={(e) => setForm({ ...form, amenitiesText: e.target.value })}
              className="input-field text-sm"
            />
            <textarea
              rows="3"
              required
              placeholder="Describe the community hall..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field text-sm"
            />
            <button type="submit" className="btn-navy text-sm">Save Hall Listing</button>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {halls.filter((h) => h.isActive).map((hall) => (
            <div key={hall.id} className="card-surface overflow-hidden flex flex-col">
              <img
                src={hall.images?.[0] || 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80'}
                alt={hall.name}
                className="w-full h-44 object-cover"
              />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-[#0F2342] text-lg">{hall.name}</h3>
                    {hall.isVerified ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F7A5A]">
                        <FaCheckCircle /> Verified
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-amber-600">{hall.verificationStatus}</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{hall.village}, {hall.district} • Capacity: {hall.capacity}</p>
                  <p className="text-base font-extrabold text-[#0F2342] mt-2">{formatINR(hall.price)} / day</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
                  <button onClick={() => handleDelete(hall.id)} className="text-xs text-red-600 hover:underline flex items-center gap-1">
                    <FaTrash /> Remove Listing
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
