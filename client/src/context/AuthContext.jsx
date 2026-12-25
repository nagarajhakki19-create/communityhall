import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('cc_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  // Module 2: Centralized Event Coordination Plan (selected hall + services)
  const [eventPlan, setEventPlan] = useState(() => {
    try {
      const saved = localStorage.getItem('cc_event_plan');
      return saved ? JSON.parse(saved) : { hall: null, catering: null, decoration: null, transportation: null };
    } catch {
      return { hall: null, catering: null, decoration: null, transportation: null };
    }
  });

  useEffect(() => {
    localStorage.setItem('cc_event_plan', JSON.stringify(eventPlan));
  }, [eventPlan]);

  useEffect(() => {
    const token = localStorage.getItem('cc_token');
    if (!token) {
      setLoading(false);
      return;
    }
    api.get('/auth/me')
      .then((res) => {
        setUser(res.data.user);
        localStorage.setItem('cc_user', JSON.stringify(res.data.user));
      })
      .catch(() => {
        localStorage.removeItem('cc_token');
        localStorage.removeItem('cc_user');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    localStorage.setItem('cc_token', res.data.token);
    localStorage.setItem('cc_user', JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res.data.user;
  };

  const register = async (payload) => {
    const res = await api.post('/auth/register', payload);
    localStorage.setItem('cc_token', res.data.token);
    localStorage.setItem('cc_user', JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res.data.user;
  };

  const logout = () => {
    localStorage.removeItem('cc_token');
    localStorage.removeItem('cc_user');
    setUser(null);
  };

  const selectForPlan = (slot, item) => {
    setEventPlan((prev) => ({ ...prev, [slot]: item }));
  };

  const removeFromPlan = (slot) => {
    setEventPlan((prev) => ({ ...prev, [slot]: null }));
  };

  const getDashboardPath = (role = user?.role) => {
    if (role === 'admin') return '/admin';
    if (role === 'hall_owner' || role === 'vendor') return '/owner/dashboard';
    if (role === 'service_provider') return '/provider/dashboard';
    return '/dashboard';
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      logout,
      getDashboardPath,
      eventPlan,
      selectForPlan,
      removeFromPlan,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
