import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, Save, Code2, FileCode, FileText, Wrench, Eye } from 'lucide-react';
import { updateTool, getTools } from '../../data/adminToolsStore';
import Button from '../../components/ui/Button';

export default function AdminEditTool() {
  const { categoryId, toolId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(() => {
    const tools = getTools();
    const cat = tools.find(c => c.id === categoryId);
    const tool = cat?.tools.find(t => t.id === toolId);
    
    if (tool) {
      return {
        title: tool.title || '',
        desc: tool.desc || '',
        categoryId: categoryId,
        icon: tool.icon || 'Wrench',
        html: tool.code?.html || '',
        css: tool.code?.css || '',
        js: tool.code?.js || '',
        isCustom: tool.isCustom || false,
      };
    }
    return {
      title: '', desc: '', categoryId: 'programming', icon: 'Wrench',
      html: '', css: '', js: '', isCustom: false
    };
  });

  const [preview, setPreview] = useState(null);
  const categories = getTools();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePreview = () => {
    const combinedHtml = `
      <!DOCTYPE html>
      <html lang="fa" dir="rtl">
        <head>
          <meta charset="UTF-8">
          <style>${formData.css}</style>
        </head>
        <body>
          ${formData.html}
          <script>${formData.js}</script>
        </body>
      </html>
    `;
    setPreview(combinedHtml);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.html && formData.isCustom) {
      alert('لطفاً عنوان را وارد کنید (و اگر ابزار سفارشی است، کد HTML را).');
      return;
    }

    // اگر دسته‌بندی تغییر کرده باشد، باید ابزار از دسته قبلی حذف و به دسته جدید اضافه شود
    if (formData.categoryId !== categoryId) {
      // حذف از دسته قبلی
      const toolsData = getTools();
      const oldCatIndex = toolsData.findIndex(c => c.id === categoryId);
      if (oldCatIndex !== -1) {
        toolsData[oldCatIndex].tools = toolsData[oldCatIndex].tools.filter(t => t.id !== toolId);
      }
      
      // اضافه به دسته جدید
      const newCatIndex = toolsData.findIndex(c => c.id === formData.categoryId);
      if (newCatIndex !== -1) {
        toolsData[newCatIndex].tools.push({
          id: toolId,
          title: formData.title,
          desc: formData.desc,
          icon: formData.icon,
          isCustom: formData.isCustom,
          code: formData.isCustom ? { html: formData.html, css: formData.css, js: formData.js } : undefined
        });
      }
      localStorage.setItem('coffeecode_tools', JSON.stringify(toolsData));
    } else {
      // اگر دسته‌بندی تغییر نکرده، فقط آپدیت کنیم
      updateTool(categoryId, toolId, {
        title: formData.title,
        desc: formData.desc,
        icon: formData.icon,
        isCustom: formData.isCustom,
        code: formData.isCustom ? { html: formData.html, css: formData.css, js: formData.js } : undefined
      });
    }

    navigate('/admin/tools');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      {/* هدر */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/admin/tools')} className="p-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <ArrowRight size={18} className="text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">ویرایش ابزار</h1>
            <p className="text-sm text-gray-500">اطلاعات و کدهای ابزار را تغییر دهید.</p>
          </div>
        </div>
        <div className="flex gap-2">
          {formData.isCustom && (
            <Button type="button" variant="secondary" onClick={handlePreview}>
              <Eye size={18} /> پیش‌نمایش
            </Button>
          )}
          <Button onClick={handleSubmit} variant="primary">
            <Save size={18} /> ذخیره تغییرات
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ستون تنظیمات */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">
            <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
              <Wrench size={18} className="text-brand-600" /> مشخصات ابزار
            </h3>
            
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">نام ابزار *</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-sm" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">توضیح کوتاه</label>
              <input type="text" name="desc" value={formData.desc} onChange={handleChange} className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-sm" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">دسته‌بندی</label>
                <select name="categoryId" value={formData.categoryId} onChange={handleChange} className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-sm">
                  {categories.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">آیکون</label>
                <select name="icon" value={formData.icon} onChange={handleChange} className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-sm">
                  <option value="Wrench">آچار</option>
                  <option value="Code2">کد</option>
                  <option value="FileText">متن</option>
                  <option value="Search">جستجو</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-100 rounded-lg mt-2">
              <input 
                type="checkbox" 
                id="isCustom" 
                checked={formData.isCustom} 
                onChange={(e) => setFormData(prev => ({ ...prev, isCustom: e.target.checked }))}
                className="w-4 h-4 accent-blue-600 cursor-pointer" 
              />
              <label htmlFor="isCustom" className="text-sm font-semibold text-blue-800 cursor-pointer">
                این ابزار دارای کد سفارشی (HTML/CSS/JS) است
              </label>
            </div>
          </div>

          {formData.isCustom && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileCode size={18} className="text-blue-600" /> کد CSS
              </h3>
              <textarea 
                name="css" value={formData.css} onChange={handleChange} 
                rows={10} dir="ltr"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 bg-[#1e293b] text-gray-200 font-mono text-xs leading-relaxed resize-y"
                placeholder="/* کدهای CSS */"
              />
            </div>
          )}
        </div>

        {/* ستون کدها */}
        {formData.isCustom && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Code2 size={18} className="text-orange-500" /> کد HTML *
              </h3>
              <textarea 
                name="html" value={formData.html} onChange={handleChange} 
                rows={12} dir="ltr"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 bg-[#1e293b] text-gray-200 font-mono text-xs leading-relaxed resize-y"
                placeholder="<div class='my-tool'>...</div>"
              />
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText size={18} className="text-yellow-500" /> کد JavaScript
              </h3>
              <textarea 
                name="js" value={formData.js} onChange={handleChange} 
                rows={12} dir="ltr"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 bg-[#1e293b] text-gray-200 font-mono text-xs leading-relaxed resize-y"
                placeholder="// کدهای JS"
              />
            </div>
          </div>
        )}
      </div>

      {/* پیش‌نمایش */}
      {preview && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-up">
          <div className="bg-white rounded-2xl w-full max-w-5xl h-[80vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
              <h3 className="font-bold text-gray-900">پیش‌نمایش ابزار</h3>
              <button onClick={() => setPreview(null)} className="text-gray-500 hover:text-red-500 font-semibold text-sm">بستن</button>
            </div>
            <iframe srcDoc={preview} title="Preview" className="flex-1 w-full border-none" />
          </div>
        </div>
      )}
    </div>
  );
}