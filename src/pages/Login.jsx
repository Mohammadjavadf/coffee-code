import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Coffee, Lock, User, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/auth';
import Button from '../components/ui/Button';
import SEO from '../components/ui/SEO';

export default function Login() {
  const [searchParams] = useSearchParams();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [expiredMessage, setExpiredMessage] = useState(() => {
    return searchParams.get('expired') === 'true' 
      ? 'نشست شما منقضی شده است. لطفاً دوباره وارد شوید.' 
      : '';
  });
  
  const { login } = useAuth();
  const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setExpiredMessage('');

  if (!username || !password) {
    setError('لطفاً نام کاربری و رمز عبور را وارد کنید.');
    return;
  }

  const result = await login(username, password);
  
  if (result.success) {
    navigate('/admin');
  } else {
    setError(result.message);
  }
};
  return (
    <div className="min-h-screen bg-coffee-50 flex" dir="rtl">
      <SEO title="ورود به پنل مدیریت" description="ورود به داشبورد مدیریت Coffee Code" path="/login" />
      
      {/* ستون فرم (سمت راست) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 bg-white">
        <div className="w-full max-w-md">
          {/* لوگو */}
          <div className="mb-10 text-center lg:text-right">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-coffee-100 text-coffee-700 rounded-2xl mb-6 lg:hidden">
              <Coffee size={32} />
            </div>
            <h1 className="text-3xl font-bold text-coffee-900 mb-2">خوش آمدید</h1>
            <p className="text-coffee-500">برای ورود به پنل مدیریت، اطلاعات خود را وارد کنید.</p>
          </div>

          {/* نمایش خطا یا پیام انقضا */}
          {(error || expiredMessage) && (
            <div className={`text-sm p-3 rounded-lg mb-6 border text-center ${expiredMessage ? 'bg-orange-50 text-orange-700 border-orange-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
              {error || expiredMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-coffee-800 mb-2">نام کاربری یا ایمیل</label>
              <div className="relative">
                <User size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-coffee-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pr-11 pl-4 py-3.5 rounded-xl border border-coffee-200 bg-coffee-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400 transition-colors"
                  placeholder="admin یا admin@coffeecode.ir"
                  dir="ltr"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-coffee-800 mb-2">رمز عبور</label>
              <div className="relative">
                <Lock size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-coffee-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-11 pl-12 py-3.5 rounded-xl border border-coffee-200 bg-coffee-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400 transition-colors"
                  placeholder="••••••••"
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-coffee-400 hover:text-coffee-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button type="submit" variant="primary" className="w-full mt-2">
              ورود به داشبورد
            </Button>
          </form>

          <div className="mt-8 text-center text-xs text-coffee-400 bg-coffee-50 p-3 rounded-xl border border-coffee-100">
            <p className="mb-1">برای تست دمو:</p>
            <p>نام کاربری: <span className="font-bold text-coffee-800 font-mono bg-white px-1.5 py-0.5 rounded border border-coffee-200">admin</span></p>
            <p className="mt-1">رمز عبور: <span className="font-bold text-coffee-800 font-mono bg-white px-1.5 py-0.5 rounded border border-coffee-200">coffee123</span></p>
          </div>
        </div>
      </div>

      {/* ستون گرافیک (سمت چپ - فقط در دسکتاپ) */}
      <div className="hidden lg:flex w-1/2 bg-coffee-900 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />
        
        <div className="relative z-10 text-center px-12">
          <div className="w-32 h-32 bg-white/10 backdrop-blur-md rounded-3xl mx-auto flex items-center justify-center mb-8 border border-white/20 shadow-2xl">
            <Coffee size={64} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Coffee Code Admin</h2>
          <p className="text-coffee-200 leading-relaxed max-w-md mx-auto text-lg">
            پنل مدیریت اختصاصی برای کنترل کامل وب‌سایت شما. مقالات، نمونه‌کارها، ابزارها و پیام‌ها را از اینجا مدیریت کنید.
          </p>
          
          <div className="mt-12 flex items-center justify-center gap-6 text-sm text-coffee-300">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-400" />
              امن و سریع
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-brand-400" />
              کاملاً واکنش‌گرا
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}