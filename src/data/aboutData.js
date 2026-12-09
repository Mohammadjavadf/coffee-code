import { Coffee, Users, ShieldCheck, Heart, Target, Zap, Award } from 'lucide-react';

export const values = [
  {
    icon: Coffee,
    title: 'خلاقیت با طعم قهوه',
    description: 'باور داریم بهترین ایده‌ها با یک فنجان قهوه و کمی مکث شکل می‌گیرند. ما به هر پروژه با نگاه خلاقانه و متفاوت نگاه می‌کنیم.',
    color: 'coffee',
  },
  {
    icon: ShieldCheck,
    title: 'صداقت و شفافیت',
    description: 'قیمت‌ها شفاف است، گزارش‌ها دقیق و وعده‌ها واقعی. هیچ چیز پنهانی وجود ندارد و همیشه می‌دانی پولت کجا خرج می‌شود.',
    color: 'brand',
  },
  {
    icon: Target,
    title: 'تمرکز بر نتیجه',
    description: 'ما فقط سایت تحویل نمی‌دهیم؛ به دنبال رشد واقعی کسب‌وکارت هستیم. هر تصمیم فنی و طراحی با هدف نتیجه‌گیری گرفته می‌شود.',
    color: 'accent',
  },
  {
    icon: Heart,
    title: 'پشتیبانی واقعی',
    description: 'رابطه ما با تحویل پروژه تمام نمی‌شود. تا وقتی سایتت زنده است، کنارت هستیم و پاسخگوی سؤالاتت هستیم.',
    color: 'coffee',
  },
];

export const team = [
  {
    name: 'امیر حسینی',
    role: 'بنیان‌گذار و مدیر فنی',
    bio: 'بیش از ۸ سال تجربه در توسعه وب و معماری نرم‌افزار. عاشق کد تمیز و قهوه اسپرسو.',
    initial: 'ا',
    color: 'brand',
  },
  {
    name: 'نگار موسوی',
    role: 'طراح ارشد UI/UX',
    bio: 'متخصص طراحی تجربه کاربری با نگاه مینیمال. باور دارد طراحی خوب یعنی سادگی و کارایی.',
    initial: 'ن',
    color: 'coffee',
  },
  {
    name: 'رضا کاظمی',
    role: 'متخصص سئو',
    bio: 'استراتژیست سئو با سابقه صعود ده‌ها سایت به صفحه اول گوگل. عاشق داده و تحلیل.',
    initial: 'ر',
    color: 'accent',
  },
  {
    name: 'سحر احمدی',
    role: 'مدیر پروژه و پشتیبانی',
    bio: 'پل ارتباطی تیم و مشتری. متعهد به پاسخگویی سریع و شفاف و رضایت کامل مشتریان.',
    initial: 'س',
    color: 'brand',
  },
];

export const milestones = [
  { year: '۱۳۹۷', title: 'شروع Coffee Code', desc: 'با یک لپ‌تاپ و یک فنجان قهوه، کار را آغاز کردیم.' },
  { year: '۱۳۹۹', title: 'تیم‌سازی', desc: 'به تیم ۴ نفره‌ای از متخصصان طراحی، کد و سئو تبدیل شدیم.' },
  { year: '۱۴۰۱', title: '۱۰۰ پروژه', desc: 'به مرز ۱۰۰ پروژه موفق و بیش از ۷۰ مشتری راضی رسیدیم.' },
  { year: '۱۴۰۳', title: 'رشد و توسعه', desc: 'با ۱۲۰+ پروژه، همچنان با همان اشتیاق روز اول کار می‌کنیم.' },
];

export const aboutStats = [
  { value: '۱۲۰+', label: 'پروژه موفق', icon: Award },
  { value: '۸۵+', label: 'مشتری راضی', icon: Users },
  { value: '۸+', label: 'سال تجربه', icon: Zap },
  { value: '۹۸٪', label: 'رضایت مشتری', icon: Heart },
];

export const aboutColors = {
  brand: { bg: 'bg-brand-50', text: 'text-brand-600' },
  coffee: { bg: 'bg-coffee-100', text: 'text-coffee-700' },
  accent: { bg: 'bg-accent-50', text: 'text-accent-600' },
};