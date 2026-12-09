import { Code2, Search, FileText,  Link, Type, Hash, Key, AlignRight, FileDigit } from 'lucide-react';

export const toolsCategories = [
  {
    id: 'programming',
    title: 'برنامه‌نویسی',
    icon: Code2,
    color: 'brand',
    tools: [
{ id: 'json-ts', title: 'تبدیل JSON به TypeScript', icon: Code2, desc: 'ابزار تبدیل سریع JSON و TS' },
      { id: 'uuid-generator', title: 'تولید UUID', icon: Key, desc: 'ساخت شناسه‌های یکتا برای برنامه‌نویسی' },
      { id: 'base64', title: 'تبدیل Base64', icon: FileDigit, desc: 'رمزگذاری و رمزگشایی متون' },
    ]
  },
  {
    id: 'seo',
    title: 'سئو',
    icon: Search,
    color: 'accent',
    tools: [
      { id: 'meta-generator', title: 'مولد متا تگ', icon: AlignRight, desc: 'ساخت تگ‌های عنوان و توضیحات' },
      { id: 'keyword-density', title: 'چگالی کلمات کلیدی', icon: Hash, desc: 'بررسی تکرار کلمات در متن' },
      { id: 'slug-generator', title: 'تولید اسلاگ URL', icon: Link, desc: 'تبدیل عنوان به آدرس سئوپسند' },
    ]
  },
  {
    id: 'text',
    title: 'متنی',
    icon: FileText,
    color: 'coffee',
    tools: [
      { id: 'word-counter', title: 'شمارنده کلمات', icon: Type, desc: 'شمارش کلمات، حروف و زمان خواندن' },
      { id: 'case-converter', title: 'تبدیل حروف', icon: Type, desc: 'تبدیل متن به حروف بزرگ یا کوچک' },
    ]
  }
];

// استخراج تمام ابزارها برای پیدا کردن آسان در صفحه مربوطه
export const allTools = toolsCategories.flatMap(cat => 
  cat.tools.map(tool => ({ 
    ...tool, 
    categoryId: cat.id, 
    categoryTitle: cat.title,
    color: cat.color 
  }))
);