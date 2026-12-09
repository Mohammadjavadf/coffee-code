import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, Image as ImageIcon } from 'lucide-react';
import { getBlogPosts, deleteBlogPost } from '../../data/adminBlogStore';
import Button from '../../components/ui/Button';

export default function AdminBlogList() {
  // خواندن مستقیم در زمان تعریف State
  const [posts, setPosts] = useState(() => getBlogPosts());
  const [search, setSearch] = useState('');

  const handleDelete = (slug, title) => {
    if (window.confirm(`آیا از حذف مقاله "${title}" مطمئن هستید؟`)) {
      deleteBlogPost(slug);
      setPosts(getBlogPosts());
    }
  };

  const filteredPosts = posts.filter(p => p.title.includes(search));

  return (
    <div className="space-y-6">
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

      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <div className="relative max-w-md">
          <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="جستجو در عنوان مقالات..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pr-10 pl-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">عنوان</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">دسته‌بندی</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">نویسنده</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">تاریخ</th>
                <th className="px-6 py-4 text-sm font-bold text-gray-700">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredPosts.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-gray-500">
                    مقاله‌ای پیدا نشد.
                  </td>
                </tr>
              ) : (
                filteredPosts.map((post) => (
                  <tr key={post.slug} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 overflow-hidden">
                          {post.image ? (
                            <img src={post.image} alt="" className="w-full h-full object-cover" />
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
                        {post.categoryLabel}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{post.author}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{post.date}</td>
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
      </div>
    </div>
  );
}