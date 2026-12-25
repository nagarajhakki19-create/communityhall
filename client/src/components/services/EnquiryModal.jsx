import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaTimes, FaPhoneAlt, FaWhatsapp, FaCheckCircle } from 'react-icons/fa';
import api, { formatINR } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function EnquiryModal({ service, onClose }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    eventDate: '',
    guestCount: service?.category === 'transportation' ? (service.passengerCapacity || 30) : 250,
    pickupLocation: '',
    destinationLocation: '',
    customerPhone: user?.phone || '',
    customerEmail: user?.email || '',
    message: '',
  });

  if (!service) return null;
  const provider = service.provider;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please log in to send a direct enquiry');
      navigate('/login');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/enquiries', {
        providerId: provider.id,
        serviceId: service.id,
        category: service.category,
        ...form,
      });
      toast.success(`Enquiry sent directly to ${provider.businessName}!`);
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send enquiry');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#E5DDD0] max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1F7A5A]">
              Direct Provider Enquiry • Zero Broker
            </span>
            <h3 className="text-xl font-bold text-[#0F2342] mt-0.5">{service.title}</h3>
            <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-0.5">
              {provider?.businessName} • {provider?.village}
              {provider?.isVerified && <FaCheckCircle className="text-[#1F7A5A]" />}
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
            <FaTimes />
          </button>
        </div>

        {/* Direct Contact Box */}
        {provider?.directContactAllowed !== false && (
          <div className="p-3.5 rounded-xl bg-[#E8F5F0] border border-[#1F7A5A]/20 mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 font-semibold text-[#0F2342]">
              <FaPhoneAlt className="text-[#1F7A5A]" />
              <span>Direct Phone: {provider?.phone}</span>
            </div>
            {provider?.whatsapp && (
              <div className="flex items-center gap-1.5 font-semibold text-[#1F7A5A]">
                <FaWhatsapp className="w-4 h-4" />
                <span>WhatsApp: {provider.whatsapp}</span>
              </div>
            )}
          </div>
        )}

        <div className="mb-4 p-3 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] flex items-center justify-between text-sm">
          <span className="text-gray-600">Listed Rate</span>
          <span className="font-bold text-[#0F2342]">
            {formatINR(service.price)} / {service.pricingUnit?.replace('_', ' ')}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#0F2342] mb-1">Event / Travel Date</label>
              <input
                type="date"
                required
                value={form.eventDate}
                onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                className="input-field text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0F2342] mb-1">
                {service.category === 'transportation' ? 'Passengers' : 'Estimated Guests'}
              </label>
              <input
                type="number"
                min="1"
                value={form.guestCount}
                onChange={(e) => setForm({ ...form, guestCount: e.target.value })}
                className="input-field text-sm"
              />
            </div>
          </div>

          {service.category === 'transportation' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#0F2342] mb-1">Pickup Village / Point</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Kesrolli Bus Stop"
                  value={form.pickupLocation}
                  onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })}
                  className="input-field text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2342] mb-1">Destination Hall / Town</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Haliyal Samudaya Bhavana"
                  value={form.destinationLocation}
                  onChange={(e) => setForm({ ...form, destinationLocation: e.target.value })}
                  className="input-field text-sm"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#0F2342] mb-1">Your Phone</label>
              <input
                type="tel"
                required
                value={form.customerPhone}
                onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                placeholder="+91 98450 00000"
                className="input-field text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0F2342] mb-1">Your Email</label>
              <input
                type="email"
                required
                value={form.customerEmail}
                onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                className="input-field text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F2342] mb-1">Requirement Details</label>
            <textarea
              rows="3"
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Share menu preferences, timing, or custom requests..."
              className="input-field text-sm"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 btn-outline text-sm">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="flex-1 btn-accent text-sm">
              {submitting ? 'Sending...' : 'Send Direct Enquiry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
