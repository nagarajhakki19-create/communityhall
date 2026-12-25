import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Public Pages
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import About from './pages/About';
import Halls from './pages/Halls';
import HallDetails from './pages/HallDetails';
import ExploreServices from './pages/ExploreServices';

// Marketplaces & Modules
import Catering from './pages/Catering';
import Decoration from './pages/Decoration';
import Transportation from './pages/Transportation';
import ComparePrices from './pages/ComparePrices';
import EventPlanning from './pages/EventPlanning';

// Customer Pages
import Dashboard from './pages/dashboard/Dashboard';
import MyBookings from './pages/dashboard/MyBookings';
import ServiceEnquiries from './pages/dashboard/ServiceEnquiries';

// Hall Owner Pages
import OwnerDashboard from './pages/owner/OwnerDashboard';
import ManageHalls from './pages/owner/ManageHalls';
import ManageAvailability from './pages/owner/ManageAvailability';
import BookingManagement from './pages/owner/BookingManagement';

// Service Provider Pages
import ProviderDashboard from './pages/provider/ProviderDashboard';
import ManageServices from './pages/provider/ManageServices';
import ManageEnquiries from './pages/provider/ManageEnquiries';

// Admin Pages
import AdminDashboard from './pages/dashboard/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import HallVerification from './pages/admin/HallVerification';
import ProviderVerification from './pages/admin/ProviderVerification';
import ComplaintManagement from './pages/admin/ComplaintManagement';

// Existing informational pages
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import HelpCenter from './pages/HelpCenter';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy/index';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-[#FAF7F2]">
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#0F2342',
                color: '#fff',
                borderRadius: '12px',
              },
            }}
          />
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/about" element={<About />} />
              <Route path="/halls" element={<Halls />} />
              <Route path="/halls/:id" element={<HallDetails />} />
              <Route path="/services" element={<ExploreServices />} />

              {/* Marketplaces & Core Modules */}
              <Route path="/catering" element={<Catering />} />
              <Route path="/services/catering" element={<Catering />} />
              <Route path="/decoration" element={<Decoration />} />
              <Route path="/services/decoration" element={<Decoration />} />
              <Route path="/transportation" element={<Transportation />} />
              <Route path="/services/transportation" element={<Transportation />} />
              <Route path="/compare-prices" element={<ComparePrices />} />
              <Route path="/services/planning" element={<EventPlanning />} />

              {/* Customer Protected Routes */}
              <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['customer', 'admin']}><Dashboard /></ProtectedRoute>} />
              <Route path="/my-bookings" element={<ProtectedRoute allowedRoles={['customer', 'admin']}><MyBookings title="My Bookings" /></ProtectedRoute>} />
              <Route path="/booking-requests" element={<ProtectedRoute allowedRoles={['customer', 'admin']}><MyBookings title="Booking Requests" /></ProtectedRoute>} />
              <Route path="/enquiries" element={<ProtectedRoute allowedRoles={['customer', 'admin']}><ServiceEnquiries /></ProtectedRoute>} />

              {/* Hall Owner Protected Routes */}
              <Route path="/owner/dashboard" element={<ProtectedRoute allowedRoles={['hall_owner', 'vendor', 'admin']}><OwnerDashboard /></ProtectedRoute>} />
              <Route path="/owner/halls" element={<ProtectedRoute allowedRoles={['hall_owner', 'vendor', 'admin']}><ManageHalls /></ProtectedRoute>} />
              <Route path="/owner/availability" element={<ProtectedRoute allowedRoles={['hall_owner', 'vendor', 'admin']}><ManageAvailability /></ProtectedRoute>} />
              <Route path="/owner/bookings" element={<ProtectedRoute allowedRoles={['hall_owner', 'vendor', 'admin']}><BookingManagement /></ProtectedRoute>} />
              <Route path="/vendor" element={<Navigate to="/owner/dashboard" replace />} />

              {/* Service Provider Protected Routes */}
              <Route path="/provider/dashboard" element={<ProtectedRoute allowedRoles={['service_provider', 'admin']}><ProviderDashboard /></ProtectedRoute>} />
              <Route path="/provider/services" element={<ProtectedRoute allowedRoles={['service_provider', 'admin']}><ManageServices /></ProtectedRoute>} />
              <Route path="/provider/enquiries" element={<ProtectedRoute allowedRoles={['service_provider', 'admin']}><ManageEnquiries /></ProtectedRoute>} />

              {/* Admin Protected Routes */}
              <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><UserManagement /></ProtectedRoute>} />
              <Route path="/admin/halls" element={<ProtectedRoute allowedRoles={['admin']}><HallVerification /></ProtectedRoute>} />
              <Route path="/admin/providers" element={<ProtectedRoute allowedRoles={['admin']}><ProviderVerification /></ProtectedRoute>} />
              <Route path="/admin/complaints" element={<ProtectedRoute allowedRoles={['admin']}><ComplaintManagement /></ProtectedRoute>} />

              {/* Support Pages */}
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/help" element={<HelpCenter />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
