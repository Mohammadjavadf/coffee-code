import { useState } from 'react';
import { AuthContext } from './auth'; // ایمپورت Context از فایل جدید

export function AuthProvider({ children }) {
  // خواندن مستقیم توکن در زمان تعریف State (بدون نیاز به useEffect)
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const token = localStorage.getItem('adminToken');
    return token === 'coffee-code-admin-token';
  });

  const login = (username, password) => {
    if (username === 'admin' && password === 'coffee123') {
      localStorage.setItem('adminToken', 'coffee-code-admin-token');
      setIsAuthenticated(true);
      return { success: true };
    }
    return { success: false, message: 'نام کاربری یا رمز عبور اشتباه است.' };
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}