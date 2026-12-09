import { FileText, Briefcase, MessageSquare, Eye, TrendingUp } from 'lucide-react';

const stats = [
  { title: 'بازدید کل', value: '۱۲,۴۵۰', icon: Eye, color: 'text-blue-600', bg: 'bg-blue-50' },
  { title: 'مقالات', value: '۶', icon: FileText, color: 'text-accent-600', bg: 'bg-accent-50' },
  { title: 'نمونه‌کارها', value: '۹', icon: Briefcase, color: 'text-coffee-600', bg: 'bg-coffee-100' },
  { title: 'پیام‌های جدید', value: '۳', icon: MessageSquare, color: 'text-red-600', bg: 'bg-red-50' },
];

export default function AdminOverview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">نمای کلی</h1>
        <p className="text-sm text-gray-500">خلاصه‌ای از وضعیت سایت Coffee Code</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                <TrendingUp size={12} /> +۱۲٪
              </span>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-500">{stat.title}</div>
          </div>
        ))}
      </div>

      {/* Placeholder for Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm min-h-[300px] flex items-center justify-center text-gray-400">
          نمودار بازدید (در فازهای بعدی)
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm min-h-[300px] flex items-center justify-center text-gray-400">
          نمودار فروش (در فازهای بعدی)
        </div>
      </div>
    </div>
  );
}