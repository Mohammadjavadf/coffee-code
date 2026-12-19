import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  MessageSquare,
  Settings,
  LogOut,
  Coffee,
  Menu,
  X,
  User,
  Wrench,
  Users,
  Tag,
  Shield,
} from "lucide-react";
import { useAuth } from "../../context/auth";
import { logActivity } from "../../data/adminUsersStore";

const allMenuItems = [
  {
    label: "نمای کلی",
    path: "/admin",
    icon: LayoutDashboard,
    roles: ["admin", "editor", "author"],
  },
  {
    label: "مقالات",
    path: "/admin/blog",
    icon: FileText,
    roles: ["admin", "editor", "author"],
  },
  {
    label: "دسته‌بندی‌ها",
    path: "/admin/categories",
    icon: Tag,
    roles: ["admin", "editor"],
  },
  {
    label: "نمونه‌کارها",
    path: "/admin/portfolio",
    icon: Briefcase,
    roles: ["admin", "editor"],
  },
  { label: "ابزارها", path: "/admin/tools", icon: Wrench, roles: ["admin"] },
  {
    label: "پیام‌ها",
    path: "/admin/messages",
    icon: MessageSquare,
    roles: ["admin", "editor"],
  },
  { label: "کاربران", path: "/admin/users", icon: Users, roles: ["admin"] },
  {
    label: "پروفایل",
    path: "/admin/profile",
    icon: User,
    roles: ["admin", "editor", "author"],
  },
  {
    label: "تنظیمات",
    path: "/admin/settings",
    icon: Settings,
    roles: ["admin"],
  },
];

export default function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

const currentUser = JSON.parse(sessionStorage.getItem('current_user') || '{}');
  const userRole = currentUser.role || "author";

  // فیلتر منو بر اساس نقش
  const menuItems = allMenuItems.filter((item) =>
    item.roles.includes(userRole),
  );

  const handleLogout = async () => {
    await logActivity(
      "خروج از پنل",
      `کاربر ${currentUser.name} از داشبورد خارج شد`,
    );
    logout();
    navigate("/login");
  };

  const roleLabel =
    {
      admin: "مدیر کل",
      editor: "ویرایشگر",
      author: "نویسنده",
    }[userRole] || "کاربر";

  return (
    <div className="min-h-screen bg-gray-50 flex" dir="rtl">
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 right-0 h-screen w-64 bg-coffee-900 text-white z-50 flex flex-col transition-transform duration-300 shrink-0 ${isSidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}`}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-coffee-800 shrink-0">
          <Link to="/" className="flex items-center gap-2">
            <Coffee size={24} className="text-brand-400" />
            <span className="font-bold text-lg">
              Coffee<span className="text-brand-400">Admin</span>
            </span>
          </Link>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden text-coffee-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive =
              location.pathname === item.path ||
              (item.path !== "/admin" &&
                location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive ? "bg-brand-600 text-white shadow-sm" : "text-coffee-300 hover:bg-coffee-800 hover:text-white"}`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-coffee-800 shrink-0">
          <Link
            to="/admin/profile"
            className="flex items-center gap-3 px-4 py-3 mb-2 rounded-xl hover:bg-coffee-800 transition-colors group"
          >
            <div className="w-10 h-10 rounded-full bg-coffee-800 flex items-center justify-center overflow-hidden shrink-0 border-2 border-transparent group-hover:border-brand-500 transition-colors">
              {currentUser.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User size={18} className="text-coffee-300" />
              )}
            </div>
            <div className="text-sm overflow-hidden">
              <div className="font-bold truncate">
                {currentUser.name || "کاربر"}
              </div>
              <div className="text-xs text-coffee-400 truncate flex items-center gap-1">
                <Shield size={10} /> {roleLabel}
              </div>
            </div>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
          >
            <LogOut size={18} />
            خروج از حساب
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 shrink-0">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
          >
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-4 mr-auto">
            <Link
              to="/"
              target="_blank"
              className="text-sm text-gray-500 hover:text-brand-600 transition-colors hidden sm:block"
            >
              مشاهده سایت ↗
            </Link>
            <div className="w-px h-6 bg-gray-200 hidden sm:block"></div>
            <Link
              to="/admin/profile"
              className="flex items-center gap-2 hover:bg-gray-50 p-1.5 pr-2 rounded-lg transition-colors border border-transparent hover:border-gray-200"
            >
              <span className="text-sm font-semibold text-gray-700 hidden sm:block">
                {currentUser.name}
              </span>
              <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center overflow-hidden shrink-0">
                {currentUser.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={16} />
                )}
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
