import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaMapMarkerAlt, FaUsers, FaCheckCircle, FaUtensils, FaPalette,
  FaBus, FaHandshake, FaRupeeSign, FaClipboardList, FaArrowRight, FaShieldAlt
} from 'react-icons/fa';
import api, { formatINR } from '../services/api';

const phase1Problems = [
  {
    num: '01',
    problem: 'Food Management',
    issue: 'Difficulty finding and comparing local caterers.',
    solution: 'Dedicated Catering Marketplace with Veg/Non-Veg filters, per-plate rates, and direct enquiries.',
    icon: <FaUtensils className="w-5 h-5" />,
    link: '/catering',
  },
  {
    num: '02',
    problem: 'Event Coordination',
    issue: 'Hall, catering, decoration & transport handled separately.',
    solution: 'Centralized Event Planner combining hall bookings and all service enquiries in one dashboard.',
    icon: <FaClipboardList className="w-5 h-5" />,
    link: '/services/planning',
  },
  {
    num: '03',
    problem: 'Broker Dependency',
    issue: 'Families depend on middlemen to find service providers.',
    solution: 'Direct verified provider profiles, phone/WhatsApp details, and zero-commission enquiries.',
    icon: <FaHandshake className="w-5 h-5" />,
    link: '/services',
  },
  {
    num: '04',
    problem: 'Price Variation',
    issue: 'Inconsistent and unclear provider pricing.',
    solution: 'Side-by-side Price Comparison tool displaying transparent rates and package inclusions.',
    icon: <FaRupeeSign className="w-5 h-5" />,
    link: '/compare-prices',
  },
  {
    num: '05',
    problem: 'Transportation',
    issue: 'Difficulty finding suitable transportation for rural guests.',
    solution: 'Separate Transport Marketplace with buses, tempo travellers, capacity & per-trip pricing.',
    icon: <FaBus className="w-5 h-5" />,
    link: '/transportation',
  },
];

