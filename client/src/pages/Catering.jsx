import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaUtensils, FaCheckCircle, FaPhoneAlt, FaPlusCircle, FaBalanceScale } from 'react-icons/fa';
import api, { formatINR } from '../services/api';
import { useAuth } from '../context/AuthContext';
import EnquiryModal from '../components/services/EnquiryModal';

export default function Catering() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dietaryType, setDietaryType] = useState('all');
  const [village, setVillage] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedService, setSelectedService] = useState(null);
  const { selectForPlan } = useAuth();

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ category: 'catering' });
    if (dietaryType !== 'all') params.append('dietaryType', dietaryType);
    if (village) params.append('village', village);
    if (maxPrice) params.append('maxPrice', maxPrice);

    api.get(`/services?${params.toString()}`)
      .then((res) => setServices(res.data.services || []))
      .catch(() => toast.error('Failed to load catering services'))
      .finally(() => setLoading(false));
  }, [dietaryType, village, maxPrice]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#0F2342] text-white rounded-3xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Module 1 • Food Management
            </span>
            <h1 className="text-3xl font-extrabold mt-1 flex items-center gap-2.5">
              <FaUtensils className="text-emerald-400" /> Catering Marketplace
            </h1>
            <p className="text-sm text-gray-300 mt-1">
              Compare local rural caterers, veg & non-veg packages, transparent per-plate pricing, and send direct enquiries.
            </p>
          </div>
          <Link to="/compare-prices?category=catering" className="btn-accent shrink-0 gap-2">
            <FaBalanceScale /> Compare Caterers
          </Link>
        </div>

        {/* Filters */}
        <div className="card-surface p-4 flex flex-wrap items-center gap-4">
          <div className="flex gap-2">
            {[
              { id: 'all', label: 'All Menus' },
              { id: 'veg', label: 'Pure Veg' },
              { id: 'non_veg', label: 'Non-Veg' },
              { id: 'both', label: 'Veg & Non-Veg' },
            ].map((d) => (
              <button
                key={d.id}
                onClick={() => setDietaryType(d.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  dietaryType === d.id ? 'bg-[#1F7A5A] text-white' : 'bg-[#FAF7F2] text-[#0F2342]'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
          <select value={village} onChange={(e) => setVillage(e.target.value)} className="input-field py-2 text-xs w-40">
            <option value="">All Locations</option>
            <option value="Haliyal">Haliyal</option>
            <option value="Kesrolli">Kesrolli</option>
            <option value="Dandeli">Dandeli</option>
            <option value="Dharwad">Dharwad</option>
          </select>
          <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="input-field py-2 text-xs w-44">
            <option value="">Any Price</option>
            <option value="300">Up to ₹300 / plate</option>
            <option value="450">Up to ₹450 / plate</option>
            <option value="50000">Up to ₹50,000 pack</option>
          </select>
        </div>

        {loading ? (
          <div className="py-12 text-center text-gray-500">Loading catering packages...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv) => (
              <div key={srv.id} className="card-surface overflow-hidden flex flex-col">
                <img
                  src={srv.images?.[0] || 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80'}
                  alt={srv.title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        srv.dietaryType === 'veg' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {srv.dietaryType === 'veg' ? 'Pure Veg' : srv.dietaryType === 'non_veg' ? 'Non-Veg' : 'Veg & Non-Veg'}
                      </span>
                      {srv.provider?.isVerified && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1F7A5A]">
                          <FaCheckCircle /> Verified Provider
                        </span>
                      )}
                    </div>
                    <h2 className="text-lg font-bold text-[#0F2342]">{srv.title}</h2>
                    <p className="text-xs font-semibold text-[#1F7A5A] mt-0.5">
                      {srv.provider?.businessName} • {srv.provider?.village}
                    </p>
                    <p className="text-xs text-gray-600 mt-2">{srv.description}</p>

                    <ul className="mt-3 space-y-1">
                      {(srv.inclusions || []).slice(0, 4).map((inc, i) => (
                        <li key={i} className="text-xs text-gray-700">✓ {inc}</li>
                      ))}
                    </ul>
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
                        Send Catering Enquiry
                      </button>
                      <button
                        onClick={() => {
                          selectForPlan('catering', srv);
                          toast.success(`Added ${srv.title} to Event Planner`);
                        }}
                        className="px-3 py-2.5 rounded-xl border border-[#0F2342]/20 text-[#0F2342] hover:bg-[#FAF7F2] text-xs font-semibold inline-flex items-center gap-1"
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
