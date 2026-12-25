import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { providerNavItems } from './ProviderDashboard';
import api, { formatINR } from '../../services/api';

export default function ManageEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [replyId, setReplyId] = useState(null);
  const [replyForm, setReplyForm] = useState({ providerResponse: '', quotedPrice: '' });

  const loadEnquiries = () => {
    api.get('/enquiries/provider').then((r) => setEnquiries(r.data.enquiries || []));
  };

  useEffect(() => {
    loadEnquiries();
  }, []);

  const handleRespond = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/enquiries/${replyId}/respond`, {
        ...replyForm,
        status: 'responded',
      });
      toast.success('Response & quote sent to customer!');
      setReplyId(null);
      setReplyForm({ providerResponse: '', quotedPrice: '' });
      loadEnquiries();
    } catch {
      toast.error('Failed to send response');
    }
  };

  return (
    <DashboardLayout
      title="Customer Enquiries"
      subtitle="Respond directly to rural families with transparent quotes"
      navItems={providerNavItems}
    >
      <div className="space-y-4">
        {enquiries.map((enq) => (
          <div key={enq.id} className="card-surface p-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-bold text-[#0F2342]">
                  {enq.customer?.name} • <span className="text-xs font-normal text-gray-500">{enq.customerPhone}</span>
                </h3>
                <p className="text-xs text-gray-500">
                  Service: <strong>{enq.service?.title}</strong> • Event Date: <strong>{enq.eventDate}</strong> • Guests/Pax: {enq.guestCount || 'N/A'}
                </p>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                enq.status === 'responded' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {enq.status}
              </span>
            </div>

            <p className="text-sm text-gray-700 bg-[#FAF7F2] p-3 rounded-xl border border-[#E5DDD0]">
              {enq.message}
              {enq.pickupLocation && (
                <span className="block text-xs text-gray-500 mt-1">
                  Pickup: {enq.pickupLocation} → Destination: {enq.destinationLocation}
                </span>
              )}
            </p>

            {enq.providerResponse && (
              <div className="p-3 rounded-xl bg-[#E8F5F0] text-xs text-[#0F2342]">
                <strong>Your Response:</strong> {enq.providerResponse}
                {enq.quotedPrice && <span className="ml-2 font-bold">({formatINR(enq.quotedPrice)})</span>}
              </div>
            )}

            {replyId === enq.id ? (
              <form onSubmit={handleRespond} className="space-y-3 pt-2 border-t border-gray-100">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="number"
                    placeholder="Quoted Total Price (₹)"
                    value={replyForm.quotedPrice}
                    onChange={(e) => setReplyForm({ ...replyForm, quotedPrice: e.target.value })}
                    className="input-field text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Write your response to the customer..."
                    value={replyForm.providerResponse}
                    onChange={(e) => setReplyForm({ ...replyForm, providerResponse: e.target.value })}
                    className="input-field text-sm sm:col-span-2"
                  />
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="btn-accent text-xs py-2">Send Quote</button>
                  <button type="button" onClick={() => setReplyId(null)} className="btn-outline text-xs py-2">Cancel</button>
                </div>
              </form>
            ) : (
              <button
                onClick={() => {
                  setReplyId(enq.id);
                  setReplyForm({ providerResponse: enq.providerResponse || '', quotedPrice: enq.quotedPrice || '' });
                }}
                className="btn-navy text-xs py-2"
              >
                {enq.providerResponse ? 'Update Response' : 'Respond & Send Quote'}
              </button>
            )}
          </div>
        ))}
        {enquiries.length === 0 && (
          <div className="card-surface p-8 text-center text-gray-500">No customer enquiries yet.</div>
        )}
      </div>
    </DashboardLayout>
  );
}
