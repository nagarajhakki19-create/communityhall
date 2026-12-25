import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, FaChevronDown, FaUserCircle, FaSignOutAlt, FaCalendarCheck, FaBuilding } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, getDashboardPath } = useAuth();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0F2342] text-white shadow-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#1F7A5A] flex items-center justify-center text-white font-bold shadow-sm">
              <FaBuilding className="w-4 h-4" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white block leading-none">
                CommunityConnect
              </span>
              <span className="text-[11px] text-emerald-300 font-medium tracking-wide">
                Rural Event Platform
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium">
            <Link to="/" className={`hover:text-emerald-300 transition ${location.pathname === '/' ? 'text-emerald-300' : 'text-gray-200'}`}>
              Home
            </Link>
            <Link to="/halls" className={`hover:text-emerald-300 transition ${location.pathname === '/halls' ? 'text-emerald-300' : 'text-gray-200'}`}>
              Explore Halls
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center gap-1.5 text-gray-200 hover:text-emerald-300 transition py-2"
              >
                <span>Explore Services</span>
                <FaChevronDown className={`w-3 h-3 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="absolute left-0 mt-1 w-60 bg-white text-[#0F2342] rounded-2xl shadow-xl border border-[#E5DDD0] py-2 z-50">
                  <Link to="/services" className="block px-4 py-2.5 text-sm font-semibold hover:bg-[#FAF7F2]">
                    All Services Overview
                  </Link>
                  <Link to="/catering" className="block px-4 py-2 text-sm hover:bg-[#FAF7F2]">
                    Catering & Food Marketplace
                  </Link>
                  <Link to="/decoration" className="block px-4 py-2 text-sm hover:bg-[#FAF7F2]">
                    Decoration & Pandal Services
                  </Link>
                  <Link to="/transportation" className="block px-4 py-2 text-sm hover:bg-[#FAF7F2]">
                    Guest Transportation
                  </Link>
                  <div className="border-t border-gray-100 my-1" />
                  <Link to="/compare-prices" className="block px-4 py-2 text-sm font-medium text-[#1F7A5A] hover:bg-[#E8F5F0]">
                    Price Comparison Tool
                  </Link>
                  <Link to="/services/planning" className="block px-4 py-2 text-sm font-medium text-[#0F2342] hover:bg-[#FAF7F2]">
                    Event Coordination Planner
                  </Link>
                </div>
              )}
            </div>

            <Link to="/compare-prices" className={`hover:text-emerald-300 transition ${location.pathname === '/compare-prices' ? 'text-emerald-300' : 'text-gray-200'}`}>
              Compare Prices
            </Link>
            <Link to="/about" className={`hover:text-emerald-300 transition ${location.pathname === '/about' ? 'text-emerald-300' : 'text-gray-200'}`}>
              About Us
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                <Link
                  to={getDashboardPath()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1F7A5A] hover:bg-[#176147] text-white text-sm font-semibold transition"
                >
                  <FaCalendarCheck className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                </Link>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 text-xs">
                  <FaUserCircle className="w-4 h-4 text-emerald-300" />
                  <span className="font-medium max-w-[110px] truncate">{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  title="Log out"
                  className="p-2 rounded-xl bg-white/10 hover:bg-red-500/20 text-gray-200 hover:text-white transition"
                >
                  <FaSignOutAlt className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-200 hover:text-white transition">
                  Log In
                </Link>
                <Link to="/register" className="px-4 py-2 rounded-xl bg-[#1F7A5A] hover:bg-[#176147] text-white text-sm font-semibold transition shadow-sm">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-200 hover:bg-white/10"
            aria-label="Toggle Menu"
          >
            {isOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#152B4D] border-t border-white/10 px-4 py-4 space-y-2">
          <Link to="/" className="block px-3 py-2 rounded-lg hover:bg-white/10 text-sm">Home</Link>
          <Link to="/halls" className="block px-3 py-2 rounded-lg hover:bg-white/10 text-sm">Explore Halls</Link>
          <Link to="/services" className="block px-3 py-2 rounded-lg hover:bg-white/10 text-sm">Explore Services</Link>
          <Link to="/catering" className="block px-3 py-2 rounded-lg hover:bg-white/10 text-sm pl-6">• Catering Marketplace</Link>
          <Link to="/decoration" className="block px-3 py-2 rounded-lg hover:bg-white/10 text-sm pl-6">• Decoration Marketplace</Link>
          <Link to="/transportation" className="block px-3 py-2 rounded-lg hover:bg-white/10 text-sm pl-6">• Transportation</Link>
          <Link to="/compare-prices" className="block px-3 py-2 rounded-lg hover:bg-white/10 text-sm">Compare Prices</Link>
          <Link to="/services/planning" className="block px-3 py-2 rounded-lg hover:bg-white/10 text-sm">Event Planner</Link>
          <Link to="/about" className="block px-3 py-2 rounded-lg hover:bg-white/10 text-sm">About Us</Link>
          <div className="pt-3 border-t border-white/10 flex gap-2">
            {user ? (
              <>
                <Link to={getDashboardPath()} className="flex-1 text-center py-2 rounded-xl bg-[#1F7A5A] text-white text-sm font-semibold">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="px-4 py-2 rounded-xl bg-white/10 text-sm">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="flex-1 text-center py-2 rounded-xl bg-white/10 text-sm">Log In</Link>
                <Link to="/register" className="flex-1 text-center py-2 rounded-xl bg-[#1F7A5A] text-sm font-semibold">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
