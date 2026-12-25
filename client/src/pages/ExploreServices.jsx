import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaUtensils, FaPalette, FaBus, FaCheckCircle, FaPhoneAlt, FaMapMarkerAlt, FaBalanceScale } from 'react-icons/fa';
import api from '../services/api';

export default function ExploreServices() {
  const [providers, setProviders] = useState([]);
  const [category, setCategory] = useState('');
  const [village, setVillage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (village) params.append('village', village);

    api.get(`/providers?${params.toString()}`)
      .then((res) => setProviders(res.data.providers || []))
      .finally(() => setLoading(false));
  }, [category, village]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#0F2342] text-white rounded-3xl p-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
            Module 3 • Direct Customer-Provider Network (Zero Brokers)
          </span>
          <h1 className="text-3xl font-extrabold mt-1">Explore Local Service Providers</h1>
          <p className="text-sm text-gray-300 mt-1 max-w-2xl">
            Connect directly with verified rural caterers, pandal decorators, and guest transport providers with transparent rates.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link to="/catering" className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 transition flex items-center gap-3">
              <FaUtensils className="w-6 h-6 text-emerald-300" />
              <div>
                <p className="font-bold text-sm">Catering Marketplace</p>
                <p className="text-xs text-gray-300">Veg & Non-Veg Packages →</p>
              </div>
            </Link>
            <Link to="/decoration" className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 transition flex items-center gap-3">
              <FaPalette className="w-6 h-6 text-emerald-300" />
              <div>
                <p className="font-bold text-sm">Decoration & Pandal</p>
                <p className="text-xs text-gray-300">Mandaps & Lighting →</p>
              </div>
            </Link>
            <Link to="/transportation" className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 transition flex items-center gap-3">
              <FaBus className="w-6 h-6 text-emerald-300" />
              <div>
                <p className="font-bold text-sm">Guest Transportation</p>
                <p className="text-xs text-gray-300">Buses & Tempo Travellers →</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="card-surface p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: '', label: 'All Providers' },
              { id: 'catering', label: 'Catering' },
              { id: 'decoration', label: 'Decoration' },
              { id: 'transportation', label: 'Transportation' },
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  category === c.id ? 'bg-[#0F2342] text-white' : 'bg-[#FAF7F2] text-[#0F2342] hover:bg-[#EFE8DC]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <select
              value={village}
              onChange={(e) => setVillage(e.target.value)}
              className="input-field py-2 text-xs w-44"
            >
              <option value="">All Villages</option>
              <option value="Haliyal">Haliyal</option>
              <option value="Kesrolli">Kesrolli</option>
              <option value="Dandeli">Dandeli</option>
              <option value="Dharwad">Dharwad</option>
            </select>
            <Link to="/compare-prices" className="btn-accent text-xs py-2 px-4 gap-1.5">
              <FaBalanceScale /> Compare Prices
            </Link>
          </div>
        </div>

        {/* Provider Cards */}
        {loading ? (
          <div className="py-12 text-center text-gray-500">Loading service providers...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {providers.map((p) => (
              <div key={p.id} className="card-surface p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-lg font-bold text-[#0F2342]">{p.businessName}</h2>
                    {p.isVerified ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E8F5F0] text-[#1F7A5A] text-[11px] font-bold shrink-0">
                        <FaCheckCircle /> Verified
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-semibold shrink-0">
                        Pending
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                    <FaMapMarkerAlt className="text-[#1F7A5A]" /> {p.village}, {p.district} • {p.yearsExperience} yrs exp.
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {(p.categories || []).map((cat) => (
                      <span key={cat} className="px-2.5 py-0.5 rounded-md bg-[#EEF3FA] text-[#0F2342] text-[11px] font-semibold capitalize">
                        {cat}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mt-3 line-clamp-2">{p.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-100 space-y-3">
                  <div className="flex items-center justify-between text-xs text-gray-700">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <FaPhoneAlt className="text-[#1F7A5A]" /> {p.phone}
                    </span>
                    <span className="text-gray-500">{p.services?.length || 0} Packages</span>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={p.categories?.includes('catering') ? '/catering' : p.categories?.includes('decoration') ? '/decoration' : '/transportation'}
                      className="flex-1 btn-navy text-xs py-2"
                    >
                      View Packages & Enquire
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
