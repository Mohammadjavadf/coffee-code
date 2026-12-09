import { useState } from 'react';
import { Braces, Code2, CheckCircle2, Copy,  RefreshCw, Wand2 } from 'lucide-react';

const jsonExample = `{
  "id": 1001,
  "name": "Ali Ahmadi",
  "email": "ali@example.com",
  "active": true,
  "score": 98.5,
  "roles": ["developer", "seo"],
  "profile": { "city": "Tehran", "age": 25 }
}`;

const tsExample = `interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
  roles: string[];
}`;

export default function JsonToTsTool() {
  const [activeMode, setActiveMode] = useState('json-to-ts');
  
  // States for JSON -> TS
  const [jsonInput, setJsonInput] = useState('');
  const [tsOutput, setTsOutput] = useState('');
  const [jsonError, setJsonError] = useState('');
  
  // States for TS -> JSON
  const [tsInput, setTsInput] = useState('');
  const [jsonOutput, setJsonOutput] = useState('');
  const [tsError, setTsError] = useState('');

  const [status, setStatus] = useState('');
  
  // Options
  const [outputType, setOutputType] = useState('interface');
  const [rootName, setRootName] = useState('Root');
  const [isExport, setIsExport] = useState(false);
  const [isOptional, setIsOptional] = useState(false);

  // Utility
  const showToast = (msg) => {
    setStatus(msg);
    setTimeout(() => setStatus(''), 2500);
  };

  const copyToClipboard = (text) => {
    if (!text) return showToast('چیزی برای کپی وجود ندارد');
    navigator.clipboard.writeText(text);
    showToast('با موفقیت کپی شد!');
  };

  // ==========================================
  // ⚠️ کدهای منطقی (توابع تبدیل) را از فایل json-typescript.js خودتان اینجا کپی کنید ⚠️
  // ==========================================
  
  const handleJsonToTs = () => {
    setJsonError('');
    if (!jsonInput.trim()) {
      setJsonError('لطفاً ابتدا JSON را وارد کنید.');
      return;
    }
    try {
      JSON.parse(jsonInput); // بررسی اولیه
      
      // ⚠️ اینجا تابع convertJsonToTs خودتان را صدا بزنید ⚠️
      // const result = convertJsonToTs(JSON.parse(jsonInput));
      // setTsOutput(result);
      
      setTsOutput("// کدهای منطقی خود را اینجا قرار دهید.\n// خروجی TypeScript شما در این بخش نمایش داده می‌شود.");
      showToast('تبدیل انجام شد.');
    } catch (err) {
      setJsonError('JSON نامعتبر است: ' + err.message);
    }
  };

  const handleTsToJson = () => {
    setTsError('');
    if (!tsInput.trim()) {
      setTsError('لطفاً ابتدا TypeScript را وارد کنید.');
      return;
    }
    
    // ⚠️ اینجا تابع convertTsToJson خودتان را صدا بزنید ⚠️
    // const result = convertTsToJson(tsInput);
    // setJsonOutput(JSON.stringify(result, null, 2));
    
    setJsonOutput('{\n  "message": "کدهای منطقی خود را اینجا قرار دهید."\n}');
    showToast('تبدیل انجام شد.');
  };

  return (
    <div className="bg-white rounded-xl2 overflow-hidden" dir="rtl">
      
      {/* Mode Switch */}
      <div className="flex bg-coffee-50 p-1.5 m-4 md:m-6 rounded-xl border border-coffee-200">
        <button
          onClick={() => setActiveMode('json-to-ts')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
            activeMode === 'json-to-ts' ? 'bg-white text-brand-600 shadow-sm border border-coffee-100' : 'text-coffee-500 hover:text-coffee-800'
          }`}
        >
          <Braces size={18} /> JSON به TypeScript
        </button>
        <button
          onClick={() => setActiveMode('ts-to-json')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
            activeMode === 'ts-to-json' ? 'bg-white text-brand-600 shadow-sm border border-coffee-100' : 'text-coffee-500 hover:text-coffee-800'
          }`}
        >
          <Code2 size={18} /> TypeScript به JSON
        </button>
      </div>

      <div className="p-4 md:p-6 pt-0 md:pt-0">
        
        {/* ================= JSON TO TS ================= */}
        {activeMode === 'json-to-ts' && (
          <div className="animate-fade-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-coffee-900">ورودی و خروجی</h3>
              <button 
                onClick={() => { setJsonInput(jsonExample); handleJsonToTs(); }}
                className="text-sm font-semibold text-brand-600 bg-brand-50 hover:bg-brand-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
              >
                <Wand2 size={14} /> بارگذاری نمونه
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {/* Input */}
              <div className="border border-coffee-200 rounded-xl overflow-hidden flex flex-col">
                <div className="bg-coffee-50 px-4 py-2 flex justify-between items-center border-b border-coffee-200">
                  <div className="flex items-center gap-2">
                    <span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-0.5 rounded">JSON</span>
                    <span className="text-sm font-semibold text-coffee-800">ورودی</span>
                  </div>
                </div>
                <textarea
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  className="w-full h-80 p-4 bg-[#1e293b] text-gray-200 font-mono text-sm leading-relaxed outline-none resize-none"
                  dir="ltr"
                  placeholder="// JSON خود را اینجا وارد کنید..."
                />
                {jsonError && <div className="bg-red-50 text-red-600 text-xs p-2 px-4 border-t border-red-100">{jsonError}</div>}
              </div>

              {/* Output */}
              <div className="border border-coffee-200 rounded-xl overflow-hidden flex flex-col">
                <div className="bg-coffee-50 px-4 py-2 flex justify-between items-center border-b border-coffee-200">
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded">TS</span>
                    <span className="text-sm font-semibold text-coffee-800">خروجی</span>
                  </div>
                  <button onClick={() => copyToClipboard(tsOutput)} className="text-coffee-500 hover:text-brand-600 flex items-center gap-1 text-xs">
                    <Copy size={14} /> کپی
                  </button>
                </div>
                <textarea
                  value={tsOutput}
                  readOnly
                  className="w-full h-80 p-4 bg-[#1e293b] text-gray-200 font-mono text-sm leading-relaxed outline-none resize-none"
                  dir="ltr"
                  placeholder="// خروجی TypeScript..."
                />
              </div>
            </div>

            {/* Options */}
            <div className="mt-6 flex flex-wrap items-end gap-4 bg-coffee-50 p-4 rounded-xl border border-coffee-100">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-coffee-600 font-semibold">نوع خروجی</label>
                <select 
                  value={outputType} onChange={(e) => setOutputType(e.target.value)}
                  className="border border-coffee-200 rounded-lg px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-brand-200 outline-none"
                >
                  <option value="interface">Interface</option>
                  <option value="type">Type</option>
                </select>
              </div>
              
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-coffee-600 font-semibold">نام Root</label>
                <input 
                  type="text" value={rootName} onChange={(e) => setRootName(e.target.value)}
                  className="border border-coffee-200 rounded-lg px-3 py-2 text-sm w-32 bg-white focus:ring-2 focus:ring-brand-200 outline-none"
                />
              </div>

              <label className="flex items-center gap-2 bg-white border border-coffee-200 px-3 py-2 rounded-lg cursor-pointer h-[38px]">
                <input type="checkbox" checked={isExport} onChange={(e) => setIsExport(e.target.checked)} className="accent-brand-600" />
                <span className="text-sm text-coffee-700">export</span>
              </label>

              <label className="flex items-center gap-2 bg-white border border-coffee-200 px-3 py-2 rounded-lg cursor-pointer h-[38px]">
                <input type="checkbox" checked={isOptional} onChange={(e) => setIsOptional(e.target.checked)} className="accent-brand-600" />
                <span className="text-sm text-coffee-700">اختیاری (?)</span>
              </label>
            </div>

            <button onClick={handleJsonToTs} className="mt-6 w-full md:w-auto px-8 py-3 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-colors shadow-soft flex items-center justify-center gap-2">
              <RefreshCw size={18} /> تبدیل به TypeScript
            </button>
          </div>
        )}

        {/* ================= TS TO JSON ================= */}
        {activeMode === 'ts-to-json' && (
          <div className="animate-fade-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-coffee-900">ورودی و خروجی</h3>
              <button 
                onClick={() => { setTsInput(tsExample); handleTsToJson(); }}
                className="text-sm font-semibold text-brand-600 bg-brand-50 hover:bg-brand-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
              >
                <Wand2 size={14} /> بارگذاری نمونه
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
               {/* Input */}
               <div className="border border-coffee-200 rounded-xl overflow-hidden flex flex-col">
                <div className="bg-coffee-50 px-4 py-2 flex justify-between items-center border-b border-coffee-200">
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded">TS</span>
                    <span className="text-sm font-semibold text-coffee-800">ورودی</span>
                  </div>
                </div>
                <textarea
                  value={tsInput}
                  onChange={(e) => setTsInput(e.target.value)}
                  className="w-full h-80 p-4 bg-[#1e293b] text-gray-200 font-mono text-sm leading-relaxed outline-none resize-none"
                  dir="ltr"
                  placeholder="// TypeScript خود را اینجا وارد کنید..."
                />
                {tsError && <div className="bg-red-50 text-red-600 text-xs p-2 px-4 border-t border-red-100">{tsError}</div>}
              </div>

              {/* Output */}
              <div className="border border-coffee-200 rounded-xl overflow-hidden flex flex-col">
                <div className="bg-coffee-50 px-4 py-2 flex justify-between items-center border-b border-coffee-200">
                  <div className="flex items-center gap-2">
                    <span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-0.5 rounded">JSON</span>
                    <span className="text-sm font-semibold text-coffee-800">خروجی</span>
                  </div>
                  <button onClick={() => copyToClipboard(jsonOutput)} className="text-coffee-500 hover:text-brand-600 flex items-center gap-1 text-xs">
                    <Copy size={14} /> کپی
                  </button>
                </div>
                <textarea
                  value={jsonOutput}
                  readOnly
                  className="w-full h-80 p-4 bg-[#1e293b] text-gray-200 font-mono text-sm leading-relaxed outline-none resize-none"
                  dir="ltr"
                  placeholder="// خروجی JSON..."
                />
              </div>
            </div>

            <button onClick={handleTsToJson} className="mt-6 w-full md:w-auto px-8 py-3 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-colors shadow-soft flex items-center justify-center gap-2">
              <RefreshCw size={18} /> تبدیل به JSON
            </button>
          </div>
        )}
        
        {/* وضعیت */}
        {status && (
          <div className="mt-4 bg-accent-50 text-accent-700 px-4 py-2 rounded-lg text-sm inline-flex items-center gap-2 animate-fade-up">
            <CheckCircle2 size={16} /> {status}
          </div>
        )}
      </div>
    </div>
  );
}