import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { FaPlus, FaTrash } from 'react-icons/fa';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { providerNavItems } from './ProviderDashboard';
import api, { formatINR } from '../../services/api';

export default function ManageServices() {
  const [services, setServices] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    category: 'catering',
    title: '',
    description: '',
    pricingUnit: 'per_person',
    price: 300,
    dietaryType: 'veg',
    vehicleType: '',
    passengerCapacity: '',
    pickupAreas: '',
    destinationAreas: '',
    inclusionsText: '',
  });

  const loadServices = () => {
    api.get('/services/my').then((r) => setServices(r.data.services || []));
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/services', {
        ...form,
        inclusions: form.inclusionsText.split(',').map((s) => s.trim()).filter(Boolean),
      });
      toast.success('Service package added!');
      setShowForm(false);
      loadServices();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add service');
    }
  };

  const toggleAvailability = async (srv) => {
    try {
      await api.put(`/services/${srv.id}`, { isAvailable: !srv.isAvailable });
      toast.success('Availability updated');
      loadServices();
    } catch {
      toast.error('Failed to update');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/services/${id}`);
      toast.success('Service deleted');
      loadServices();
    } catch {
      toast.error('Failed to delete');
    }
  };

  return (
    <DashboardLayout
      title="Manage Services & Packages"
      subtitle="Add transparent pricing packages across Catering, Decoration, and Transportation"
      navItems={providerNavItems}
    >
      <div className="space-y-6">
        <div className="flex justify-end">
          <button onClick={() => setShowForm(!showForm)} className="btn-accent text-xs gap-1.5">
            <FaPlus /> {showForm ? 'Close Form' : 'Add Service Package'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} className="card-surface p-6 space-y-4">
            <h2 className="font-bold text-lg text-[#0F2342]">Add New Service</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="input-field text-sm"
              >
                <option value="catering">Catering & Food</option>
                <option value="decoration">Decoration & Pandal</option>
                <option value="transportation">Transportation</option>
              </select>
              <select
                value={form.pricingUnit}
                onChange={(e) => setForm({ ...form, pricingUnit: e.target.value })}
                className="input-field text-sm"
              >
                <option value="per_person">Per Person (Plate)</option>
                <option value="per_package">Per Package</option>
                <option value="per_trip">Per Trip</option>
                <option value="per_day">Per Day</option>
              </select>
              <input
                type="number"
                required
                placeholder="Price (₹)"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="input-field text-sm"
              />
            </div>

            <input
              type="text"
              required
              placeholder="Service / Package Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="input-field text-sm"
            />

            {form.category === 'catering' && (
              <select
                value={form.dietaryType}
                onChange={(e) => setForm({ ...form, dietaryType: e.target.value })}
                className="input-field text-sm"
              >
                <option value="veg">Pure Veg</option>
                <option value="non_veg">Non-Veg</option>
                <option value="both">Both Veg & Non-Veg</option>
              </select>
            )}

            {form.category === 'transportation' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Vehicle Type (e.g., 32-Seater Bus)"
                  value={form.vehicleType}
                  onChange={(e) => setForm({ ...form, vehicleType: e.target.value })}
                  className="input-field text-sm"
                />
                <input
                  type="number"
                  placeholder="Passenger Capacity"
                  value={form.passengerCapacity}
                  onChange={(e) => setForm({ ...form, passengerCapacity: e.target.value })}
                  className="input-field text-sm"
                />
                <input
                  type="text"
                  placeholder="Pickup Areas (e.g., Haliyal, Kesrolli)"
                  value={form.pickupAreas}
                  onChange={(e) => setForm({ ...form, pickupAreas: e.target.value })}
                  className="input-field text-sm"
                />
                <input
                  type="text"
                  placeholder="Destination Areas (e.g., Dandeli, Dharwad)"
                  value={form.destinationAreas}
                  onChange={(e) => setForm({ ...form, destinationAreas: e.target.value })}
                  className="input-field text-sm"
                />
              </div>
            )}

            <input
              type="text"
              placeholder="Inclusions (comma-separated, e.g., 2 Sweets, Jolada Rotti, Staff)"
              value={form.inclusionsText}
              onChange={(e) => setForm({ ...form, inclusionsText: e.target.value })}
              className="input-field text-sm"
            />

            <textarea
              rows="3"
              required
              placeholder="Description..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field text-sm"
            />

            <button type="submit" className="btn-navy text-sm">Publish Service</button>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((srv) => (
            <div key={srv.id} className="card-surface p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#EEF3FA] text-[#0F2342] text-xs font-bold capitalize">
                    {srv.category}
                  </span>
                  <button
                    onClick={() => toggleAvailability(srv)}
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      srv.isAvailable ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {srv.isAvailable ? 'Available' : 'Unavailable'}
                  </button>
                </div>
                <h3 className="font-bold text-lg text-[#0F2342] mt-2">{srv.title}</h3>
                <p className="text-xs text-gray-600 mt-1">{srv.description}</p>
                <p className="text-lg font-extrabold text-[#1F7A5A] mt-3">
                  {formatINR(srv.price)} <span className="text-xs font-normal text-gray-500">/ {srv.pricingUnit?.replace('_', ' ')}</span>
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
                <button onClick={() => handleDelete(srv.id)} className="text-xs text-red-600 hover:underline flex items-center gap-1">
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
