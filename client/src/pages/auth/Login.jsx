import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaUserCheck } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const demoAccounts = [
  { label: 'Customer (Ravi)', email: 'ravi@communityconnect.in', password: 'password123', role: 'Customer' },
  { label: 'Hall Owner (Suresh)', email: 'owner@communityconnect.in', password: 'password123', role: 'Hall Owner' },
  { label: 'Caterer (Annapurna)', email: 'catering@communityconnect.in', password: 'password123', role: 'Service Provider' },
  { label: 'Admin', email: 'admin@communityconnect.in', password: 'password123', role: 'Admin' },
];

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, getDashboardPath } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const performLogin = async (email, password) => {
    setIsLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`Welcome back, ${user.name}!`);
      const from = location.state?.from?.pathname;
      navigate(from || getDashboardPath(user.role), { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    performLogin(formData.email, formData.password);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAF7F2] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="card-surface p-8">
          <div className="text-center mb-8">
            <span className="inline-block px-3 py-1 rounded-full bg-[#E8F5F0] text-[#1F7A5A] text-xs font-semibold mb-3">
              CommunityConnect Portal
            </span>
            <h1 className="text-2xl font-bold text-[#0F2342]">Sign In to Your Account</h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage hall bookings, service enquiries, and event plans
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#0F2342] mb-1.5">Email Address</label>
              <div className="relative">
                <FaEnvelope className="absolute left-3.5 top-3.5 text-gray-400" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="ravi@communityconnect.in"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0F2342] mb-1.5">Password</label>
              <div className="relative">
                <FaLock className="absolute left-3.5 top-3.5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="••••••••"
                  className="input-field pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-navy py-3 disabled:opacity-60"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-600 mt-6">
            New to CommunityConnect?{' '}
            <Link to="/register" className="text-[#1F7A5A] font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>

        {/* Demo Quick Login */}
        <div className="card-surface p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0F2342] uppercase tracking-wider mb-3">
            <FaUserCheck className="text-[#1F7A5A]" />
            <span>Quick Demo Login (Rural Karnataka Sample Data)</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {demoAccounts.map((acc) => (
              <button
                key={acc.email}
                type="button"
                disabled={isLoading}
                onClick={() => performLogin(acc.email, acc.password)}
                className="text-left p-2.5 rounded-xl border border-[#E5DDD0] hover:border-[#1F7A5A] hover:bg-[#E8F5F0]/50 transition"
              >
                <p className="text-xs font-bold text-[#0F2342]">{acc.label}</p>
                <p className="text-[11px] text-gray-500">{acc.role}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
