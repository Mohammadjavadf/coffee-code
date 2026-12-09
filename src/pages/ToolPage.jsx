import { useParams, Link } from 'react-router-dom';
import { Wrench, ShieldCheck, Zap } from 'lucide-react';
import Container from '../components/ui/Container';
import SEO from '../components/ui/SEO';
import { allTools } from '../data/toolsData';
import JsonToTsTool from '../components/tools/JsonToTsTool';

export default function ToolPage() {
  const { category, toolId } = useParams();
  const tool = allTools.find(t => t.categoryId === category && t.id === toolId);

  if (!tool) {
    return (
      <div className="container-custom section-padding text-center">
        <div className="text-6xl mb-4">☕</div>
        <h1 className="text-2xl font-bold text-coffee-900 mb-4">ابزار مورد نظر پیدا نشد</h1>
        <Link to="/" className="text-brand-600 hover:underline">بازگشت به خانه</Link>
      </div>
    );
  }

  return (
    <div className="bg-coffee-50 min-h-screen pb-16">
      <SEO 
        title={`${tool.title} | ابزارهای Coffee Code`}
        description={tool.desc}
        path={`/tools/${category}/${toolId}`}
      />

      {/* هدر کوچک ابزار */}
      <div className="bg-white border-b border-coffee-100 py-6 mb-8">
        <Container>
          <div className="flex items-center gap-2 text-sm text-coffee-500 mb-2">
            <Link to="/" className="hover:text-brand-600">خانه</Link>
            <span>/</span>
            <span>ابزارها</span>
            <span>/</span>
            <span className="text-coffee-800 font-medium">{tool.title}</span>
          </div>
          <h1 className="text-2xl font-bold text-coffee-900 flex items-center gap-2">
            <Wrench className="text-brand-600" />
            {tool.title}
          </h1>
        </Container>
      </div>

      {/* بدنه ابزار */}
      <Container>
        <div className="bg-white rounded-2xl shadow-sm border border-coffee-100 p-2 md:p-6 mb-8">
          {/* رندر کردن کامپوننت ابزار بر اساس آیدی */}
          {tool.id === 'json-ts' && <JsonToTsTool />}
          {tool.id !== 'json-ts' && (
            <div className="text-center py-20 text-coffee-500">
              کد این ابزار هنوز اضافه نشده است. (در حال توسعه)
            </div>
          )}
        </div>

        {/* بخش سئوی توضیحات ابزار */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl p-8 border border-coffee-100">
          <h2 className="text-xl font-bold text-coffee-900 mb-4 flex items-center gap-2">
            <Zap className="text-accent-500" />
            درباره این ابزار
          </h2>
          <p className="text-coffee-600 leading-relaxed mb-4">
            ابزار {tool.title} یکی از ابزارهای رایگان و کاربردی Coffee Code است. {tool.desc}
            این ابزار کاملاً در مرورگر شما اجرا می‌شود و هیچ داده‌ای به سرور ارسال نمی‌شود، بنابراین امنیت و حریم خصوصی شما تضمین شده است.
          </p>
          <div className="flex items-center gap-2 text-sm text-accent-600 bg-accent-50 p-3 rounded-lg inline-flex">
            <ShieldCheck size={18} />
            ۱۰۰٪ امن و رایگان - بدون نیاز به ثبت‌نام
          </div>
        </div>
      </Container>
    </div>
  );
}