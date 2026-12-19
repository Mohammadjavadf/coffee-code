import { useState } from 'react';
import { Plus, Trash2, Tag, FileText, Briefcase } from 'lucide-react';
import { getCategories, addCategory, deleteCategory } from '../../data/adminCategoryStore';
import Button from '../../components/ui/Button';

export default function AdminCategories() {
  const [categories, setCategories] = useState(() => getCategories());
  const [newLabel, setNewLabel] = useState('');
  const [newType, setNewType] = useState('both'); // both | blog | portfolio

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newLabel.trim()) return;
    addCategory({ label: newLabel, type: newType });
    setCategories(getCategories());
    setNewLabel('');
    setNewType('both');
  };

  const handleDelete = (key, label) => {
    if (window.confirm(`حذف دسته‌بندی "${label}"؟`)) {
      deleteCategory(key);
      setCategories(getCategories());
    }
  };

  // آیکون و برچسب برای هر نوع
  const getTypeBadge = (type) => {
    if (type === 'blog') return { icon: FileText, label: 'مقاله', color: 'bg-blue-50 text-blue-600' };
    if (type === 'portfolio') return { icon: Briefcase, label: 'نمونه‌کار', color: 'bg-accent-50 text-accent-600' };
    return { icon: Tag, label: 'هر دو', color: 'bg-brand-50 text-brand-600' };
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">مدیریت دسته‌بندی‌ها</h1>
        <p className="text-sm text-gray-500">دسته‌بندی‌های مشترک برای مقالات و نمونه‌کارها</p>
      </div>

      <form onSubmit={handleAdd} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">نام دسته‌بندی جدید *</label>
            <input 
              type="text" 
              value={newLabel} 
              onChange={(e) => setNewLabel(e.target.value)} 
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200" 
              placeholder="مثلاً: امنیت" 
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">نوع استفاده</label>
            <select 
              value={newType} 
              onChange={(e) => setNewType(e.target.value)} 
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200"
            >
              <option value="both">هر دو (مقاله و نمونه‌کار)</option>
              <option value="blog">فقط مقالات</option>
              <option value="portfolio">فقط نمونه‌کارها</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end pt-2">
          <Button type="submit" variant="primary">
            <Plus size={18} /> افزودن دسته‌بندی
          </Button>
        </div>
      </form>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 font-bold text-gray-900 flex items-center gap-2">
          <Tag size={18} className="text-brand-600" />
          لیست دسته‌بندی‌ها ({categories.length})
        </div>
        <ul className="divide-y divide-gray-100">
          {categories.map((cat) => {
            const badge = getTypeBadge(cat.type || 'both');
            return (
              <li key={cat.key} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-gray-800">{cat.label}</span>
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${badge.color}`}>
                    <badge.icon size={10} />
                    {badge.label}
                  </span>
                </div>
                <button 
                  onClick={() => handleDelete(cat.key, cat.label)} 
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}