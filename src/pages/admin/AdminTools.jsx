import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Plus, Trash2, Code2,  Eye, Edit } from 'lucide-react';
import { getTools, deleteTool } from '../../data/adminToolsStore';
import Button from '../../components/ui/Button';

export default function AdminTools() {
  const [tools, setTools] = useState(() => getTools());
  const [showQuickForm, setShowQuickForm] = useState(false);
  const [newTool, setNewTool] = useState({ title: '', desc: '', categoryId: 'programming' });

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!newTool.title) return;
    
    // برای فرم سریع، از addTool استفاده می‌کنیم
    // (در اینجا ما فقط عنوان و توضیح را ذخیره می‌کنیم، بدون کد)
    const toolsData = getTools();
    const catIndex = toolsData.findIndex(c => c.id === newTool.categoryId);
    
    if (catIndex !== -1) {
      toolsData[catIndex].tools.push({
        id: Date.now().toString(),
        title: newTool.title,
        desc: newTool.desc,
        icon: 'Wrench',
        isCustom: false // ابزار سریع (بدون کد)
      });
      localStorage.setItem('coffeecode_tools', JSON.stringify(toolsData));
      setTools(getTools());
      setNewTool({ title: '', desc: '', categoryId: 'programming' });
      setShowQuickForm(false);
    }
  };

  const handleDelete = (catId, toolId, title) => {
    if (window.confirm(`حذف ابزار "${title}"؟`)) {
      deleteTool(catId, toolId);
      setTools(getTools());
    }
  };

  return (
    <div className="space-y-6">
      {/* هدر صفحه */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">مدیریت ابزارها</h1>
          <p className="text-sm text-gray-500">افزودن، حذف و مدیریت ابزارهای سایت</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setShowQuickForm(!showQuickForm)} variant="secondary">
            <Plus size={18} /> ابزار سریع
          </Button>
          <Button to="/admin/tools/new" variant="primary">
            <Code2 size={18} /> ساخت ابزار با کد
          </Button>
        </div>
      </div>

      {/* فرم افزودن سریع (بدون کد) */}
      {showQuickForm && (
        <form onSubmit={handleQuickAdd} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4 animate-fade-up">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <Wrench size={18} className="text-brand-600" /> افزودن سریع ابزار (بدون کد)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">نام ابزار</label>
              <input type="text" value={newTool.title} onChange={e => setNewTool({...newTool, title: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-brand-200 outline-none" placeholder="مثلاً: مولد UUID" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">توضیح کوتاه</label>
              <input type="text" value={newTool.desc} onChange={e => setNewTool({...newTool, desc: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-brand-200 outline-none" placeholder="توضیح..." />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">دسته‌بندی</label>
              <select value={newTool.categoryId} onChange={e => setNewTool({...newTool, categoryId: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-brand-200 outline-none">
                {tools.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <Button type="button" variant="secondary" onClick={() => setShowQuickForm(false)}>انصراف</Button>
            <Button type="submit" variant="primary">ذخیره ابزار</Button>
          </div>
        </form>
      )}

      {/* لیست ابزارها */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map(cat => (
          <div key={cat.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 font-bold text-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wrench size={16} className="text-brand-600" /> {cat.title}
              </div>
              <span className="text-xs font-normal text-gray-500 bg-white px-2 py-0.5 rounded-full border border-gray-200">
                {cat.tools.length} ابزار
              </span>
            </div>
            
            <div className="divide-y divide-gray-100 flex-1">
              {cat.tools.length === 0 ? (
                <div className="p-8 text-center text-xs text-gray-400">
                  هنوز ابزاری در این دسته ثبت نشده است.
                </div>
              ) : (
                cat.tools.map(tool => (
                  <div key={tool.id} className="p-3 flex justify-between items-center group hover:bg-gray-50 transition-colors">
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-gray-800 flex items-center gap-2">
                        {tool.title}
                        {tool.isCustom && (
                          <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">کد سفارشی</span>
                        )}
                      </div>
                      <div className="text-xs text-gray-500 truncate mt-0.5">{tool.desc || 'بدون توضیح'}</div>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link 
                        to={`/tools/${cat.id}/${tool.id}`} 
                        target="_blank"
                        className="p-1.5 text-brand-600 hover:bg-brand-50 rounded"
                        title="مشاهده در سایت"
                      >
                        <Eye size={14} />
                      </Link>
                      <Link 
  to={`/admin/tools/edit/${cat.id}/${tool.id}`} 
  className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
  title="ویرایش ابزار"
>
  <Edit size={14} />
</Link>
                      <button 
                        onClick={() => handleDelete(cat.id, tool.id, tool.title)} 
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded"
                        title="حذف ابزار"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}