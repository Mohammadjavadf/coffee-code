import { useState, useEffect } from 'react';
import { Users,  Trash2, Shield, Activity, UserPlus, Clock } from 'lucide-react';
import { getUsers, addUser, deleteUser, getActivityLogs } from '../../data/adminUsersStore';
import Button from '../../components/ui/Button';

const roles = [
  { key: 'admin', label: 'مدیر کل' },
  { key: 'editor', label: 'ویرایشگر' },
  { key: 'author', label: 'نویسنده' },
];

export default function AdminUsers() {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', username: '', password: '', role: 'author' });

  // دریافت داده‌ها با cleanup برای جلوگیری از رندر آبشاری
  useEffect(() => {
    let ignore = false;

    const loadData = async () => {
      try {
        const [usersData, logsData] = await Promise.all([
          getUsers(),
          getActivityLogs()
        ]);
        if (!ignore) {
          setUsers(Array.isArray(usersData) ? usersData : []);
          setLogs(Array.isArray(logsData) ? logsData : []);
          setLoading(false);
        }
      } catch (error) {
        if (!ignore) {
          console.error("Error:", error);
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      ignore = true;
    };
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [usersData, logsData] = await Promise.all([
        getUsers(),
        getActivityLogs()
      ]);
      setUsers(Array.isArray(usersData) ? usersData : []);
      setLogs(Array.isArray(logsData) ? logsData : []);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.username || !formData.password) {
      alert('لطفاً نام، نام کاربری و رمز عبور را وارد کنید.');
      return;
    }
    await addUser(formData);
    setShowForm(false);
    setFormData({ name: '', email: '', username: '', password: '', role: 'author' });
    fetchData();
  };

const handleDelete = async (id, name) => {
  if (id === 1) {
    alert('ادمین اصلی قابل حذف نیست.');
    return;
  }
  if (window.confirm(`حذف کاربر "${name}"؟`)) {
    await deleteUser(id);
    fetchData();
  }
};

  if (loading) return <div className="p-10 text-center text-gray-500">در حال بارگذاری...</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">مدیریت کاربران</h1>
          <p className="text-sm text-gray-500">افزودن مدیران جدید و مشاهده فعالیت‌ها</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} variant="primary">
          <UserPlus size={18} /> کاربر جدید
        </Button>
      </div>

      <div className="flex bg-gray-100 p-1 rounded-xl w-fit">
        <button onClick={() => setActiveTab('users')} className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'users' ? 'bg-white text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
          <Users size={16} /> لیست کاربران
        </button>
        <button onClick={() => setActiveTab('logs')} className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'logs' ? 'bg-white text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
          <Activity size={16} /> لاگ فعالیت‌ها
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAddUser} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4 animate-fade-up">
          <h3 className="font-bold text-gray-900">افزودن کاربر جدید</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="block text-xs font-semibold text-gray-600 mb-1">نام *</label><input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm" /></div>
            <div><label className="block text-xs font-semibold text-gray-600 mb-1">ایمیل</label><input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} dir="ltr" className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-left" /></div>
            <div><label className="block text-xs font-semibold text-gray-600 mb-1">نام کاربری *</label><input type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} dir="ltr" className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-left" /></div>
            <div><label className="block text-xs font-semibold text-gray-600 mb-1">رمز عبور *</label><input type="text" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} dir="ltr" className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-left" /></div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-600 mb-1">سطح دسترسی</label>
              <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm">
                {roles.map(r => <option key={r.key} value={r.key}>{r.label}</option>)}
              </select>
              <p className="text-[11px] text-gray-400 mt-1">
                مدیر کل: دسترسی کامل | ویرایشگر: مقالات، نمونه‌کارها، دسته‌بندی‌ها، پیام‌ها | نویسنده: فقط مقالات
              </p>
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>انصراف</Button>
            <Button type="submit" variant="primary">ذخیره کاربر</Button>
          </div>
        </form>
      )}

      {activeTab === 'users' ? (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">کاربر</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">نام کاربری</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">سطح دسترسی</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">تاریخ عضویت</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.length === 0 ? (
                <tr><td colSpan="5" className="px-6 py-10 text-center text-gray-500">کاربری یافت نشد.</td></tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold">{user.name?.charAt(0) || '?'}</div>
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">{user.name}</div>
                          <div className="text-xs text-gray-500">{user.email || '—'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 font-mono" dir="ltr">{user.username}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${user.role === 'admin' ? 'bg-red-50 text-red-600' : user.role === 'editor' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
                        <Shield size={12} /> {roles.find(r => r.key === user.role)?.label || user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{user.createdAt}</td>
                    <td className="px-6 py-4">
                      {user.role !== 'admin' && (
                        <button onClick={() => handleDelete(user.id, user.name)}  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="حذف">
                          <Trash2 size={16} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {logs.length === 0 ? <div className="p-10 text-center text-gray-500">هنوز فعالیتی ثبت نشده.</div> : (
            <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
              {logs.map((log) => (
                <div key={log.id} className="p-4 flex items-start gap-4 hover:bg-gray-50 transition-colors">
                  <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center shrink-0 mt-0.5">
                    <Activity size={15} className="text-gray-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm">
                      <span className="font-bold text-gray-900">{log.user_name}</span>
                      <span className="text-gray-500"> — </span>
                      <span className="font-semibold text-brand-600">{log.action}</span>
                    </div>
                    {log.details && <div className="text-xs text-gray-500 mt-1">{log.details}</div>}
                    <div className="text-[11px] text-gray-400 mt-1 flex items-center gap-2">
                      <Clock size={11} />
                      {log.created_at}
                      {log.ip_address && <span>| IP: {log.ip_address}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}