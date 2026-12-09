import { Layout, Code2, Search, Smartphone } from 'lucide-react';

export const services = [
  {
    icon: Layout,
    title: 'طراحی سایت',
    description:
      'سایت‌های مدرن، واکنش‌گرا و سریع با تمرکز بر تجربه کاربری و تبدیل بازدیدکننده به مشتری.',
    color: 'brand',
    features: ['طراحی اختصاصی', 'واکنش‌گرا', 'سرعت بالا'],
  },
  {
    icon: Smartphone,
    title: 'طراحی با وردپرس',
    description:
      'سایت وردپرسی حرفه‌ای، قابل مدیریت و بهینه برای سئو؛ بدون نیاز به دانش فنی برای ویرایش.',
    color: 'coffee',
    features: ['قالب اختصاصی', 'پنل آسان', 'افزونه‌های بهینه'],
  },
  {
    icon: Code2,
    title: 'برنامه‌نویسی',
    description:
      'توسعه اپلیکیشن و سامانه‌های سفارشی با کد تمیز، مقیاس‌پذیر و امن با جدیدترین تکنولوژی‌ها.',
    color: 'accent',
    features: ['React و Node', 'کد تمیز', 'مقیاس‌پذیر'],
  },
  {
    icon: Search,
    title: 'سئو سایت',
    description:
      'بهینه‌سازی سایت برای موتورهای جستجو، افزایش رتبه و جذب ترافیک ارگانیک هدفمند.',
    color: 'brand',
    features: ['سئو فنی', 'سئو محتوا', 'گزارش ماهانه'],
  },
];

export const serviceColors = {
  brand: {
    bg: 'bg-brand-50',
    text: 'text-brand-600',
    ring: 'group-hover:ring-brand-200',
  },
  coffee: {
    bg: 'bg-coffee-100',
    text: 'text-coffee-700',
    ring: 'group-hover:ring-coffee-200',
  },
  accent: {
    bg: 'bg-accent-50',
    text: 'text-accent-600',
    ring: 'group-hover:ring-accent-200',
  },
};