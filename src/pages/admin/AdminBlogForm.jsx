import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, Save, Image as ImageIcon } from 'lucide-react';
import { getBlogPosts, createBlogPost, updateBlogPost } from '../../data/adminBlogStore';
import { blogCategories } from '../../data/blogData';
import Button from '../../components/ui/Button';

export default function AdminBlogForm() {
  const { slug } = useParams(); // اگر slug باشد یعنی در حالت ویرایش هستیم
  const navigate = useNavigate();
  const isEdit = Boolean(slug);

  // خواندن اطلاعات مقاله در زمان تعریف State (بدون نیاز به useEffect)
  const [formData, setFormData] = useState(() => {
    if (isEdit) {
      const posts = getBlogPosts();
      const post = posts.find(p => p.slug === slug);
      if (post) {
        return {
          title: post.title,
          category: post.category,
          categoryLabel: post.categoryLabel,
          excerpt: post.excerpt,
          image: post.image || '',
          readTime: post.readTime,
          author: post.author,
          color: post.color
        };
      }
    }
    // مقادیر پیش‌فرض برای مقاله جدید
    return {
      title: '',
      category: 'seo',
      categoryLabel: 'سئو',
      excerpt: '',
      image: '',
      readTime: '۵ دقیقه',
      author: 'مدیر Coffee Code',
      color: 'accent'
    };
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // اگر دسته‌بندی عوض شد، لیبل و رنگ هم عوض شود
    if (name === 'category') {
      const cat = blogCategories.find(c => c.key === value);
      if (cat) {
        setFormData(prev => ({
          ...prev,
          categoryLabel: cat.label,
          color: value === 'seo' ? 'accent' : value === 'wordpress' ? 'coffee' : 'brand'
        }));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.excerpt) {
      alert('لطفاً عنوان و خلاصه مقاله را وارد کنید.');
      return;
    }

    if (isEdit) {
      updateBlogPost(slug, formData);
    } else {
      createBlogPost(formData);
    }
    navigate('/admin/blog');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* هدر */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/admin/blog')} className="p-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
          <ArrowRight size={18} className="text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            {isEdit ? 'ویرایش مقاله' : 'مقاله جدید'}
          </h1>
          <p className="text-sm text-gray-500">اطلاعات مقاله را وارد کنید.</p>
        </div>
      </div>

      {/* فرم */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6">
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* عنوان */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">عنوان مقاله *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400"
              placeholder="مثلاً: راهنمای جامع سئو"
            />
          </div>

          {/* دسته‌بندی */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">دسته‌بندی</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200"
            >
              {blogCategories.filter(c => c.key !== 'all').map(cat => (
                <option key={cat.key} value={cat.key}>{cat.label}</option>
              ))}
            </select>
          </div>

          {/* زمان مطالعه */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">زمان مطالعه</label>
            <input
              type="text"
              name="readTime"
              value={formData.readTime}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200"
              placeholder="مثلاً: ۵ دقیقه"
            />
          </div>

          {/* لینک عکس */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <ImageIcon size={16} /> آدرس تصویر شاخص (URL)
            </label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              dir="ltr"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-left"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {/* خلاصه */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">خلاصه مقاله (Excerpt) *</label>
            <textarea
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 resize-none"
              placeholder="یک خلاصه کوتاه و جذاب از مقاله بنویسید..."
            />
          </div>
        </div>

        {/* دکمه‌ها */}
        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
          <Button type="submit" variant="primary">
            <Save size={18} />
            {isEdit ? 'ذخیره تغییرات' : 'انتشار مقاله'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/admin/blog')}>
            انصراف
          </Button>
        </div>
      </form>
    </div>
  );
}