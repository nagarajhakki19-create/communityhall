import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaUsers, FaCheckCircle, FaPlusCircle } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import api, { formatINR } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Halls() {
  const [halls, setHalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [village, setVillage] = useState('');
  const [minCapacity, setMinCapacity] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const { selectForPlan } = useAuth();

  const fetchHalls = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (village) params.append('village', village);
      if (minCapacity) params.append('minCapacity', minCapacity);
      if (maxPrice) params.append('maxPrice', maxPrice);

      const res = await api.get(`/halls?${params.toString()}`);
      setHalls(res.data.halls || []);
    } catch {
      toast.error('Failed to load halls');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHalls();
  }, [village, minCapacity, maxPrice]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchHalls();
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-[#0F2342] text-white rounded-3xl p-8 mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
            Rural Community Venues (Sample Demonstration Data)
          </span>
          <h1 className="text-3xl font-extrabold mt-1">Explore Community Halls</h1>
          <p className="text-sm text-gray-300 mt-1 max-w-2xl">
            Search verified community halls across Haliyal, Kesrolli, Dandeli, Dharwad, and Uttara Kannada with transparent daily rates.
          </p>

          <form onSubmit={handleSearchSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-5 gap-3">
            <div className="md:col-span-2 relative">
              <FaSearch className="absolute left-3.5 top-3.5 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search hall name or village (e.g., Haliyal)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-[#0F2342] bg-white focus:outline-none"
              />
            </div>
            <select
              value={village}
              onChange={(e) => setVillage(e.target.value)}
              className="px-4 py-2.5 rounded-xl text-[#0F2342] bg-white focus:outline-none"
            >
              <option value="">All Villages / Towns</option>
              <option value="Haliyal">Haliyal</option>
              <option value="Kesrolli">Kesrolli</option>
              <option value="Dandeli">Dandeli</option>
              <option value="Dharwad">Dharwad</option>
              <option value="Uttara Kannada">Uttara Kannada</option>
            </select>
            <select
              value={minCapacity}
              onChange={(e) => setMinCapacity(e.target.value)}
              className="px-4 py-2.5 rounded-xl text-[#0F2342] bg-white focus:outline-none"
            >
              <option value="">Any Capacity</option>
              <option value="200">200+ Guests</option>
              <option value="400">400+ Guests</option>
              <option value="600">600+ Guests</option>
              <option value="800">800+ Guests</option>
            </select>
            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="px-4 py-2.5 rounded-xl text-[#0F2342] bg-white focus:outline-none"
            >
              <option value="">Any Budget</option>
              <option value="20000">Up to ₹20,000</option>
              <option value="30000">Up to ₹30,000</option>
              <option value="50000">Up to ₹50,000</option>
            </select>
          </form>
        </div>

        {/* Results */}
        {loading ? (
          <div className="py-16 text-center text-gray-500">Loading community halls...</div>
        ) : halls.length === 0 ? (
          <div className="card-surface p-12 text-center">
            <p className="text-lg font-semibold text-[#0F2342]">No halls match your filters</p>
            <button
              onClick={() => { setSearch(''); setVillage(''); setMinCapacity(''); setMaxPrice(''); }}
              className="mt-4 btn-outline text-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {halls.map((hall) => (
              <div key={hall.id} className="card-surface overflow-hidden flex flex-col">
                <div className="relative h-52 bg-gray-200">
                  <img
                    src={hall.images?.[0] || 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80'}
                    alt={hall.name}
                    className="w-full h-full object-cover"
                  />
                  {hall.isVerified ? (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1F7A5A] text-white text-xs font-semibold shadow">
                      <FaCheckCircle className="w-3 h-3" /> Verified Hall
                    </span>
                  ) : (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-amber-500 text-white text-xs font-semibold shadow">
                      Pending Verification
                    </span>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-[#0F2342]">{hall.name}</h2>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <FaMapMarkerAlt className="text-[#1F7A5A]" /> {hall.address}
                    </p>
                    <p className="text-sm text-gray-600 mt-3 line-clamp-2">{hall.description}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {(hall.amenities || []).slice(0, 3).map((am, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#E5DDD0] text-[11px] text-[#0F2342]">
                          {am}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-700">
                        <FaUsers className="text-gray-400" /> {hall.capacity} Guests
                      </span>
                      <span className="text-lg font-extrabold text-[#0F2342]">
                        {formatINR(hall.price)} <span className="text-xs font-normal text-gray-500">/day</span>
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/halls/${hall.id}`} className="flex-1 btn-navy text-xs py-2.5">
                        View & Book
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          selectForPlan('hall', hall);
                          toast.success(`Added ${hall.name} to your Event Planner`);
                        }}
                        className="px-3 py-2.5 rounded-xl border border-[#1F7A5A] text-[#1F7A5A] hover:bg-[#E8F5F0] text-xs font-semibold inline-flex items-center gap-1"
                        title="Add to Event Coordination Planner"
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
    </div>
  );
}
