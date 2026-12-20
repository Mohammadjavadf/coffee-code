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
import {
  getStats,
  getPageVisits,
} from "../../data/adminStatsStore";

const formatNumber = (value) =>
  Number(value || 0).toLocaleString("fa-IR");

const dateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}/${month}/${day}`;
};

const getLast7Days = () => {
  const days = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() - i);

    days.push({
      key: dateKey(date),
      label: date.toLocaleDateString("fa-IR", {
        weekday: "short",
      }),
    });
  }

  return days;
};

export default function AdminOverview() {
  const [posts, setPosts] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [messages, setMessages] = useState([]);
  const [pageVisits, setPageVisits] = useState([]);

  const [stats, setStats] = useState({
    totalVisits: 0,
    visitsToday: 0,
    dailyVisits: {},
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedDate, setSelectedDate] = useState(
    dateKey(new Date())
  );

  useEffect(() => {
    let mounted = true;

    const loadDashboard = async () => {
      const results = await Promise.allSettled([
        getBlogPosts(),
        getPortfolioItems(),
        getMessages(),
        getStats(),
        getPageVisits(),
      ]);

      if (!mounted) return;

      const getValue = (index, fallback) => {
        const result = results[index];

        if (result.status === "fulfilled") {
          return result.value ?? fallback;
        }

        console.error(
          "Dashboard request failed:",
          index,
          result.reason
        );

        return fallback;
      };

      const postsData = getValue(0, []);
      const portfolioData = getValue(1, []);
      const messagesData = getValue(2, []);

      const statsData = getValue(3, {
        totalVisits: 0,
        visitsToday: 0,
        dailyVisits: {},
      });

      const pagesData = getValue(4, []);

      setPosts(Array.isArray(postsData) ? postsData : []);

      setPortfolio(
        Array.isArray(portfolioData) ? portfolioData : []
      );

      setMessages(
        Array.isArray(messagesData) ? messagesData : []
      );

      setStats(statsData);

      setPageVisits(
        Array.isArray(pagesData) ? pagesData : []
      );

      if (results[3].status === "rejected") {
        setError("دریافت آمار بازدید با خطا مواجه شد.");
      }

      setLoading(false);
    };

    loadDashboard();

    return () => {
      mounted = false;
    };
  }, []);

  const publishedPosts = posts.filter(
    (post) => post.isPublished !== false
  ).length;

  const draftPosts = posts.filter(
    (post) => post.isPublished === false
  ).length;

  const unreadMessages = messages.filter(
    (message) => !message.isRead
  ).length;

  const publishedPercent = posts.length
    ? Math.round((publishedPosts / posts.length) * 100)
    : 0;

  const draftPercent = posts.length
    ? Math.round((draftPosts / posts.length) * 100)
    : 0;

  const dailyVisits =
    stats.dailyVisits &&
    typeof stats.dailyVisits === "object"
      ? stats.dailyVisits
      : {};

  const last7Days = getLast7Days();

  const visitCounts = last7Days.map(
    (day) => Number(dailyVisits[day.key]) || 0
  );

  const maxVisits = Math.max(...visitCounts, 1);

  const allDates = [
    ...new Set([
      dateKey(new Date()),
      ...Object.keys(dailyVisits),
    ]),
  ].sort().reverse();

  const selectedDateVisits =
    Number(dailyVisits[selectedDate]) || 0;

  const portfolioCategories = portfolio.reduce(
    (acc, item) => {
      const category = item.categoryLabel || "سایر";

      acc[category] = (acc[category] || 0) + 1;

      return acc;
    },
    {}
  );

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">
        در حال بارگذاری آمار داشبورد...
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 min-w-0">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            نمای کلی
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            خلاصه‌ای از وضعیت سایت Coffee Code
          </p>
        </div>

        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="self-start flex items-center gap-2 text-sm text-brand-600 bg-brand-50 px-3 py-2 rounded-lg"
        >
          مشاهده سایت
          <ArrowLeft size={15} />
        </Link>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 text-red-700 p-3 text-sm">
          {error}
        </div>
      )}

      {/* Statistics cards */}
      <div className="grid grid-cols-1 min-[480px]:grid-cols-2 2xl:grid-cols-4 gap-3 sm:gap-4">

        <Link
          to="/admin/blog"
          className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm hover:shadow-md transition"
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <FileText size={23} />
            </div>

            <span className="text-xs text-green-700 bg-green-50 px-2 py-1 rounded-full">
              {formatNumber(publishedPosts)} منتشر شده
            </span>
          </div>

          <div className="text-3xl font-bold text-gray-900">
            {formatNumber(posts.length)}
          </div>

          <div className="text-sm text-gray-500 mt-1">
            کل مقالات
          </div>
        </Link>

        <Link
          to="/admin/portfolio"
          className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm hover:shadow-md transition"
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <Briefcase size={23} />
            </div>

            <span className="text-xs text-green-700 bg-green-50 px-2 py-1 rounded-full">
              {formatNumber(portfolio.length)} پروژه
            </span>
          </div>

          <div className="text-3xl font-bold text-gray-900">
            {formatNumber(portfolio.length)}
          </div>

          <div className="text-sm text-gray-500 mt-1">
            کل نمونه‌کارها
          </div>
        </Link>

        <Link
          to="/admin/messages"
          className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm hover:shadow-md transition"
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <MessageSquare size={23} />
            </div>

            {unreadMessages > 0 && (
              <span className="text-xs text-red-700 bg-red-50 px-2 py-1 rounded-full">
                {formatNumber(unreadMessages)} خوانده‌نشده
              </span>
            )}
          </div>

          <div className="text-3xl font-bold text-gray-900">
            {formatNumber(messages.length)}
          </div>

          <div className="text-sm text-gray-500 mt-1">
            کل پیام‌ها
          </div>
        </Link>

        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="w-11 h-11 rounded-xl bg-coffee-100 text-coffee-600 flex items-center justify-center">
              <Eye size={23} />
            </div>

            <span className="text-xs text-green-700 bg-green-50 px-2 py-1 rounded-full flex items-center gap-1">
              <TrendingUp size={13} />
              امروز: {formatNumber(stats.visitsToday)}
            </span>
          </div>

          <div className="text-3xl font-bold text-gray-900">
            {formatNumber(stats.totalVisits)}
          </div>

          <div className="text-sm text-gray-500 mt-1">
            بازدید کل
          </div>
        </div>

      </div>

      {/* Weekly visits chart */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-6 min-w-0">

          <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
            <BarChart3 size={20} className="text-coffee-600" />
            بازدیدهای هفته اخیر
          </h2>

          <div
            className="flex items-end justify-between gap-1 sm:gap-3"
            style={{ height: 220 }}
            dir="ltr"
          >
            {last7Days.map((day, index) => {
              const count = visitCounts[index];

              const height = count
                ? Math.max((count / maxVisits) * 100, 4)
                : 2;

              return (
                <div
                  key={day.key}
                  className="flex flex-col items-center flex-1 min-w-0 h-full gap-2"
                >
                  <div className="relative flex-1 w-full flex items-end justify-center">
                    <div
                      className={`
                        w-full max-w-[38px] rounded-t-lg
                        transition-all duration-300
                        ${
                          count > 0
                            ? "bg-coffee-500"
                            : "bg-gray-200"
                        }
                      `}
                      style={{ height: `${height}%` }}
                      title={`${day.key}: ${count}`}
                    />
                  </div>

                  <span className="text-xs font-semibold text-gray-700">
                    {formatNumber(count)}
                  </span>

                  <span className="text-[10px] sm:text-xs text-gray-500 whitespace-nowrap">
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 text-xs text-gray-500 text-center">
            تعداد بازدید در ۷ روز اخیر
          </div>
        </div>

        {/* Daily visits */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-6 min-w-0">

          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Eye size={20} className="text-coffee-600" />
            بازدید بر اساس تاریخ
          </h2>

          <select
            value={selectedDate}
            onChange={(event) =>
              setSelectedDate(event.target.value)
            }
            className="w-full border border-gray-200 rounded-xl p-3 bg-white text-sm"
          >
            {allDates.map((date) => (
              <option key={date} value={date}>
                {date}
              </option>
            ))}
          </select>

          <div className="text-center py-8 mt-4 bg-coffee-50 rounded-xl">
            <div className="text-4xl font-bold text-coffee-700">
              {formatNumber(selectedDateVisits)}
            </div>

            <div className="text-sm text-coffee-600 mt-2">
              بازدید در {selectedDate}
            </div>
          </div>
        </div>

        {/* Article status */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-6 min-w-0">

          <h2 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
            <BarChart3 size={20} className="text-brand-600" />
            وضعیت مقالات
          </h2>

          <div className="space-y-6">

            <div>
              <div className="flex justify-between gap-2 mb-2 text-sm">
                <span className="flex items-center gap-1 text-gray-600">
                  <CheckCircle2 size={15} className="text-green-500" />
                  منتشر شده
                </span>

                <span className="font-bold">
                  {formatNumber(publishedPosts)}
                  {" "}
                  ({formatNumber(publishedPercent)}٪)
                </span>
              </div>

              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full"
                  style={{ width: `${publishedPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between gap-2 mb-2 text-sm">
                <span className="flex items-center gap-1 text-gray-600">
                  <Clock size={15} className="text-orange-500" />
                  پیش‌نویس
                </span>

                <span className="font-bold">
                  {formatNumber(draftPosts)}
                  {" "}
                  ({formatNumber(draftPercent)}٪)
                </span>
              </div>

              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-orange-400 rounded-full"
                  style={{ width: `${draftPercent}%` }}
                />
              </div>
            </div>

          </div>
        </div>

        {/* Portfolio categories */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-6 min-w-0">

          <h2 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
            <PieChart size={20} className="text-brand-600" />
            دسته‌بندی نمونه‌کارها
          </h2>

          {Object.keys(portfolioCategories).length === 0 ? (
            <p className="text-sm text-gray-500">
              نمونه‌کاری ثبت نشده است.
            </p>
          ) : (
            <div className="space-y-4">
              {Object.entries(portfolioCategories).map(
                ([category, count]) => (
                  <div key={category}>
                    <div className="flex justify-between gap-2 text-sm mb-2">
                      <span className="text-gray-600">
                        {category}
                      </span>

                      <span className="font-bold">
                        {formatNumber(count)}
                      </span>
                    </div>

                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-500 rounded-full"
                        style={{
                          width: `${
                            (count / Math.max(portfolio.length, 1)) * 100
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          )}

        </div>

      </div>

      {/* Page visits */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-6 min-w-0">

        <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
          <Globe size={20} className="text-coffee-600" />
          بازدید صفحات
        </h2>

        {pageVisits.length === 0 ? (
          <p className="text-center text-sm text-gray-500 py-5">
            هنوز بازدیدی ثبت نشده است.
          </p>
        ) : (
          <div className="space-y-4">
            {pageVisits.slice(0, 10).map((page, index) => {
              const maxPageVisits = Math.max(
                ...pageVisits.map(
                  (item) => Number(item.visits) || 0
                ),
                1
              );

              const width =
                ((Number(page.visits) || 0) / maxPageVisits) * 100;

              return (
                <div key={index}>
                  <div className="flex justify-between gap-3 text-sm mb-2">
                    <span
                      className="min-w-0 break-all text-gray-600"
                      dir="ltr"
                    >
                      {page.page}
                    </span>

                    <span className="font-bold shrink-0">
                      {formatNumber(page.visits)}
                    </span>
                  </div>

                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-500 rounded-full"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Recent activity */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

          <div className="px-4 sm:px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
            <h2 className="font-bold text-gray-900">
              آخرین پیام‌ها
            </h2>

            <Link
              to="/admin/messages"
              className="text-xs font-semibold text-brand-600"
            >
              مشاهده همه
            </Link>
          </div>

          {messages.length === 0 ? (
            <div className="p-6 text-center text-sm text-gray-500">
              هنوز پیامی نیست.
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {messages.slice(0, 3).map((message, index) => (
                <Link
                  key={message.id || index}
                  to="/admin/messages"
                  className="block p-4 hover:bg-gray-50"
                >
                  <div className="flex justify-between gap-2">
                    <span className="text-sm font-semibold">
                      {message.name}
                    </span>

                    <span className="text-xs text-gray-400">
                      {message.date}
                    </span>
                  </div>

                  <p className="text-xs text-gray-500 mt-1 truncate">
                    {message.subject}
                  </p>
                </Link>
              ))}
            </div>
          )}

        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

          <div className="px-4 sm:px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
            <h2 className="font-bold text-gray-900">
              آخرین مقالات
            </h2>

            <Link
              to="/admin/blog"
              className="text-xs font-semibold text-brand-600"
            >
              مشاهده همه
            </Link>
          </div>

          {posts.length === 0 ? (
            <div className="p-6 text-center text-sm text-gray-500">
              هنوز مقاله‌ای نیست.
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {posts.slice(0, 3).map((post, index) => (
                <Link
                  key={post.slug || index}
                  to={`/admin/blog/edit/${post.slug}`}
                  className="block p-4 hover:bg-gray-50"
                >
                  <div className="flex justify-between gap-2">
                    <span className="text-sm font-semibold min-w-0 truncate">
                      {post.title}
                    </span>

                    <span className="text-xs text-gray-400 shrink-0">
                      {post.date}
                    </span>
                  </div>

                  <span className="inline-block text-xs bg-brand-50 text-brand-600 px-2 py-1 rounded mt-2">
                    {post.categoryLabel}
                  </span>
                </Link>
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}