import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaCheckCircle } from 'react-icons/fa';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { customerNavItems } from './Dashboard';
import api, { formatINR } from '../../services/api';

export default function ServiceEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/enquiries/customer')
      .then((r) => setEnquiries(r.data.enquiries || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout
      title="My Service Enquiries"
      subtitle="Direct communication and quotes from local catering, decoration & transport providers"
      navItems={customerNavItems}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2 justify-end">
          <Link to="/catering" className="btn-outline text-xs">+ Catering Enquiry</Link>
          <Link to="/decoration" className="btn-outline text-xs">+ Decoration Enquiry</Link>
          <Link to="/transportation" className="btn-accent text-xs">+ Transport Enquiry</Link>
        </div>

        {loading ? (
          <div className="card-surface p-8 text-center text-gray-500">Loading enquiries...</div>
        ) : enquiries.length === 0 ? (
          <div className="card-surface p-10 text-center">
            <p className="font-semibold text-[#0F2342]">No enquiries sent yet.</p>
            <Link to="/services" className="btn-navy text-xs mt-4">Explore Service Providers</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {enquiries.map((enq) => (
              <div key={enq.id} className="card-surface p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#EEF3FA] text-[#0F2342] text-xs font-bold capitalize">
                        {enq.category}
                      </span>
                      <h3 className="font-bold text-[#0F2342]">{enq.provider?.businessName}</h3>
                      {enq.provider?.isVerified && <FaCheckCircle className="text-[#1F7A5A] w-3.5 h-3.5" />}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Service: {enq.service?.title || 'General'} • Event Date: <strong>{enq.eventDate}</strong>
                    </p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold capitalize ${
                    enq.status === 'responded' || enq.status === 'accepted'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {enq.status}
                  </span>
                </div>

                <p className="text-sm text-gray-700 bg-[#FAF7F2] p-3 rounded-xl border border-[#E5DDD0]">
                  <strong>Your Message:</strong> {enq.message}
                  {enq.pickupLocation && (
                    <span className="block text-xs text-gray-500 mt-1">
                      Route: {enq.pickupLocation} → {enq.destinationLocation}
                    </span>
                  )}
                </p>

                {enq.providerResponse && (
                  <div className="p-3.5 rounded-xl bg-[#E8F5F0] border border-[#1F7A5A]/20">
                    <p className="text-xs font-bold text-[#1F7A5A] uppercase">Provider Response</p>
                    <p className="text-sm text-[#0F2342] mt-1">{enq.providerResponse}</p>
                    {enq.quotedPrice && (
                      <p className="text-sm font-extrabold text-[#1F7A5A] mt-1">
                        Quoted Total: {formatINR(enq.quotedPrice)}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-gray-600 pt-1">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <FaPhoneAlt className="text-[#1F7A5A]" /> Direct Phone: {enq.provider?.phone}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
