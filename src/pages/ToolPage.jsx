import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Wrench } from 'lucide-react';
import SEO from '../components/ui/SEO';
import { getTools } from '../data/adminToolsStore';
import JsonToTsTool from '../components/tools/JsonToTsTool';

export default function ToolPage() {
  const { category, toolId } = useParams();
  
  const toolsData = getTools();
  const catData = toolsData.find(c => c.id === category);
  const tool = catData?.tools.find(t => t.id === toolId);

  if (!tool) {
    return (
      <div className="container-custom section-padding text-center">
        <div className="text-6xl mb-4">☕</div>
        <h1 className="text-2xl font-bold text-coffee-900 mb-4">ابزار مورد نظر پیدا نشد</h1>
        <Link to="/" className="text-brand-600 hover:underline">بازگشت به خانه</Link>
      </div>
    );
  }

  // آماده‌سازی کد ابزار سفارشی برای iframe تمام صفحه
  const customSrcDoc = tool.isCustom ? `
    <!DOCTYPE html>
    <html lang="fa" dir="rtl">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          html, body { 
            margin: 0; 
            padding: 0; 
            width: 100%; 
            height: 100%; 
            font-family: 'Vazirmatn', Tahoma, sans-serif; 
            background-color: #FAF8F5;
          }
          ${tool.code?.css || ''}
        </style>
        <link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" rel="stylesheet" type="text/css" />
      </head>
      <body>
        ${tool.code?.html || ''}
        <script>
          try {
            ${tool.code?.js || ''}
          } catch (err) {
            console.error('Tool Script Error:', err);
          }
        </script>
      </body>
    </html>
  ` : null;

  return (
    <div className="bg-coffee-50 min-h-screen flex flex-col">
      <SEO 
        title={`${tool.title} | ابزارهای Coffee Code`}
        description={tool.desc}
        path={`/tools/${category}/${toolId}`}
      />

      {/* نوار باریک بالا برای ناوبری (بسیار کوچک) */}
      <div className="bg-white border-b border-coffee-100 py-3 px-4 md:px-8 shrink-0">
        <div className="container-custom flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-coffee-500">
            <Link to="/" className="hover:text-brand-600 transition-colors">خانه</Link>
            <span className="text-coffee-300">/</span>
            <span>ابزارها</span>
            <span className="text-coffee-300">/</span>
            <span className="text-coffee-800 font-bold flex items-center gap-1.5">
              <Wrench size={14} className="text-brand-600" />
              {tool.title}
            </span>
          </div>
          <Link to="/tools" className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1 bg-brand-50 px-3 py-1.5 rounded-lg transition-colors">
            سایر ابزارها <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* بدنه ابزار (تمام صفحه) */}
      <div className="flex-1 w-full relative">
        
        {/* اگر ابزار سفارشی بود */}
        {tool.isCustom && customSrcDoc && (
          <iframe
            srcDoc={customSrcDoc}
            title={tool.title}
            className="absolute inset-0 w-full h-full border-none"
          />
        )}

        {/* اگر ابزار از پیش تعریف شده بود (مثل JSON to TS) */}
        {!tool.isCustom && tool.id === 'json-ts' && (
          <div className="container-custom py-8">
            <JsonToTsTool />
          </div>
        )}
        
        {!tool.isCustom && tool.id !== 'json-ts' && (
          <div className="flex items-center justify-center h-full text-coffee-500">
            کد این ابزار هنوز اضافه نشده است. (در حال توسعه)
          </div>
        )}
      </div>
    </div>
  );
}