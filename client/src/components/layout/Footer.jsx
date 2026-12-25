import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaBuilding } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-[#0F2342] text-gray-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#1F7A5A] flex items-center justify-center text-white">
                <FaBuilding className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white">CommunityConnect</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              A centralized rural event-management platform connecting families, community hall owners,
              and local service providers with transparent pricing and zero broker dependency.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/halls" className="hover:text-emerald-300 transition">Community Halls</Link></li>
              <li><Link to="/catering" className="hover:text-emerald-300 transition">Catering Marketplace</Link></li>
              <li><Link to="/decoration" className="hover:text-emerald-300 transition">Decoration & Pandal</Link></li>
              <li><Link to="/transportation" className="hover:text-emerald-300 transition">Guest Transportation</Link></li>
              <li><Link to="/compare-prices" className="hover:text-emerald-300 transition">Price Comparison</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/services/planning" className="hover:text-emerald-300 transition">Event Coordination</Link></li>
              <li><Link to="/about" className="hover:text-emerald-300 transition">About Us & Phase 1 Research</Link></li>
              <li><Link to="/register" className="hover:text-emerald-300 transition">Register as Hall Owner</Link></li>
              <li><Link to="/register" className="hover:text-emerald-300 transition">Register as Service Provider</Link></li>
              <li><Link to="/faq" className="hover:text-emerald-300 transition">Help & FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Rural Support Desk</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <FaMapMarkerAlt className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>Main Bazaar Road, Haliyal, Uttara Kannada, Karnataka 581329</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FaPhoneAlt className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>+91 98450 11223 (Mon–Sat, 9 AM – 7 PM)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FaEnvelope className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>support@communityconnect.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 gap-2">
          <p>© {new Date().getFullYear()} CommunityConnect — VTU 1BCP308 Phase 2 Community Project. All rights reserved.</p>
          <p>Sample demonstration listings represent rural Karnataka (Haliyal, Kesrolli, Dandeli, Dharwad).</p>
        </div>
      </div>
    </footer>
  );
}
