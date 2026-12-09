import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Coffee, Lock, User, Eye, EyeOff } from 'lucide-react';
import { useAuth } from "../context/auth";
import Button from '../components/ui/Button';
import SEO from '../components/ui/SEO';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('لطفاً نام کاربری و رمز عبور را وارد کنید.');
      return;
    }

    const result = login(username, password);
    if (result.success) {
      navigate('/admin');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-coffee-50 flex items-center justify-center p-4" dir="rtl">
      <SEO title="ورود به پنل مدیریت" description="ورود به داشبورد مدیریت Coffee Code" path="/login" />
      
      <div className="w-full max-w-md bg-white rounded-2xl shadow-card border border-coffee-100 p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-coffee-100 text-coffee-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Coffee size={32} />
          </div>
          <h1 className="text-2xl font-bold text-coffee-900 mb-2">پنل مدیریت</h1>
          <p className="text-sm text-coffee-500">برای ورود به داشبورد Coffee Code اطلاعات خود را وارد کنید.</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-6 border border-red-100 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-coffee-800 mb-2">نام کاربری</label>
            <div className="relative">
              <User size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-coffee-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pr-10 pl-4 py-3 rounded-xl border border-coffee-200 bg-coffee-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400 transition-colors"
                placeholder="admin"
                dir="ltr"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-coffee-800 mb-2">رمز عبور</label>
            <div className="relative">
              <Lock size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-coffee-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pr-10 pl-10 py-3 rounded-xl border border-coffee-200 bg-coffee-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400 transition-colors"
                placeholder="••••••••"
                dir="ltr"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-400 hover:text-coffee-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <Button type="submit" variant="primary" className="w-full">
            ورود به داشبورد
          </Button>
        </form>

        <div className="mt-6 text-center text-xs text-coffee-400 bg-coffee-50 p-3 rounded-lg">
          برای تست دمو: نام کاربری <code className="text-coffee-800 font-bold px-1 bg-white rounded">admin</code> و رمز عبور <code className="text-coffee-800 font-bold px-1 bg-white rounded">coffee123</code>
        </div>
      </div>
    </div>
  );
}