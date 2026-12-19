import { useState, useEffect, useRef } from 'react';
import { AuthContext } from './auth';
import { loginUser } from '../data/adminUsersStore';
import { logActivity } from '../data/adminUsersStore';

const IDLE_TIMEOUT = 15 * 60 * 1000;

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const token = sessionStorage.getItem('adminToken');
    return token === 'coffee-code-admin-token';
  });

  const idleTimerRef = useRef(null);
  const lastActivityRef = useRef(null);

const login = async (identifier, password) => {
  const result = await loginUser(identifier, password);
  if (result.success) {
    sessionStorage.setItem('adminToken', 'coffee-code-admin-token');
    sessionStorage.setItem('current_user', JSON.stringify(result.user));
    setIsAuthenticated(true);
    return { success: true };
  }
  return { success: false, message: result.message };
};

// در تابع logout:
const logout = async () => {
  const currentUser = JSON.parse(sessionStorage.getItem('current_user') || '{}');
  if (currentUser.name) {
    await logActivity('خروج از پنل', `کاربر ${currentUser.name} از داشبورد خارج شد`);
  }
  sessionStorage.removeItem('adminToken');
  sessionStorage.removeItem('current_user');
  setIsAuthenticated(false);
  if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
};

  useEffect(() => {
    if (!isAuthenticated) return;
    lastActivityRef.current = Date.now();

    const resetTimer = () => {
      lastActivityRef.current = Date.now();
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      idleTimerRef.current = setTimeout(() => {
        logout();
        window.location.href = '/coffee-code/login?expired=true';
      }, IDLE_TIMEOUT);
    };

    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
    events.forEach(event => window.addEventListener(event, resetTimer));
    resetTimer();

    return () => {
      events.forEach(event => window.removeEventListener(event, resetTimer));
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [isAuthenticated]);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}