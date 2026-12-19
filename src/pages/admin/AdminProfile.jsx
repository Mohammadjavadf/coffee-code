import { useState } from 'react';
import { Save, User, Mail, Lock, Upload, CheckCircle2 } from 'lucide-react';
import Button from '../../components/ui/Button';

export default function AdminProfile() {
  // خواندن مستقیم اطلاعات از sessionStorage در زمان تعریف State (بدون نیاز به useEffect)
  const [formData, setFormData] = useState(() => {
    const currentUser = JSON.parse(sessionStorage.getItem('current_user') || '{}');
    return {
      id: currentUser.id || null,
      name: currentUser.name || '',
      email: currentUser.email || '',
      username: currentUser.username || '',
      password: '', // رمز فعلی نمایش داده نمی‌شود (برای امنیت)
      avatar: currentUser.avatar || '',
      bio: currentUser.bio || '',
    };
  });

  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError('حجم عکس نباید بیشتر از ۲ مگابایت باشد.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatar: reader.result }));
        setError('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.username) {
      setError('لطفاً نام و نام کاربری را وارد کنید.');
      return;
    }

    try {
      const response = await fetch('/api/update_profile.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();

      if (result.success) {
        // به‌روزرسانی current_user در sessionStorage
        const currentUser = JSON.parse(sessionStorage.getItem('current_user') || '{}');
        const updatedUser = {
          ...currentUser,
          name: formData.name,
          email: formData.email,
          username: formData.username,
          avatar: formData.avatar
        };
        sessionStorage.setItem('current_user', JSON.stringify(updatedUser));

        setSaved(true);
        setError('');
        setTimeout(() => setSaved(false), 3000);
      } else {
        setError('خطا در ذخیره: ' + (result.error || 'نامشخص'));
      }
    } catch (err) {
      setError('خطا در ارتباط با سرور: ' + err.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">پروفایل کاربری</h1>
        <p className="text-sm text-gray-500">مدیریت اطلاعات شخصی و اطلاعات ورود</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8 space-y-8">
        {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100 text-center">{error}</div>}

        <div className="flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-gray-100">
          <div className="relative w-28 h-28 rounded-full overflow-hidden bg-gray-100 border-4 border-white shadow-md group shrink-0">
            {formData.avatar ? (
              <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400"><User size={48} /></div>
            )}
            <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer text-white text-xs font-semibold">
              تغییر عکس<input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
            </label>
          </div>
          <div className="text-center sm:text-right">
            <h3 className="font-bold text-lg text-gray-900">{formData.name || 'نام شما'}</h3>
            <p className="text-sm text-gray-500 mb-3">{formData.bio || 'بیوگرافی ثبت نشده'}</p>
            <label className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors text-xs font-semibold border border-gray-200">
              <Upload size={14} /> آپلود عکس جدید (حداکثر ۲MB)<input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2"><User size={16} /> نام و نام خانوادگی *</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2"><Mail size={16} /> ایمیل</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} dir="ltr" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-left" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">بیوگرافی (اختیاری)</label>
            <input type="text" name="bio" value={formData.bio} onChange={handleChange} className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200" />
          </div>
          
          <div className="md:col-span-2 mt-4">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2 mb-4">اطلاعات ورود</h3>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2"><User size={16} /> نام کاربری *</label>
            <input type="text" name="username" value={formData.username} onChange={handleChange} dir="ltr" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-left" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2"><Lock size={16} /> رمز عبور جدید (اختیاری)</label>
            <input type="text" name="password" value={formData.password} onChange={handleChange} dir="ltr" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-left" placeholder="اگر نمی‌خواهید تغییر دهید، خالی بگذارید" />
            <p className="text-[11px] text-gray-400 mt-1">برای تغییر رمز، رمز جدید را وارد کنید. در غیر این صورت خالی بگذارید.</p>
          </div>
        </div>

        <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
          <Button type="submit" variant="primary"><Save size={18} /> ذخیره تغییرات</Button>
          {saved && <span className="flex items-center gap-1.5 text-sm text-green-600 font-semibold animate-fade-up"><CheckCircle2 size={16} /> با موفقیت ذخیره شد</span>}
        </div>
      </form>
    </div>
  );
}