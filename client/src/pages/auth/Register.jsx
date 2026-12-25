import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { register, getDashboardPath } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    village: 'Haliyal',
    district: 'Uttara Kannada',
    role: 'customer',
    businessName: '',
    description: '',
    categories: ['catering'],
  });

  const toggleCategory = (cat) => {
    setFormData((prev) => {
      const exists = prev.categories.includes(cat);
      const next = exists ? prev.categories.filter((c) => c !== cat) : [...prev.categories, cat];
      return { ...prev, categories: next.length ? next : [cat] };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    try {
      const user = await register(formData);
      toast.success('Account created successfully!');
      navigate(getDashboardPath(user.role), { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAF7F2] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl card-surface p-8">
        <div className="text-center mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-[#E8F5F0] text-[#1F7A5A] text-xs font-semibold mb-3">
            Join CommunityConnect
          </span>
          <h1 className="text-2xl font-bold text-[#0F2342]">Create Your Account</h1>
          <p className="text-sm text-gray-500 mt-1">
            Register as a family customer, community hall owner, or local service provider
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#0F2342] mb-1.5">Account Type</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'customer', label: 'Customer / Family' },
                { id: 'hall_owner', label: 'Hall Owner' },
                { id: 'service_provider', label: 'Service Provider' },
              ].map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, role: r.id })}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                    formData.role === r.id
                      ? 'bg-[#0F2342] text-white border-[#0F2342]'
                      : 'bg-white text-[#0F2342] border-gray-300 hover:bg-[#FAF7F2]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#0F2342] mb-1">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Ravi Naik"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0F2342] mb-1">Phone Number</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98450 00000"
                className="input-field"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#0F2342] mb-1">Village / Town</label>
              <input
                type="text"
                required
                value={formData.village}
                onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                placeholder="Haliyal, Kesrolli, Dandeli..."
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0F2342] mb-1">District</label>
              <input
                type="text"
                required
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                placeholder="Uttara Kannada"
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0F2342] mb-1">Email Address</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="name@example.com"
              className="input-field"
            />
          </div>

          {formData.role === 'service_provider' && (
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1F7A5A]">
                Service Provider Business Details
              </p>
              <div>
                <label className="block text-sm font-medium text-[#0F2342] mb-1">Business Name</label>
                <input
                  type="text"
                  required
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  placeholder="e.g., Annapurna Rural Caterers"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0F2342] mb-1.5">
                  Service Categories (Select one or more)
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'catering', label: 'Catering & Food' },
                    { id: 'decoration', label: 'Decoration & Pandal' },
                    { id: 'transportation', label: 'Transportation' },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                        formData.categories.includes(cat.id)
                          ? 'bg-[#1F7A5A] text-white border-[#1F7A5A]'
                          : 'bg-white text-[#0F2342] border-gray-300'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#0F2342] mb-1">Password</label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Min 6 characters"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#0F2342] mb-1">Confirm Password</label>
              <input
                type="password"
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="Re-enter password"
                className="input-field"
              />
            </div>
          </div>

          <button type="submit" disabled={isLoading} className="w-full btn-accent py-3 mt-2">
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-[#0F2342] font-semibold hover:underline">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}
