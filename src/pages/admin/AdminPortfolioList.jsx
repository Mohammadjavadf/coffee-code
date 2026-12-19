import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, Image as ImageIcon } from 'lucide-react';
import { getPortfolioItems, deletePortfolioItem } from '../../data/adminPortfolioStore';
import Button from '../../components/ui/Button';

export default function AdminPortfolioList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // دریافت داده‌ها از API
  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      try {
        const data = await getPortfolioItems();
        setItems(data || []);
      } catch (error) {
        console.error("Error loading portfolio:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const handleDelete = async (id, title) => {
    if (window.confirm(`آیا از حذف پروژه "${title}" مطمئن هستید؟`)) {
      await deletePortfolioItem(id);
      const data = await getPortfolioItems();
      setItems(data || []);
    }
  };

  const filteredItems = items.filter(p => p.title && p.title.includes(search));

  return (
    <div className="space-y-6">
      {/* هدر صفحه */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">مدیریت نمونه‌کارها</h1>
          <p className="text-sm text-gray-500">ایجاد، ویرایش و حذف پروژه‌های سایت</p>
        </div>
        <Button to="/admin/portfolio/new" variant="primary">
          <Plus size={18} />
          پروژه جدید
        </Button>
      </div>

      {/* جستجو */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <div className="relative max-w-md">
          <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="جستجو در عنوان پروژه‌ها..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pr-10 pl-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400"
          />
        </div>
      </div>

      {/* جدول */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-500 flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
            در حال بارگذاری پروژه‌ها...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-sm font-bold text-gray-700">عنوان پروژه</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-700">دسته‌بندی</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-700">نتیجه</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-700">سال</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-700">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-10 text-center text-gray-500">
                      پروژه‌ای پیدا نشد.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 overflow-hidden">
  {item.image ? (
    <img 
      src={
        item.image.startsWith('http') || item.image.startsWith('data:') 
          ? item.image 
          : `/${item.image}`
      }
      alt="" 
      className="w-full h-full object-cover" 
    />
  ) : (
    <ImageIcon size={18} className="text-gray-400" />
  )}
</div>
                          <div>
                            <div className="font-semibold text-gray-900 text-sm">{item.title}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-50 text-brand-600">
                          {item.categoryLabel || item.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-green-600 font-semibold">{item.result}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{item.year || '۱۴۰۳'}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/admin/portfolio/edit/${item.id}`}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="ویرایش"
                          >
                            <Edit size={16} />
                          </Link>
                          <button
                            onClick={() => handleDelete(item.id, item.title)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="حذف"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}