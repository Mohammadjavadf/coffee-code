import { Link } from 'react-router-dom';
import { ArrowRight, Coffee, LayoutDashboard } from 'lucide-react';

export default function AdminNotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-4">
      <div className="w-24 h-24 bg-coffee-100 text-coffee-600 rounded-full flex items-center justify-center mb-6">
        <Coffee size={48} />
      </div>
      <h1 className="text-4xl font-bold text-gray-900 mb-4">۴۰۴</h1>
      <h2 className="text-xl font-bold text-gray-700 mb-2">صفحه مورد نظر پیدا نشد</h2>
      <p className="text-gray-500 mb-8 max-w-md">
        آدرسی که وارد کردید در پنل مدیریت وجود ندارد. ممکن است آدرس را اشتباه وارد کرده باشید یا این صفحه حذف شده باشد.
      </p>
      <Link 
        to="/admin" 
        className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 text-white rounded-xl font-semibold hover:bg-brand-700 transition-colors shadow-soft"
      >
        <LayoutDashboard size={18} />
        بازگشت به داشبورد
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}