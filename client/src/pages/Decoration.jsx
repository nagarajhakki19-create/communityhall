import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaPalette, FaCheckCircle, FaPhoneAlt, FaPlusCircle, FaBalanceScale } from 'react-icons/fa';
import api, { formatINR } from '../services/api';
import { useAuth } from '../context/AuthContext';
import EnquiryModal from '../components/services/EnquiryModal';

export default function Decoration() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [village, setVillage] = useState('');
  const [selectedService, setSelectedService] = useState(null);
  const { selectForPlan } = useAuth();

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ category: 'decoration' });
    if (village) params.append('village', village);

    api.get(`/services?${params.toString()}`)
      .then((res) => setServices(res.data.services || []))
      .catch(() => toast.error('Failed to load decoration services'))
      .finally(() => setLoading(false));
  }, [village]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#0F2342] text-white rounded-3xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Pandal, Mandap & Stage Decor
            </span>
            <h1 className="text-3xl font-extrabold mt-1 flex items-center gap-2.5">
              <FaPalette className="text-emerald-400" /> Decoration Marketplace
            </h1>
            <p className="text-sm text-gray-300 mt-1">
              Transparent stage decoration, waterproof village pandals, and floral mandap packages with zero broker fees.
            </p>
          </div>
          <Link to="/compare-prices?category=decoration" className="btn-accent shrink-0 gap-2">
            <FaBalanceScale /> Compare Decor Packages
          </Link>
        </div>

        <div className="card-surface p-4 flex items-center justify-between gap-4">
          <p className="text-xs font-semibold text-gray-600">{services.length} Decoration Packages Available</p>
          <select value={village} onChange={(e) => setVillage(e.target.value)} className="input-field py-2 text-xs w-48">
            <option value="">All Locations</option>
            <option value="Haliyal">Haliyal</option>
            <option value="Kesrolli">Kesrolli</option>
            <option value="Dandeli">Dandeli</option>
            <option value="Uttara Kannada">Uttara Kannada</option>
          </select>
        </div>

        {loading ? (
          <div className="py-12 text-center text-gray-500">Loading decoration services...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((srv) => (
              <div key={srv.id} className="card-surface overflow-hidden flex flex-col sm:flex-row">
                <img
                  src={srv.images?.[0] || 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80'}
                  alt={srv.title}
                  className="w-full sm:w-48 h-48 sm:h-auto object-cover shrink-0"
                />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#1F7A5A]">{srv.provider?.businessName}</span>
                      {srv.provider?.isVerified && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1F7A5A]">
                          <FaCheckCircle /> Verified
                        </span>
                      )}
                    </div>
                    <h2 className="text-lg font-bold text-[#0F2342] mt-1">{srv.title}</h2>
                    <p className="text-xs text-gray-500">{srv.provider?.village}, {srv.provider?.district}</p>
                    <p className="text-xs text-gray-600 mt-2">{srv.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {(srv.inclusions || []).map((inc, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-[#FAF7F2] border border-[#E5DDD0] text-[11px] text-[#0F2342]">
                          ✓ {inc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-lg font-extrabold text-[#0F2342]">{formatINR(srv.price)}</span>
                      <span className="text-xs text-gray-500"> / package</span>
                      <p className="text-[11px] text-gray-500 flex items-center gap-1">
                        <FaPhoneAlt className="text-[#1F7A5A]" /> {srv.provider?.phone}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setSelectedService(srv)} className="btn-accent text-xs py-2 px-4">
                        Enquire
                      </button>
                      <button
                        onClick={() => {
                          selectForPlan('decoration', srv);
                          toast.success(`Added ${srv.title} to Event Planner`);
                        }}
                        className="px-3 py-2 rounded-xl border border-[#0F2342]/20 text-xs font-semibold text-[#0F2342] inline-flex items-center gap-1"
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
