import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, Image as ImageIcon, Eye, EyeOff, Filter, ArrowUpDown } from 'lucide-react';
import { getBlogPosts, deleteBlogPost } from '../../data/adminBlogStore';
import Button from '../../components/ui/Button';

export default function AdminBlogList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // all | published | draft
  const [sortBy, setSortBy] = useState('newest'); // newest | oldest | title

  // دریافت داده‌ها از API
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const data = await getBlogPosts();
        setPosts(data || []);
      } catch (error) {
        console.error("Error loading posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const handleDelete = async (slug, title) => {
    if (window.confirm(`آیا از حذف مقاله "${title}" مطمئن هستید؟`)) {
      await deleteBlogPost(slug);
      // بعد از حذف، لیست را دوباره از سرور می‌خوانیم
      const data = await getBlogPosts();
      setPosts(data || []);
    }
  };

  // فیلتر و مرتب‌سازی
  const filteredPosts = posts
    .filter(p => {
      const matchSearch = p.title?.includes(search) || p.excerpt?.includes(search);
      const matchStatus = 
        filterStatus === 'all' ? true :
        filterStatus === 'published' ? p.isPublished !== false :
        p.isPublished === false;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'oldest') return Number(a.id) - Number(b.id);
      return Number(b.id) - Number(a.id); // newest (پیش‌فرض)
    });

  return (
    <div className="space-y-6">
      {/* هدر صفحه */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">مدیریت مقالات</h1>
          <p className="text-sm text-gray-500">ایجاد، ویرایش و حذف مقالات وبلاگ</p>
        </div>
        <Button to="/admin/blog/new" variant="primary">
          <Plus size={18} />
          مقاله جدید
        </Button>
      </div>

      {/* نوار ابزار (جستجو، فیلتر، مرتب‌سازی) */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="جستجو در عنوان یا خلاصه مقالات..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pr-10 pl-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={16} className="text-gray-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200 bg-white"
          >
            <option value="all">همه مقالات</option>
            <option value="published">منتشر شده</option>
            <option value="draft">پیش‌نویس‌ها</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <ArrowUpDown size={16} className="text-gray-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200 bg-white"
          >
            <option value="newest">جدیدترین</option>
            <option value="oldest">قدیمی‌ترین</option>
            <option value="title">بر اساس حروف الفبا</option>
          </select>
        </div>
      </div>

      {/* جدول مقالات */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-500 flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
            در حال بارگذاری مقالات...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-sm font-bold text-gray-700">عنوان</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-700">دسته‌بندی</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-700">وضعیت</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-700">نویسنده</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-700">تاریخ</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-700">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredPosts.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-10 text-center text-gray-500">
                      مقاله‌ای با این مشخصات پیدا نشد.
                    </td>
                  </tr>
                ) : (
                  filteredPosts.map((post) => (
                    <tr key={post.slug} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 overflow-hidden">
  {post.image ? (
    <img 
      src={
        post.image.startsWith('http') || post.image.startsWith('data:') 
          ? post.image 
          : `/${post.image}`
      }
      alt="" 
      className="w-full h-full object-cover" 
    />
  ) : (
    <ImageIcon size={18} className="text-gray-400" />
  )}
</div>
                          <div>
                            <div className="font-semibold text-gray-900 text-sm">{post.title}</div>
                            <div className="text-xs text-gray-400 mt-0.5" dir="ltr">/{post.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-50 text-brand-600">
                          {post.categoryLabel || 'عمومی'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {post.isPublished !== false ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                            <Eye size={12} /> منتشر شده
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
                            <EyeOff size={12} /> پیش‌نویس
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{post.author || 'مدیر'}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{post.date || 'امروز'}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/admin/blog/edit/${post.slug}`}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="ویرایش"
                          >
                            <Edit size={16} />
                          </Link>
                          <button
                            onClick={() => handleDelete(post.slug, post.title)}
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