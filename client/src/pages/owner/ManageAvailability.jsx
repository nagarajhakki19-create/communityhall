import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { ownerNavItems } from './OwnerDashboard';
import api from '../../services/api';

export default function ManageAvailability() {
  const [halls, setHalls] = useState([]);
  const [selectedHallId, setSelectedHallId] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('unavailable');
  const [note, setNote] = useState('');

  const loadHalls = () => {
    api.get('/halls/owner/my-halls').then((r) => {
      const list = (r.data.halls || []).filter((h) => h.isActive);
      setHalls(list);
      if (list.length > 0 && !selectedHallId) {
        setSelectedHallId(String(list[0].id));
      }
    });
  };

  useEffect(() => {
    loadHalls();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!selectedHallId || !date) return;
    try {
      await api.post(`/halls/${selectedHallId}/availability`, { date, status, note });
      toast.success('Date availability updated');
      setNote('');
      loadHalls();
    } catch {
      toast.error('Failed to update availability');
    }
  };

  const currentHall = halls.find((h) => String(h.id) === String(selectedHallId));

  return (
    <DashboardLayout
      title="Manage Hall Availability"
      subtitle="Mark dates as available or unavailable for maintenance and local functions"
      navItems={ownerNavItems}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handleSave} className="card-surface p-6 space-y-4">
          <h2 className="font-bold text-[#0F2342] text-lg">Update Date Status</h2>
          <div>
            <label className="block text-xs font-semibold text-[#0F2342] mb-1">Select Hall</label>
            <select
              value={selectedHallId}
              onChange={(e) => setSelectedHallId(e.target.value)}
              className="input-field text-sm"
            >
              {halls.map((h) => (
                <option key={h.id} value={h.id}>{h.name} ({h.village})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0F2342] mb-1">Date</label>
            <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="input-field text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0F2342] mb-1">Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="input-field text-sm">
              <option value="unavailable">Unavailable / Blocked</option>
              <option value="available">Available</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#0F2342] mb-1">Reason / Note</label>
            <input
              type="text"
              placeholder="e.g., Hall painting, Panchayat event..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="input-field text-sm"
            />
          </div>
          <button type="submit" className="btn-navy text-sm w-full">Save Availability</button>
        </form>

        <div className="card-surface p-6">
          <h2 className="font-bold text-[#0F2342] text-lg mb-4">Marked Dates for {currentHall?.name}</h2>
          <div className="space-y-2.5">
            {(currentHall?.availabilities || []).map((av) => (
              <div key={av.id} className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] flex items-center justify-between text-sm">
                <div>
                  <p className="font-bold text-[#0F2342]">{av.date}</p>
                  <p className="text-xs text-gray-500">{av.note || 'No note'}</p>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                  av.status === 'available' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'
                }`}>
                  {av.status}
                </span>
              </div>
            ))}
            {(!currentHall?.availabilities || currentHall.availabilities.length === 0) && (
              <p className="text-sm text-gray-500">No blocked dates marked yet.</p>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
