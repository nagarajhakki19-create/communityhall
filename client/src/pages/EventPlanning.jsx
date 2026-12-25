import { Link } from 'react-router-dom';
import { FaBuilding, FaUtensils, FaPalette, FaBus, FaTrash, FaClipboardList } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { formatINR } from '../services/api';

export default function EventPlanning() {
  const { eventPlan, removeFromPlan } = useAuth();

  const slots = [
    {
      key: 'hall',
      label: 'Community Hall',
      icon: <FaBuilding />,
      browsePath: '/halls',
      item: eventPlan.hall,
      price: eventPlan.hall?.price || 0,
      subtitle: eventPlan.hall ? `${eventPlan.hall.village} • ${eventPlan.hall.capacity} guests` : null,
    },
    {
      key: 'catering',
      label: 'Catering Service',
      icon: <FaUtensils />,
      browsePath: '/catering',
      item: eventPlan.catering,
      price: eventPlan.catering?.pricingUnit === 'per_person' ? Number(eventPlan.catering?.price || 0) * 250 : Number(eventPlan.catering?.price || 0),
      subtitle: eventPlan.catering ? `${eventPlan.catering.provider?.businessName} (${formatINR(eventPlan.catering.price)} / ${eventPlan.catering.pricingUnit?.replace('_', ' ')})` : null,
    },
    {
      key: 'decoration',
      label: 'Decoration & Pandal',
      icon: <FaPalette />,
      browsePath: '/decoration',
      item: eventPlan.decoration,
      price: eventPlan.decoration?.price || 0,
      subtitle: eventPlan.decoration ? `${eventPlan.decoration.provider?.businessName}` : null,
    },
    {
      key: 'transportation',
      label: 'Guest Transportation',
      icon: <FaBus />,
      browsePath: '/transportation',
      item: eventPlan.transportation,
      price: eventPlan.transportation?.price || 0,
      subtitle: eventPlan.transportation ? `${eventPlan.transportation.vehicleType} • ${eventPlan.transportation.passengerCapacity} seats` : null,
    },
  ];

  const totalEstimate = slots.reduce((sum, s) => sum + Number(s.price || 0), 0);

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#0F2342] text-white rounded-3xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Module 2 • Centralized Event Coordination
            </span>
            <h1 className="text-3xl font-extrabold mt-1 flex items-center gap-2.5">
              <FaClipboardList className="text-emerald-400" /> My Event Coordination Planner
            </h1>
            <p className="text-sm text-gray-300 mt-1">
              Coordinate your hall, catering, decoration, and transportation selections in one unified workspace.
            </p>
          </div>
          <div className="bg-white/10 rounded-2xl px-6 py-4 text-right">
            <p className="text-xs text-gray-300">Estimated Total Budget</p>
            <p className="text-2xl font-extrabold text-emerald-300">{formatINR(totalEstimate)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {slots.map((slot) => (
            <div key={slot.key} className="card-surface p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#E8F5F0] text-[#1F7A5A] flex items-center justify-center">
                      {slot.icon}
                    </div>
                    <h2 className="font-bold text-[#0F2342] text-lg">{slot.label}</h2>
                  </div>
                  {slot.item && (
                    <button
                      onClick={() => removeFromPlan(slot.key)}
                      className="text-xs text-red-600 hover:underline flex items-center gap-1"
                    >
                      <FaTrash /> Remove
                    </button>
                  )}
                </div>

                {slot.item ? (
                  <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0]">
                    <p className="font-bold text-[#0F2342]">{slot.item.name || slot.item.title}</p>
                    <p className="text-xs text-gray-600 mt-1">{slot.subtitle}</p>
                    <p className="text-sm font-extrabold text-[#1F7A5A] mt-2">
                      Est. {formatINR(slot.price)}
                      {slot.key === 'catering' && slot.item.pricingUnit === 'per_person' && (
                        <span className="text-[11px] font-normal text-gray-500"> (for 250 guests)</span>
                      )}
                    </p>
                  </div>
                ) : (
                  <div className="p-6 rounded-xl border border-dashed border-gray-300 text-center text-sm text-gray-500">
                    No {slot.label.toLowerCase()} selected yet.
                  </div>
                )}
              </div>

              <div className="mt-4 flex gap-3">
                <Link to={slot.browsePath} className="flex-1 btn-navy text-xs py-2.5">
                  {slot.item ? `Change ${slot.label}` : `Explore ${slot.label}`}
                </Link>
                {slot.key === 'hall' && slot.item && (
                  <Link to={`/halls/${slot.item.id}`} className="btn-accent text-xs py-2.5 px-4">
                    Book Hall
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="card-surface p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-[#0F2342]">Track Your Bookings & Provider Enquiries</h3>
            <p className="text-xs text-gray-500">View hall approval status and direct provider quotes in one place.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/my-bookings" className="btn-outline text-xs">My Hall Bookings</Link>
            <Link to="/enquiries" className="btn-accent text-xs">My Service Enquiries</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