export default function Home() {
  const [halls, setHalls] = useState([]);
  const [catering, setCatering] = useState([]);
  const [decoration, setDecoration] = useState([]);
  const [transport, setTransport] = useState([]);

  useEffect(() => {
    api.get('/halls?limit=3').then((r) => setHalls(r.data.halls || [])).catch(() => {});
    api.get('/services?category=catering').then((r) => setCatering((r.data.services || []).slice(0, 3))).catch(() => {});
    api.get('/services?category=decoration').then((r) => setDecoration((r.data.services || []).slice(0, 3))).catch(() => {});
    api.get('/services?category=transportation').then((r) => setTransport((r.data.services || []).slice(0, 3))).catch(() => {});
  }, []);

  return (
    <div className="bg-[#FAF7F2]">
      {/* Hero Section */}
      <section className="relative bg-[#0F2342] text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-emerald-300 text-xs font-semibold mb-6">
              <FaShieldAlt className="w-3.5 h-3.5" />
              Trusted Rural Event Platform • Haliyal, Kesrolli, Dandeli & Dharwad
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Plan Your Celebrations, The Smarter Way.
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-gray-200 leading-relaxed max-w-2xl">
              Discover community halls, trusted local caterers, decoration services and transportation – all in one platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/halls" className="btn-accent px-7 py-3.5 text-base">
                Explore Halls
              </Link>
              <Link to="/services" className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-semibold bg-white text-[#0F2342] hover:bg-[#FAF7F2] transition text-base">
                Explore Services
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg pt-8 border-t border-white/15">
              <div>
                <p className="text-2xl font-bold text-white">6+</p>
                <p className="text-xs text-gray-300">Sample Community Halls</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-300">0%</p>
                <p className="text-xs text-gray-300">Broker Commission</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">14+</p>
                <p className="text-xs text-gray-300">Local Service Providers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Five Problems & Solutions */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1F7A5A]">Phase 1 Research to Solution</span>
          <h2 className="text-3xl font-bold text-[#0F2342] mt-2">Five Rural Challenges We Solve</h2>
          <p className="text-gray-600 mt-2 text-sm">
            CommunityConnect directly addresses the five core difficulties faced by rural families when organizing weddings and community events.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {phase1Problems.map((item) => (
            <Link
              key={item.num}
              to={item.link}
              className="card-surface p-5 hover:border-[#1F7A5A] hover:shadow-md transition flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F5F0] text-[#1F7A5A] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-xs font-bold text-gray-400">{item.num}</span>
                </div>
                <h3 className="font-bold text-[#0F2342] text-base">{item.problem}</h3>
                <p className="text-xs text-red-700/80 mt-1.5 font-medium">Problem: {item.issue}</p>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">{item.solution}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1F7A5A] group-hover:underline">
                Open Module <FaArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Community Halls */}
      <section className="py-14 bg-white border-y border-[#E5DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1F7A5A]">Verified Venues (Sample Data)</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2342] mt-1">Featured Community Halls</h2>
            </div>
            <Link to="/halls" className="text-sm font-semibold text-[#1F7A5A] hover:underline inline-flex items-center gap-1.5">
              View All Halls <FaArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {halls.map((hall) => (
              <div key={hall.id} className="card-surface overflow-hidden flex flex-col">
                <div className="relative h-48 bg-gray-200">
                  <img
                    src={hall.images?.[0] || 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80'}
                    alt={hall.name}
                    className="w-full h-full object-cover"
                  />
                  {hall.isVerified && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1F7A5A] text-white text-xs font-semibold shadow">
                      <FaCheckCircle className="w-3 h-3" /> Verified Hall
                    </span>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-[#0F2342]">{hall.name}</h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <FaMapMarkerAlt className="text-[#1F7A5A]" /> {hall.village}, {hall.district}
                    </p>
                    <div className="mt-3 flex items-center justify-between text-sm">
                      <span className="inline-flex items-center gap-1 text-gray-700 font-medium">
                        <FaUsers className="text-gray-400" /> {hall.capacity} Guests
                      </span>
                      <span className="font-bold text-[#0F2342]">{formatINR(hall.price)}<span className="text-xs font-normal text-gray-500">/day</span></span>
                    </div>
                  </div>
                  <Link to={`/halls/${hall.id}`} className="mt-4 btn-navy w-full text-sm py-2">
                    View Details & Availability
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Catering Packages */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1F7A5A]">Module 1 • Food Management</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2342] mt-1">Popular Catering Packages</h2>
          </div>
          <Link to="/catering" className="text-sm font-semibold text-[#1F7A5A] hover:underline inline-flex items-center gap-1.5">
            Explore Catering Marketplace <FaArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {catering.map((srv) => (
            <div key={srv.id} className="card-surface p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    srv.dietaryType === 'veg' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {srv.dietaryType === 'veg' ? 'Pure Veg' : srv.dietaryType === 'non_veg' ? 'Non-Veg' : 'Veg & Non-Veg'}
                  </span>
                  <span className="text-xs text-gray-500">{srv.provider?.village}</span>
                </div>
                <h3 className="font-bold text-[#0F2342] text-lg">{srv.title}</h3>
                <p className="text-xs font-medium text-[#1F7A5A] mt-0.5">{srv.provider?.businessName}</p>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{srv.description}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-lg font-bold text-[#0F2342]">{formatINR(srv.price)}</span>
                  <span className="text-xs text-gray-500"> / {srv.pricingUnit.replace('_', ' ')}</span>
                </div>
                <Link to="/catering" className="text-xs font-semibold text-[#1F7A5A] hover:underline">
                  Compare & Enquire →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Decoration & Transportation Split */}
      <section className="py-14 bg-white border-y border-[#E5DDD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Decoration */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#E8F5F0] text-[#1F7A5A] flex items-center justify-center">
                  <FaPalette />
                </div>
                <h3 className="text-xl font-bold text-[#0F2342]">Decoration & Pandal Services</h3>
              </div>
              <Link to="/decoration" className="text-xs font-semibold text-[#1F7A5A] hover:underline">View All</Link>
            </div>
            <div className="space-y-4">
              {decoration.map((srv) => (
                <div key={srv.id} className="p-4 rounded-2xl border border-[#E5DDD0] bg-[#FAF7F2] flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-[#0F2342] text-sm">{srv.title}</h4>
                    <p className="text-xs text-gray-600">{srv.provider?.businessName} • {srv.provider?.village}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-[#0F2342]">{formatINR(srv.price)}</p>
                    <p className="text-[11px] text-gray-500">per package</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Transportation */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#EEF3FA] text-[#0F2342] flex items-center justify-center">
                  <FaBus />
                </div>
                <h3 className="text-xl font-bold text-[#0F2342]">Guest Transportation Services</h3>
              </div>
              <Link to="/transportation" className="text-xs font-semibold text-[#1F7A5A] hover:underline">View All</Link>
            </div>
            <div className="space-y-4">
              {transport.map((srv) => (
                <div key={srv.id} className="p-4 rounded-2xl border border-[#E5DDD0] bg-[#FAF7F2] flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-[#0F2342] text-sm">{srv.title}</h4>
                    <p className="text-xs text-gray-600">
                      {srv.passengerCapacity} Seats • {srv.pickupAreas}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-[#0F2342]">{formatINR(srv.price)}</p>
                    <p className="text-[11px] text-gray-500">{srv.pricingUnit.replace('_', ' ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works & Why Choose */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1F7A5A]">Simple 4-Step Process</span>
            <h2 className="text-3xl font-bold text-[#0F2342] mt-2 mb-6">How CommunityConnect Works</h2>
            <div className="space-y-4">
              {[
                ['1. Search Local Halls', 'Filter community halls by village (Haliyal, Kesrolli, Dandeli, Dharwad), capacity, and transparent daily price.'],
                ['2. Request Hall Approval', 'Check real-time date availability and send a booking request directly to the hall owner for approval.'],
                ['3. Compare & Select Services', 'Compare catering, decoration, and transportation rates side-by-side with clear inclusions.'],
                ['4. Connect Directly — Zero Brokers', 'Send service enquiries and receive quotes directly from verified local providers.'],
              ].map(([title, desc]) => (
                <div key={title} className="p-4 rounded-2xl bg-white border border-[#E5DDD0]">
                  <h4 className="font-bold text-[#0F2342] text-sm">{title}</h4>
                  <p className="text-xs text-gray-600 mt-1">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0F2342] text-white rounded-3xl p-8 lg:p-10">
            <h3 className="text-2xl font-bold mb-4">Why Choose CommunityConnect?</h3>
            <ul className="space-y-4 text-sm text-gray-200">
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-emerald-400 mt-1 shrink-0" />
                <span><strong>Built for Rural Families:</strong> Designed around village halls, local taluks, and regional catering & transport needs.</span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-emerald-400 mt-1 shrink-0" />
                <span><strong>Owner-Approved Bookings:</strong> Hall owners review and approve every request — preventing double bookings.</span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-emerald-400 mt-1 shrink-0" />
                <span><strong>Admin-Verified Listings:</strong> Halls and service providers are verified by platform admins for trust.</span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-emerald-400 mt-1 shrink-0" />
                <span><strong>Transparent Pricing:</strong> Clear per-plate, per-package, and per-trip prices with no hidden middleman fees.</span>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn-accent">Get Started Free</Link>
              <Link to="/compare-prices" className="px-5 py-2.5 rounded-xl border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition">
                Compare Prices
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
