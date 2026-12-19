import { Home, Briefcase, Users, BookOpen, Phone, HelpCircle, Tag, Wrench } from 'lucide-react';

export const navLinks = [
  { label: 'خانه', path: '/', icon: Home },
  { label: 'خدمات', path: '/services', icon: Briefcase },
  { label: 'ابزارها', path: '/tools', icon: Wrench },
    { label: 'وبلاگ', path: '/blog', icon: BookOpen },
  { label: 'نمونه‌کارها', path: '/portfolio', icon: Tag },
  { label: 'درباره ما', path: '/about', icon: Users },
  { label: 'سوالات متداول', path: '/faq', icon: HelpCircle },
  { label: 'تماس', path: '/contact', icon: Phone },
];

export const footerLinks = {
  services: [
    { label: 'طراحی سایت', path: '/services' },
    { label: 'طراحی با وردپرس', path: '/services' },
    { label: 'برنامه‌نویسی', path: '/services' },
    { label: 'سئو سایت', path: '/services' },
  ],
  company: [
    { label: 'درباره ما', path: '/about' },
    { label: 'نمونه‌کارها', path: '/portfolio' },
    { label: 'وبلاگ', path: '/blog' },
    { label: 'تماس با ما', path: '/contact' },
  ],
  support: [
    { label: 'سوالات متداول', path: '/faq' },
    { label: 'قیمت‌ها', path: '/pricing' },
  ],
};