import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaBus, FaUsers, FaMapMarkerAlt, FaCheckCircle, FaPhoneAlt, FaPlusCircle, FaBalanceScale } from 'react-icons/fa';
import api, { formatINR } from '../services/api';
import { useAuth } from '../context/AuthContext';
import EnquiryModal from '../components/services/EnquiryModal';

export default function Transportation() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [minCapacity, setMinCapacity] = useState('');
  const [village, setVillage] = useState('');
  const [selectedService, setSelectedService] = useState(null);
  const { selectForPlan } = useAuth();

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ category: 'transportation' });
    if (minCapacity) params.append('minCapacity', minCapacity);
    if (village) params.append('village', village);

    api.get(`/services?${params.toString()}`)
      .then((res) => setServices(res.data.services || []))
      .catch(() => toast.error('Failed to load transportation services'))
      .finally(() => setLoading(false));
  }, [minCapacity, village]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#0F2342] text-white rounded-3xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Module 5 • Transportation Management
            </span>
            <h1 className="text-3xl font-extrabold mt-1 flex items-center gap-2.5">
              <FaBus className="text-emerald-400" /> Rural Guest Transportation Marketplace
            </h1>
            <p className="text-sm text-gray-300 mt-1 max-w-2xl">
              Book buses, tempo travellers, bridal SUVs, and village shuttles with clear per-trip rates and pickup routes.
            </p>
          </div>
          <Link to="/compare-prices?category=transportation" className="btn-accent shrink-0 gap-2">
            <FaBalanceScale /> Compare Vehicle Rates
          </Link>
        </div>

        {/* Filters */}
        <div className="card-surface p-4 flex flex-wrap items-center gap-4">
          <select value={minCapacity} onChange={(e) => setMinCapacity(e.target.value)} className="input-field py-2 text-xs w-48">
            <option value="">Any Passenger Capacity</option>
            <option value="7">7+ Passengers (SUV)</option>
            <option value="12">12+ Passengers (Shuttle)</option>
            <option value="17">17+ Passengers (Tempo Traveller)</option>
            <option value="32">32+ Passengers (Mini Bus / Bus)</option>
          </select>
          <select value={village} onChange={(e) => setVillage(e.target.value)} className="input-field py-2 text-xs w-48">
            <option value="">All Base Locations</option>
            <option value="Haliyal">Haliyal</option>
            <option value="Kesrolli">Kesrolli</option>
            <option value="Dharwad">Dharwad</option>
          </select>
        </div>

        {loading ? (
          <div className="py-12 text-center text-gray-500">Loading transport options...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv) => (
              <div key={srv.id} className="card-surface overflow-hidden flex flex-col">
                <img
                  src={srv.images?.[0] || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80'}
                  alt={srv.title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EEF3FA] text-[#0F2342] text-[11px] font-bold">
                        {srv.vehicleType || 'Vehicle'}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        srv.isAvailable ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'
                      }`}>
                        {srv.isAvailable ? 'Available' : 'Busy'}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#0F2342]">{srv.title}</h2>
                    <p className="text-xs font-semibold text-[#1F7A5A] flex items-center gap-1 mt-0.5">
                      {srv.provider?.businessName}
                      {srv.provider?.isVerified && <FaCheckCircle className="w-3 h-3" />}
                    </p>
                    <div className="mt-3 space-y-1.5 text-xs text-gray-600 bg-[#FAF7F2] p-3 rounded-xl border border-[#E5DDD0]">
                      <p className="flex items-center gap-1.5">
                        <FaUsers className="text-[#1F7A5A]" />
                        <strong>Capacity:</strong> {srv.passengerCapacity} Passengers
                      </p>
                      <p className="flex items-start gap-1.5">
                        <FaMapMarkerAlt className="text-[#1F7A5A] mt-0.5 shrink-0" />
                        <span><strong>Pickup:</strong> {srv.pickupAreas}</span>
                      </p>
                      <p className="flex items-start gap-1.5">
                        <FaMapMarkerAlt className="text-[#0F2342] mt-0.5 shrink-0" />
                        <span><strong>Routes:</strong> {srv.destinationAreas}</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-gray-100 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xl font-extrabold text-[#0F2342]">{formatINR(srv.price)}</span>
                        <span className="text-xs text-gray-500"> / {srv.pricingUnit?.replace('_', ' ')}</span>
                      </div>
                      <span className="text-xs text-gray-600 flex items-center gap-1">
                        <FaPhoneAlt className="text-[#1F7A5A]" /> {srv.provider?.phone}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedService(srv)}
                        className="flex-1 btn-accent text-xs py-2.5"
                      >
                        Send Travel Enquiry
                      </button>
                      <button
                        onClick={() => {
                          selectForPlan('transportation', srv);
                          toast.success(`Added ${srv.title} to Event Planner`);
                        }}
                        className="px-3 py-2.5 rounded-xl border border-[#0F2342]/20 text-xs font-semibold text-[#0F2342] inline-flex items-center gap-1"
                      >
                        <FaPlusCircle /> Plan
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <EnquiryModal service={selectedService} onClose={() => setSelectedService(null)} />
    </div>
  );
}
