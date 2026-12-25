import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaBalanceScale, FaCheckCircle, FaPhoneAlt } from 'react-icons/fa';
import api, { formatINR } from '../services/api';
import EnquiryModal from '../components/services/EnquiryModal';

export default function ComparePrices() {
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get('category') || 'catering');
  const [services, setServices] = useState([]);
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [enquiryService, setEnquiryService] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams({ category });
    if (maxPrice) params.append('maxPrice', maxPrice);
    api.get(`/services?${params.toString()}`)
      .then((res) => {
        const list = res.data.services || [];
        setServices(list);
        setSelectedIds(list.slice(0, 3).map((s) => s.id));
      });
  }, [category, maxPrice]);

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 4 ? [...prev, id] : prev
    );
  };

  const compared = services.filter((s) => selectedIds.includes(s.id));

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#0F2342] text-white rounded-3xl p-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
            Module 4 • Price Transparency
          </span>
          <h1 className="text-3xl font-extrabold mt-1 flex items-center gap-2.5">
            <FaBalanceScale className="text-emerald-400" /> Transparent Price Comparison
          </h1>
          <p className="text-sm text-gray-300 mt-1 max-w-2xl">
            Compare catering, decoration, and transportation packages side-by-side with clear rates and inclusions — no hidden charges.
          </p>
        </div>

        {/* Category & Price Filter */}
        <div className="card-surface p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            {[
              { id: 'catering', label: 'Catering Packages' },
              { id: 'decoration', label: 'Decoration Packages' },
              { id: 'transportation', label: 'Transportation Rates' },
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  category === c.id ? 'bg-[#0F2342] text-white' : 'bg-[#FAF7F2] text-[#0F2342]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-[#0F2342]">Max Price (₹):</label>
            <input
              type="number"
              placeholder="e.g., 30000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="input-field py-1.5 text-xs w-36"
            />
          </div>
        </div>

        {/* Package Selector Pills */}
        <div className="card-surface p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
            Select up to 4 packages to compare side-by-side:
          </p>
          <div className="flex flex-wrap gap-2">
            {services.map((s) => (
              <button
                key={s.id}
                onClick={() => toggleSelect(s.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  selectedIds.includes(s.id)
                    ? 'bg-[#1F7A5A] text-white border-[#1F7A5A]'
                    : 'bg-white text-[#0F2342] border-gray-300'
                }`}
              >
                {s.title} ({formatINR(s.price)})
              </button>
            ))}
          </div>
        </div>

        {/* Side-by-side Comparison Table */}
        {compared.length > 0 && (
          <div className="card-surface overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[650px]">
              <thead>
                <tr className="bg-[#0F2342] text-white">
                  <th className="p-4 text-xs font-semibold uppercase tracking-wider w-44">Feature</th>
                  {compared.map((s) => (
                    <th key={s.id} className="p-4 text-sm font-bold border-l border-white/10">
                      {s.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DDD0] text-sm">
                <tr>
                  <td className="p-4 font-semibold text-gray-600 bg-[#FAF7F2]">Provider</td>
                  {compared.map((s) => (
                    <td key={s.id} className="p-4 border-l border-[#E5DDD0]">
                      <p className="font-bold text-[#0F2342]">{s.provider?.businessName}</p>
                      <p className="text-xs text-gray-500">{s.provider?.village}</p>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-gray-600 bg-[#FAF7F2]">Clear Price</td>
                  {compared.map((s) => (
                    <td key={s.id} className="p-4 border-l border-[#E5DDD0]">
                      <span className="text-xl font-extrabold text-[#1F7A5A]">{formatINR(s.price)}</span>
                      <span className="text-xs text-gray-500 block">per {s.pricingUnit?.replace('_', ' ')}</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-gray-600 bg-[#FAF7F2]">Verification</td>
                  {compared.map((s) => (
                    <td key={s.id} className="p-4 border-l border-[#E5DDD0]">
                      {s.provider?.isVerified ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1F7A5A]">
                          <FaCheckCircle /> Admin Verified
                        </span>
                      ) : (
                        <span className="text-xs text-amber-600">Pending Verification</span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-gray-600 bg-[#FAF7F2]">Package Inclusions</td>
                  {compared.map((s) => (
                    <td key={s.id} className="p-4 border-l border-[#E5DDD0] align-top">
                      <ul className="space-y-1 text-xs text-gray-700">
                        {(s.inclusions || []).map((inc, i) => (
                          <li key={i}>✓ {inc}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-gray-600 bg-[#FAF7F2]">Direct Contact</td>
                  {compared.map((s) => (
                    <td key={s.id} className="p-4 border-l border-[#E5DDD0]">
                      <p className="text-xs font-semibold text-[#0F2342] flex items-center gap-1 mb-2">
                        <FaPhoneAlt className="text-[#1F7A5A]" /> {s.provider?.phone}
                      </p>
                      <button onClick={() => setEnquiryService(s)} className="btn-accent text-xs py-2 w-full">
                        Send Enquiry
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      <EnquiryModal service={enquiryService} onClose={() => setEnquiryService(null)} />
    </div>
  );
}
