import { useState, useMemo, useEffect } from "react";
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  BarChart3,
  Target,
  FileText,
  Link as LinkIcon,
  RefreshCw,
} from "lucide-react";
import { analyzeSeo } from "../../utils/seoAnalyzer";

export default function SeoAnalyzer({ title, slug, excerpt, contentHtml, focusKeyword = "", onFocusKeywordChange, featuredImageAlt = "", featuredImage = "" }) {
  const [localKeyword, setLocalKeyword] = useState("");
  const keywordValue = onFocusKeywordChange ? focusKeyword : localKeyword;
  const [debouncedKeyword, setDebouncedKeyword] = useState("");

  // Debounce کلمه کلیدی (با تایمر، بدون setState در effect body)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(keywordValue);
    }, 400);
    return () => clearTimeout(timer);
  }, [keywordValue]);

  // محاسبه تحلیل در زمان رندر (نه در effect)
  const analysis = useMemo(() => {
    if (!debouncedKeyword.trim()) return null;
    return analyzeSeo({
      contentHtml,
      title,
      slug,
      metaDescription: excerpt,
      focusKeyword: debouncedKeyword,
      featuredImageAlt,
      featuredImage,
    });
  }, [debouncedKeyword, contentHtml, title, slug, excerpt, featuredImageAlt, featuredImage]);

  // آیا در حال تایپ هستیم؟ (برای نمایش لودینگ)
  const isAnalyzing =
    keywordValue !== debouncedKeyword && keywordValue.trim() !== "";

  const getScoreColor = (score) => {
    if (score >= 80) return "text-green-600";
    if (score >= 50) return "text-orange-600";
    return "text-red-600";
  };

  const getScoreBg = (score) => {
    if (score >= 80) return "bg-green-50 border-green-200";
    if (score >= 50) return "bg-orange-50 border-orange-200";
    return "bg-red-50 border-red-200";
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return "عالی";
    if (score >= 50) return "نیاز به بهبود";
    return "ضعیف";
  };

  const renderCheck = (check) => (
    <li key={check.id} className="flex items-start gap-2 text-xs">
      {check.passed ? (
        <CheckCircle2 size={14} className="text-green-500 shrink-0 mt-0.5" />
      ) : (
        <XCircle size={14} className="text-red-400 shrink-0 mt-0.5" />
      )}
      <span className={check.passed ? "text-gray-600" : "text-gray-500"}>
        {check.label}
        {check.detail && (
          <span className="text-gray-400 mr-1">({check.detail})</span>
        )}
      </span>
    </li>
  );

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6">
      {/* هدر */}
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          <BarChart3 size={20} className="text-brand-600" />
          تحلیل سئو مقاله
        </h3>
      </div>

      {/* فیلد کلمه کلیدی */}
      <div className="bg-brand-50 rounded-xl p-4 border border-brand-100">
        <label className="block text-sm font-semibold text-brand-800 mb-2 flex items-center gap-2">
          <Target size={16} />
          کلمه کلیدی اصلی (Focus Keyword) *
        </label>
        <input
          type="text"
          value={keywordValue}
          onChange={(e) => (onFocusKeywordChange ? onFocusKeywordChange(e.target.value) : setLocalKeyword(e.target.value))}
          className="w-full px-4 py-3 rounded-lg border border-brand-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
          placeholder="مثلاً: طراحی سایت در اهواز"
        />
        <p className="text-[11px] text-brand-600 mt-2">
          کلمه کلیدی اصلی که می‌خواهید این مقاله برای آن رتبه بگیرد را وارد
          کنید.
        </p>
      </div>

      {/* حالت‌های مختلف */}
      {!keywordValue.trim() && !isAnalyzing && (
        <div className="text-center py-8 text-gray-400">
          <Target size={40} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">
            برای شروع تحلیل، کلمه کلیدی اصلی را وارد کنید.
          </p>
        </div>
      )}

      {isAnalyzing && (
        <div className="text-center py-8">
          <RefreshCw
            size={28}
            className="mx-auto mb-3 text-brand-500 animate-spin"
          />
          <p className="text-sm text-gray-500">در حال تحلیل...</p>
        </div>
      )}

      {analysis && !isAnalyzing && (
        <>
          {/* نمره کل */}
          <div
            className={`rounded-xl p-6 text-center border-2 ${getScoreBg(analysis.score)}`}
          >
            <div
              className={`text-5xl font-black mb-2 ${getScoreColor(analysis.score)}`}
            >
              {analysis.score}
              <span className="text-2xl font-normal text-gray-400">/۱۰۰</span>
            </div>
            <div
              className={`text-lg font-bold ${getScoreColor(analysis.score)}`}
            >
              {getScoreLabel(analysis.score)}
            </div>
            <div className="text-xs text-gray-500 mt-2">
              کلمه کلیدی: «{debouncedKeyword}» | چگالی:{" "}
              {analysis.stats.keywordDensity.toFixed(2)}% | کلمات:{" "}
              {analysis.stats.wordCount}
            </div>
          </div>

          {/* چک‌لیست‌ها */}
          <div className="space-y-4">
            {/* کلمه کلیدی */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 font-bold text-sm text-gray-800">
                  <Target size={16} className="text-brand-600" />
                  کلمه کلیدی
                </div>
                <span
                  className={`text-xs font-bold px-2 py-1 rounded-full ${
                    analysis.keywordScore === analysis.keywordMax
                      ? "bg-green-100 text-green-700"
                      : analysis.keywordScore >= analysis.keywordMax / 2
                        ? "bg-orange-100 text-orange-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {analysis.keywordScore} / {analysis.keywordMax}
                </span>
              </div>
              <ul className="space-y-2">
                {analysis.checks.keyword.map(renderCheck)}
              </ul>
            </div>

            {/* محتوا و ساختار */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 font-bold text-sm text-gray-800">
                  <FileText size={16} className="text-brand-600" />
                  محتوا و ساختار
                </div>
                <span
                  className={`text-xs font-bold px-2 py-1 rounded-full ${
                    analysis.contentScore === analysis.contentMax
                      ? "bg-green-100 text-green-700"
                      : analysis.contentScore >= analysis.contentMax / 2
                        ? "bg-orange-100 text-orange-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {analysis.contentScore} / {analysis.contentMax}
                </span>
              </div>
              <ul className="space-y-2">
                {analysis.checks.content.map(renderCheck)}
              </ul>
              {analysis.stats.longParagraphs?.length > 0 && (
  <div className="mt-4 space-y-3">
    <h4 className="font-bold text-sm text-red-600">
      پاراگراف‌های طولانی شناسایی‌شده
    </h4>

    {analysis.stats.longParagraphs.map((p) => (
      <div
        key={p.number}
        className="rounded-lg border border-red-200 bg-red-50 p-3"
      >
        <div className="flex flex-wrap justify-between gap-2 mb-2">
          <span className="font-semibold text-sm text-red-700">
            پاراگراف {p.number.toLocaleString('fa-IR')}
          </span>

          <span className="text-xs text-red-600">
            {p.wordCount.toLocaleString('fa-IR')} کلمه
          </span>
        </div>

        <p className="text-xs text-gray-700 leading-6">
          {p.text}
        </p>

        <p className="text-xs text-red-600 mt-2">
          پیشنهاد: این پاراگراف را به چند پاراگراف کوتاه‌تر تقسیم کنید.
        </p>
      </div>
    ))}
  </div>
)}
            </div>

            {/* لینک‌ها */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 font-bold text-sm text-gray-800">
                  <LinkIcon size={16} className="text-brand-600" />
                  لینک‌ها
                </div>
                <span
                  className={`text-xs font-bold px-2 py-1 rounded-full ${
                    analysis.linkScore === analysis.linkMax
                      ? "bg-green-100 text-green-700"
                      : analysis.linkScore >= analysis.linkMax / 2
                        ? "bg-orange-100 text-orange-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {analysis.linkScore} / {analysis.linkMax}
                </span>
              </div>
              <ul className="space-y-2">
                {analysis.checks.links.map(renderCheck)}
              </ul>
            </div>
          </div>

          {/* پیشنهادات */}
          {analysis.score < 80 && (
            <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
              <h4 className="font-bold text-orange-800 text-sm mb-2 flex items-center gap-2">
                <AlertCircle size={16} />
                پیشنهادهای بهبود
              </h4>
              <ul className="space-y-1 text-xs text-orange-700 list-disc pr-4">
                {[
                  ...analysis.checks.keyword,
                  ...analysis.checks.content,
                  ...analysis.checks.links,
                ]
                  .filter((c) => !c.passed)
                  .slice(0, 6)
                  .map((tip, i) => (
                    <li key={i}>{tip.label}</li>
                  ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}
