import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, Briefcase, MessageSquare, Settings, LogOut, Coffee, Menu, X, User } from 'lucide-react';
import { useAuth } from '../../context/auth';

const menuItems = [
  { label: 'نمای کلی', path: '/admin', icon: LayoutDashboard },
  { label: 'مقالات', path: '/admin/blog', icon: FileText },
  { label: 'نمونه‌کارها', path: '/admin/portfolio', icon: Briefcase },
  { label: 'پیام‌ها', path: '/admin/messages', icon: MessageSquare },
  { label: 'تنظیمات', path: '/admin/settings', icon: Settings },
];

export default function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex" dir="rtl">
      
      {/* Sidebar (Mobile Overlay) */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static top-0 right-0 h-full w-64 bg-coffee-900 text-white z-50 flex flex-col transition-transform duration-300
        ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-coffee-800">
          <Link to="/" className="flex items-center gap-2">
            <Coffee size={24} className="text-brand-400" />
            <span className="font-bold text-lg">Coffee<span className="text-brand-400">Admin</span></span>
          </Link>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-coffee-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-brand-600 text-white shadow-sm' 
                    : 'text-coffee-300 hover:bg-coffee-800 hover:text-white'
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User / Logout */}
        <div className="p-4 border-t border-coffee-800">
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-coffee-800 flex items-center justify-center">
              <User size={16} className="text-coffee-300" />
            </div>
            <div className="text-sm">
              <div className="font-bold">مدیر سیستم</div>
              <div className="text-xs text-coffee-400">admin@coffeecode.ir</div>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
          >
            <LogOut size={18} />
            خروج از حساب
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
          >
            <Menu size={24} />
          </button>
          
          <div className="flex items-center gap-4 mr-auto">
            <Link to="/" target="_blank" className="text-sm text-gray-500 hover:text-brand-600 transition-colors">
              مشاهده سایت ↗
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}