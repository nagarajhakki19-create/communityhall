import { Link } from 'react-router-dom';
import { FaCheckCircle, FaUsers, FaShieldAlt, FaHandshake } from 'react-icons/fa';

export default function About() {
  return (
    <div className="bg-[#FAF7F2] py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-[#E8F5F0] text-[#1F7A5A] text-xs font-semibold mb-3">
            VTU 1BCP308 Phase 2 Community Project
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F2342]">
            About CommunityConnect
          </h1>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            A centralized rural community hall and event management platform connecting families, hall owners,
            and local service providers across rural Karnataka.
          </p>
        </div>

        <div className="card-surface p-8 space-y-4">
          <h2 className="text-2xl font-bold text-[#0F2342]">From Phase 1 Field Research to Phase 2 Platform</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            During our Phase 1 community research in rural areas around Haliyal, Kesrolli, Dandeli, and Dharwad,
            we identified five recurring challenges faced by families when planning weddings, engagements, naming ceremonies,
            and village gatherings:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {[
              ['1. Food Management', 'Families struggle to locate and compare hygienic local caterers and veg/non-veg menus.'],
              ['2. Event Coordination', 'Hall booking, catering, pandal decoration, and guest transport are coordinated separately.'],
              ['3. Broker Dependency', 'Heavy reliance on middlemen increases costs and reduces transparency.'],
              ['4. Price Variation', 'Inconsistent quotes and hidden charges make family budgeting difficult.'],
              ['5. Transportation', 'Arranging buses, tempo travellers, and shuttles for village guests is fragmented.'],
            ].map(([title, desc]) => (
              <div key={title} className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0]">
                <h3 className="font-bold text-[#0F2342] text-sm flex items-center gap-2">
                  <FaCheckCircle className="text-[#1F7A5A]" /> {title}
                </h3>
                <p className="text-xs text-gray-600 mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-surface p-6">
            <FaUsers className="w-6 h-6 text-[#1F7A5A] mb-3" />
            <h3 className="font-bold text-[#0F2342]">Four Dedicated Roles</h3>
            <p className="text-xs text-gray-600 mt-1">
              Purpose-built dashboards for Customers, Hall Owners, Multi-category Service Providers, and Admins.
            </p>
          </div>
          <div className="card-surface p-6">
            <FaHandshake className="w-6 h-6 text-[#1F7A5A] mb-3" />
            <h3 className="font-bold text-[#0F2342]">Zero Broker Dependency</h3>
            <p className="text-xs text-gray-600 mt-1">
              Direct provider contact details and direct enquiry-to-quote workflows without intermediaries.
            </p>
          </div>
          <div className="card-surface p-6">
            <FaShieldAlt className="w-6 h-6 text-[#1F7A5A] mb-3" />
            <h3 className="font-bold text-[#0F2342]">Verified & Transparent</h3>
            <p className="text-xs text-gray-600 mt-1">
              Admin verification badges and side-by-side price comparison keep every celebration fair and reliable.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link to="/halls" className="btn-navy mr-3">Explore Community Halls</Link>
          <Link to="/services" className="btn-accent">Explore Services</Link>
        </div>
      </div>
    </div>
  );
}
