import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Briefcase,
  MessageSquare,
  Eye,
  TrendingUp,
  ArrowLeft,
  CheckCircle2,
  Clock,
  BarChart3,
  PieChart,
  Globe,
} from "lucide-react";
import { getBlogPosts } from "../../data/adminBlogStore";
import { getPortfolioItems } from "../../data/adminPortfolioStore";
import { getMessages } from "../../data/adminMessageStore";
import { getStats, getPageVisits } from "../../data/adminStatsStore";

export default function AdminOverview() {
  const [posts, setPosts] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [messages, setMessages] = useState([]);
  const [stats, setStats] = useState({
    totalVisits: 0,
    visitsToday: 0,
    dailyVisits: {},
  });
  const [pageVisits, setPageVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}/${String(today.getMonth() + 1).padStart(2, "0")}/${String(today.getDate()).padStart(2, "0")}`;
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          postsData,
          portfolioData,
          messagesData,
          statsData,
          pageVisitsData,
        ] = await Promise.all([
          getBlogPosts(),
          getPortfolioItems(),
          getMessages(),
          getStats(),
          getPageVisits(),
        ]);

        setPosts(Array.isArray(postsData) ? postsData : []);
        setPortfolio(Array.isArray(portfolioData) ? portfolioData : []);
        setMessages(Array.isArray(messagesData) ? messagesData : []);
        setStats(
          statsData || { totalVisits: 0, visitsToday: 0, dailyVisits: {} },
        );
        setPageVisits(Array.isArray(pageVisitsData) ? pageVisitsData : []);
      } catch (error) {
        console.error("Error loading dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const publishedPosts = posts.filter((p) => p.isPublished !== false).length;
  const draftPosts = posts.filter((p) => p.isPublished === false).length;
  const unreadMessages = messages.filter((m) => !m.isRead).length;

  const portfolioCategories = portfolio.reduce((acc, item) => {
    const cat = item.categoryLabel || "سایر";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});
  const totalPortfolio = portfolio.length;

  const recentMessages = messages.slice(0, 3);
  const recentPosts = posts.slice(0, 3);

  const publishedPercent =
    posts.length > 0 ? Math.round((publishedPosts / posts.length) * 100) : 0;
  const draftPercent =
    posts.length > 0 ? Math.round((draftPosts / posts.length) * 100) : 0;

  // محاسبه نمودار بازدید برای تاریخ انتخاب‌شده
  const dailyVisits =
    stats.dailyVisits && typeof stats.dailyVisits === "object"
      ? stats.dailyVisits
      : {};

  // ساخت آرایه ۷ روز اخیر (برای نمودار هفتگی)
  const last7Days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    last7Days.push(d.toLocaleDateString("fa-IR"));
  }
  const visitCounts = last7Days.map((date) => dailyVisits[date] || 0);
  const maxVisits = Math.max(...visitCounts, 1);

  // داده‌های نمودار بازدید تاریخ انتخاب‌شده
  const selectedDateVisits = dailyVisits[selectedDate] || 0;

  // تمام تاریخ‌های موجود (برای انتخاب)
  const allDates = Object.keys(dailyVisits).sort();

  if (loading) {
    return (
      <div className="p-10 text-center text-gray-500">
        در حال بارگذاری آمار...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* هدر */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">نمای کلی</h1>
          <p className="text-sm text-gray-500">
            خلاصه‌ای از وضعیت سایت Coffee Code
          </p>
        </div>
        <Link
          to="/"
          target="_blank"
          className="text-sm font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1 bg-brand-50 px-3 py-1.5 rounded-lg transition-colors"
        >
          مشاهده سایت <ArrowLeft size={14} />
        </Link>
      </div>

      {/* کارت‌های آمار */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to="/admin/blog"
          className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-card hover:-translate-y-1 transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-50 text-blue-600 group-hover:scale-110 transition-transform">
              <FileText size={24} />
            </div>
            <span className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
              <TrendingUp size={12} /> {publishedPosts} منتشر شده
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">
            {posts.length}
          </div>
          <div className="text-sm text-gray-500">کل مقالات</div>
        </Link>

        <Link
          to="/admin/portfolio"
          className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-card hover:-translate-y-1 transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-accent-50 text-accent-600 group-hover:scale-110 transition-transform">
              <Briefcase size={24} />
            </div>
            <span className="flex items-center gap-1 text-xs font-semibold text-accent-600 bg-accent-50 px-2 py-1 rounded-full">
              {totalPortfolio} پروژه
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">
            {portfolio.length}
          </div>
          <div className="text-sm text-gray-500">کل نمونه‌کارها</div>
        </Link>

        <Link
          to="/admin/messages"
          className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-card hover:-translate-y-1 transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-red-50 text-red-600 group-hover:scale-110 transition-transform">
              <MessageSquare size={24} />
            </div>
            {unreadMessages > 0 && (
              <span className="flex items-center gap-1 text-xs font-semibold text-red-600 bg-red-50 px-2 py-1 rounded-full animate-pulse">
                {unreadMessages} خوانده‌نشده
              </span>
            )}
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">
            {messages.length}
          </div>
          <div className="text-sm text-gray-500">کل پیام‌ها</div>
        </Link>

        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-coffee-100 text-coffee-600">
              <Eye size={24} />
            </div>
            <span className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
              <TrendingUp size={12} /> امروز: {stats.visitsToday || 0}
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">
            {(stats.totalVisits || 0).toLocaleString("fa-IR")}
          </div>
          <div className="text-sm text-gray-500">بازدید کل</div>
        </div>
      </div>

      {/* نمودارها */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* نمودار بازدید هفتگی */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 size={18} className="text-coffee-600" />
            بازدیدهای هفته اخیر
          </h3>
          <div className="flex items-end justify-between gap-2 h-48">
            {last7Days.map((date, i) => {
              const count = visitCounts[i];
              const heightPercent =
                maxVisits > 0 ? (count / maxVisits) * 100 : 0;
              const dayName = new Date(
                new Date().setDate(new Date().getDate() - (6 - i)),
              ).toLocaleDateString("fa-IR", { weekday: "short" });
              return (
                <div
                  key={i}
                  className="flex flex-col items-center gap-2 flex-1 group"
                >
                  <div className="relative w-full h-full flex items-end justify-center">
                    <div
                      className={`w-full max-w-[30px] rounded-t-md transition-all duration-500 ${count > 0 ? "bg-coffee-400 group-hover:bg-coffee-600" : "bg-gray-200"}`}
                      style={{ height: `${Math.max(heightPercent, 5)}%` }}
                    >
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                        {count} بازدید
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-500 font-medium">
                    {dayName}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
            <span>
              مجموع ۷ روز:{" "}
              <strong className="text-gray-800">
                {visitCounts.reduce((a, b) => a + b, 0)}
              </strong>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-coffee-400"></span>{" "}
              بازدید
            </span>
          </div>
        </div>

        {/* نمودار بازدید بر اساس تاریخ (قابل انتخاب) */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 size={18} className="text-brand-600" />
            بازدید در تاریخ خاص
          </h3>
          <div className="mb-4">
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              تاریخ را انتخاب کنید
            </label>
            <select
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200"
            >
              {allDates.length === 0 && (
                <option value="">هیچ داده‌ای موجود نیست</option>
              )}
              {allDates.map((date) => (
                <option key={date} value={date}>
                  {date}
                </option>
              ))}
            </select>
          </div>
          <div className="text-center py-6 bg-coffee-50 rounded-xl">
            <div className="text-4xl font-bold text-coffee-700">
              {selectedDateVisits}
            </div>
            <div className="text-sm text-coffee-500 mt-1">
              بازدید در {selectedDate}
            </div>
          </div>
        </div>

        {/* نمودار وضعیت مقالات */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
            <BarChart3 size={18} className="text-brand-600" /> وضعیت مقالات
          </h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2 text-sm">
                <span className="text-gray-600 flex items-center gap-1">
                  <CheckCircle2 size={14} className="text-green-500" /> منتشر
                  شده
                </span>
                <span className="font-bold">
                  {publishedPosts} ({publishedPercent}%)
                </span>
              </div>
              <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full"
                  style={{ width: `${publishedPercent}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2 text-sm">
                <span className="text-gray-600 flex items-center gap-1">
                  <Clock size={14} className="text-orange-500" /> پیش‌نویس
                </span>
                <span className="font-bold">
                  {draftPosts} ({draftPercent}%)
                </span>
              </div>
              <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-orange-400 rounded-full"
                  style={{ width: `${draftPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* نمودار دسته‌بندی نمونه‌کارها */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
            <PieChart size={18} className="text-accent-600" /> دسته‌بندی
            نمونه‌کارها
          </h3>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div
              className="relative w-28 h-28 shrink-0 rounded-full"
              style={{
                background: `conic-gradient(
                  #2563EB 0% ${((portfolioCategories["طراحی سایت"] || 0) / (totalPortfolio || 1)) * 100}%, 
                  #10B981 ${((portfolioCategories["طراحی سایت"] || 0) / (totalPortfolio || 1)) * 100}% ${(((portfolioCategories["طراحی سایت"] || 0) + (portfolioCategories["برنامه‌نویسی"] || 0)) / (totalPortfolio || 1)) * 100}%,
                  #7D5E35 ${(((portfolioCategories["طراحی سایت"] || 0) + (portfolioCategories["برنامه‌نویسی"] || 0)) / (totalPortfolio || 1)) * 100}% ${(((portfolioCategories["طراحی سایت"] || 0) + (portfolioCategories["برنامه‌نویسی"] || 0) + (portfolioCategories["وردپرس"] || 0)) / (totalPortfolio || 1)) * 100}%,
                  #F59E0B ${(((portfolioCategories["طراحی سایت"] || 0) + (portfolioCategories["برنامه‌نویسی"] || 0) + (portfolioCategories["وردپرس"] || 0)) / (totalPortfolio || 1)) * 100}% 100%
                )`,
              }}
            >
              <div className="absolute inset-3 bg-white rounded-full flex items-center justify-center flex-col">
                <span className="text-xl font-bold text-gray-900">
                  {totalPortfolio}
                </span>
                <span className="text-[9px] text-gray-400">کل</span>
              </div>
            </div>
            <div className="flex-1 space-y-2 w-full">
              {[
                { label: "طراحی سایت", color: "bg-blue-600" },
                { label: "برنامه‌نویسی", color: "bg-accent-500" },
                { label: "وردپرس", color: "bg-coffee-600" },
                { label: "سئو", color: "bg-yellow-500" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="flex items-center gap-1.5 text-gray-600">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${item.color}`}
                    />{" "}
                    {item.label}
                  </span>
                  <span className="font-semibold text-gray-900">
                    {portfolioCategories[item.label] || 0}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* بازدید صفحات */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Globe size={18} className="text-coffee-600" />
          بازدید صفحات
        </h3>
        {pageVisits.length === 0 ? (
          <div className="text-center py-6 text-gray-500 text-sm">
            هنوز بازدیدی ثبت نشده است.
          </div>
        ) : (
          <div className="space-y-3">
            {pageVisits.slice(0, 10).map((page, i) => {
              const maxPageVisits = Math.max(
                ...pageVisits.map((p) => p.visits),
                1,
              );
              const widthPercent = (page.visits / maxPageVisits) * 100;
              return (
                <div key={i}>
                  <div className="flex justify-between mb-1 text-sm">
                    <span className="text-gray-700 font-medium" dir="ltr">
                      {page.page}
                    </span>
                    <span className="font-bold text-gray-900">
                      {page.visits}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-500 rounded-full"
                      style={{ width: `${widthPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* آخرین فعالیت‌ها */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
            <h3 className="font-bold text-gray-900">آخرین پیام‌ها</h3>
            <Link
              to="/admin/messages"
              className="text-xs font-semibold text-brand-600"
            >
              مشاهده همه
            </Link>
          </div>
          <div className="divide-y divide-gray-100 flex-1">
            {recentMessages.length === 0 ? (
              <div className="p-6 text-center text-gray-500 text-sm">
                هنوز پیامی نیست.
              </div>
            ) : (
              recentMessages.map((msg) => (
                <Link
                  key={msg.id}
                  to="/admin/messages"
                  className="block p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex justify-between mb-1">
                    <span
                      className={`text-sm ${!msg.isRead ? "font-bold" : "text-gray-700"}`}
                    >
                      {msg.name}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      {msg.date}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 truncate">
                    {msg.subject}
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
            <h3 className="font-bold text-gray-900">آخرین مقالات</h3>
            <Link
              to="/admin/blog"
              className="text-xs font-semibold text-brand-600"
            >
              مشاهده همه
            </Link>
          </div>
          <div className="divide-y divide-gray-100 flex-1">
            {recentPosts.length === 0 ? (
              <div className="p-6 text-center text-gray-500 text-sm">
                هنوز مقاله‌ای نیست.
              </div>
            ) : (
              recentPosts.map((post) => (
                <Link
                  key={post.slug}
                  to={`/admin/blog/edit/${post.slug}`}
                  className="block p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-semibold text-gray-800 line-clamp-1">
                      {post.title}
                    </span>
                    <span className="text-[10px] text-gray-400 shrink-0">
                      {post.date}
                    </span>
                  </div>
                  <div className="flex gap-2 mt-1.5">
                    <span className="text-[10px] bg-brand-50 text-brand-600 px-2 py-0.5 rounded">
                      {post.categoryLabel}
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
