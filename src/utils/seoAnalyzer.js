
// موتور تحلیل سئوی داخلی مقاله
// این ابزار معیارهای قابل بررسی در محتوای صفحه را می‌سنجد؛ رتبه گوگل را پیش‌بینی نمی‌کند.

const normalizePersian = (value = "") =>
  String(value)
    .normalize("NFKC")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ۀ/g, "ه")
    .replace(/ة/g, "ه")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/\u0640/g, "")
    .replace(/[\u200c\u200f\u202a-\u202e]/g, " ")
    .replace(/[ـ]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

const countWords = (value = "") =>
  (normalizePersian(value).match(/[\p{L}\p{N}]+/gu) || []).length;

const containsPhrase = (haystack, needle) => {
  const h = normalizePersian(haystack);
  const n = normalizePersian(needle);

  if (!h || !n) return false;

  return (` ${h} `).includes(` ${n} `) || h.includes(n);
};

const countPhraseOccurrences = (haystack, needle) => {
  const h = normalizePersian(haystack);
  const n = normalizePersian(needle);

  if (!h || !n) return 0;

  let count = 0;
  let index = 0;

  while ((index = h.indexOf(n, index)) !== -1) {
    count += 1;
    index += Math.max(1, n.length);
  }

  return count;
};

const slugText = (value = "") =>
  normalizePersian(value)
    .replace(/https?:\/\/[^/]+/g, "")
    .replace(/[\/_-]+/g, " ")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const makeCheck = (id, label, passed, weight, detail = "") => ({
  id,
  label,
  passed: Boolean(passed),
  weight,
  detail
});

export function analyzeSeo({
  contentHtml = "",
  title = "",
  slug = "",
  metaDescription = "",
  focusKeyword = "",
  featuredImageAlt = "",
  featuredImage = "",
  siteUrl = "https://coffee-code.ir"
}) {
  const keyword = String(focusKeyword || "").trim();

  if (!keyword) return null;

  const doc = new DOMParser().parseFromString(
    String(contentHtml || ""),
    "text/html"
  );

  doc.querySelectorAll("script,style,noscript,iframe").forEach((node) => {
    node.remove();
  });

  const plainText = (doc.body.textContent || "")
    .replace(/\s+/g, " ")
    .trim();

  const wordCount = countWords(plainText);

  const occurrences = countPhraseOccurrences(
    plainText,
    keyword
  );

  const density = wordCount
    ? (occurrences * countWords(keyword) / wordCount) * 100
    : 0;

  const headings = [...doc.querySelectorAll("h1,h2,h3,h4,h5,h6")];

  const h1s = [...doc.querySelectorAll("h1")];
  const h2s = [...doc.querySelectorAll("h2")];
  const h3s = [...doc.querySelectorAll("h3")];

  const paragraphs = [...doc.querySelectorAll("p")].filter(
    p => p.textContent.trim()
  );

  const images = [...doc.querySelectorAll("img")];

  const missingAltImages = images.filter(
    img => !String(img.getAttribute("alt") || "").trim()
  );

  const imageAlts = images
    .map(img => String(img.getAttribute("alt") || "").trim())
    .filter(Boolean);

  const allImageAltText = [
    featuredImageAlt,
    ...imageAlts
  ].filter(Boolean).join(" ");

  const imageCount = images.length + (featuredImage ? 1 : 0);

  const links = [...doc.querySelectorAll("a[href]")];

  let host = "coffee-code.ir";

  try {
    host = new URL(siteUrl).hostname.replace(/^www\./, "");
  } catch {}

  const internalLinks = links.filter(a => {
    const href = a.getAttribute("href") || "";

    if (href.startsWith("/") || href.startsWith("#")) {
      return true;
    }

    try {
      return (
        new URL(href, siteUrl).hostname.replace(/^www\./, "") === host
      );
    } catch {
      return false;
    }
  });

  const externalLinks = links.filter(a => {
    const href = a.getAttribute("href") || "";

    try {
      const url = new URL(href, siteUrl);

      return (
        /^https?:$/.test(url.protocol) &&
        url.hostname.replace(/^www\./, "") !== host
      );
    } catch {
      return false;
    }
  });

  const emptyAnchorLinks = links.filter(
    a => !a.textContent.trim() && !a.querySelector("img[alt]")
  );

  // بررسی کلمه کلیدی

  const keywordChecks = [];

  const titleHasKeyword = containsPhrase(title, keyword);

  keywordChecks.push(
    makeCheck(
      "kw-title",
      "وجود کلمه کلیدی در عنوان مقاله",
      titleHasKeyword,
      10,
      titleHasKeyword
        ? "در عنوان پیدا شد"
        : "در عنوان پیدا نشد"
    )
  );

  const slugHasKeyword = containsPhrase(
    slugText(slug),
    keyword
  );

  keywordChecks.push(
    makeCheck(
      "kw-slug",
      "وجود عبارت کلیدی در نشانی مقاله",
      slugHasKeyword,
      8,
      slugHasKeyword
        ? "در اسلاگ پیدا شد"
        : "اسلاگ را با عبارت کلیدی یا معادل آن هماهنگ کنید"
    )
  );

  const introText = [...doc.body.children]
    .slice(0, 4)
    .map(el => el.textContent || "")
    .join(" ");

  const introHasKeyword = containsPhrase(
    introText.slice(0, 600),
    keyword
  );

  keywordChecks.push(
    makeCheck(
      "kw-intro",
      "وجود کلمه کلیدی در ابتدای محتوا",
      introHasKeyword,
      8,
      introHasKeyword
        ? "در بخش آغازین پیدا شد"
        : "عبارت را طبیعی در مقدمه بیاورید"
    )
  );

  const headingHasKeyword = headings.some(
    h => containsPhrase(h.textContent, keyword)
  );

  keywordChecks.push(
    makeCheck(
      "kw-heading",
      "وجود کلمه کلیدی در یکی از تیترها",
      headingHasKeyword,
      8,
      headingHasKeyword
        ? "در تیتر پیدا شد"
        : "در یکی از H2 یا H3های مرتبط استفاده کنید"
    )
  );

  const densityOk =
    occurrences > 0 &&
    density >= 0.3 &&
    density <= 2.5;

  keywordChecks.push(
    makeCheck(
      "kw-density",
      "تکرار طبیعی عبارت کلیدی",
      densityOk,
      8,
      `${occurrences} بار؛ چگالی تقریبی ${density.toFixed(2)}٪`
    )
  );

  const metaHasKeyword = containsPhrase(
    metaDescription,
    keyword
  );

  keywordChecks.push(
    makeCheck(
      "kw-meta",
      "وجود کلمه کلیدی در توضیحات متا",
      metaHasKeyword,
      8,
      metaHasKeyword
        ? "در توضیحات متا پیدا شد"
        : "در توضیحات متا پیدا نشد"
    )
  );

  const altHasKeyword = containsPhrase(
    allImageAltText,
    keyword
  );

  keywordChecks.push(
    makeCheck(
      "kw-alt",
      "وجود کلمه کلیدی در ALT یکی از تصاویر",
      altHasKeyword,
      5,
      imageCount === 0
        ? "هنوز تصویری ثبت نشده"
        : altHasKeyword
          ? "در ALT تصویر پیدا شد"
          : "در ALT تصاویر پیدا نشد"
    )
  );

  // بررسی کیفیت محتوا

  const contentChecks = [];

  const lengthScore =
    wordCount >= 1500 ? 15 :
    wordCount >= 1000 ? 12 :
    wordCount >= 600 ? 9 :
    wordCount >= 300 ? 5 : 0;

  contentChecks.push(
    makeCheck(
      "content-length",
      "کفایت حجم محتوای مقاله",
      wordCount >= 600,
      0,
      `${wordCount} کلمه؛ برای مقاله جامع معمولاً ۶۰۰ کلمه یا بیشتر نقطه شروع مناسبی است`
    )
  );

  // عنوان فرم به‌عنوان عنوان اصلی صفحه در نظر گرفته می‌شود.

  contentChecks.push(
    makeCheck(
      "content-h1",
      "عنوان اصلی مقاله مشخص است",
      Boolean(String(title).trim()),
      5,
      title
        ? "عنوان مقاله در فرم ثبت شده است"
        : "عنوان مقاله خالی است"
    )
  );

  contentChecks.push(
    makeCheck(
      "content-h2",
      "استفاده از تیترهای H2",
      h2s.length >= 1,
      7,
      `${h2s.length} تیتر H2`
    )
  );

  contentChecks.push(
    makeCheck(
      "content-h3",
      "ساختاردهی جزئی با H3 (در صورت نیاز)",
      h3s.length >= 1,
      3,
      `${h3s.length} تیتر H3`
    )
  );


const longParagraphs = paragraphs
  .map((p, index) => ({
    number: index + 1,
    text: p.textContent.trim(),
    wordCount: countWords(p.textContent),
  }))
  .filter(p => p.wordCount > 250);

  contentChecks.push(
    makeCheck(
      "content-paragraph",
      "پرهیز از پاراگراف‌های بسیار طولانی",
      longParagraphs.length === 0,
      5,
      longParagraphs.length
       `${longParagraphs.length} پاراگراف بیش از 25۰ کلمه`
        : "پاراگراف طولانی شناسایی نشد"
    )
  );

  const titleLength = String(title || "").trim().length;

  const titleLengthOk =
    titleLength >= 30 &&
    titleLength <= 65;

  contentChecks.push(
    makeCheck(
      "content-title-length",
      "طول مناسب عنوان مقاله",
      titleLengthOk,
      5,
      `${titleLength} کاراکتر`
    )
  );

  const metaLength = String(metaDescription || "").trim().length;

  const metaLengthOk =
    metaLength >= 100 &&
    metaLength <= 170;

  contentChecks.push(
    makeCheck(
      "content-meta-length",
      "طول مناسب توضیحات متا",
      metaLengthOk,
      5,
      `${metaLength} کاراکتر`
    )
  );

  const altCoverageOk =
    imageCount === 0
      ? false
      : missingAltImages.length === 0 &&
        (!featuredImage || Boolean(String(featuredImageAlt || "").trim()));

  contentChecks.push(
    makeCheck(
      "content-image-alt",
      "ثبت متن جایگزین برای تصاویر",
      altCoverageOk,
      7,
      imageCount === 0
        ? "تصویری در مقاله یا تصویر شاخص ثبت نشده"
        : `${missingAltImages.length + (featuredImage && !String(featuredImageAlt || "").trim() ? 1 : 0)} تصویر بدون ALT از ${imageCount}`
    )
  );

  // بررسی لینک‌ها

  const linkChecks = [];

  linkChecks.push(
    makeCheck(
      "link-internal",
      "وجود حداقل یک لینک داخلی",
      internalLinks.length >= 1,
      7,
      `${internalLinks.length} لینک داخلی`
    )
  );

  linkChecks.push(
    makeCheck(
      "link-external",
      "وجود لینک خارجی مرتبط (در صورت نیاز)",
      externalLinks.length >= 1,
      4,
      `${externalLinks.length} لینک خارجی`
    )
  );

  linkChecks.push(
    makeCheck(
      "link-anchor",
      "متن قابل فهم برای لینک‌ها",
      emptyAnchorLinks.length === 0,
      4,
      emptyAnchorLinks.length
        ? `${emptyAnchorLinks.length} لینک بدون متن یا ALT`
        : "لینک بدون متن شناسایی نشد"
    )
  );

  // محاسبه امتیازها

  const keywordScore = keywordChecks.reduce(
    (sum, check) => sum + (check.passed ? check.weight : 0),
    0
  );

  const contentScore =
    contentChecks.reduce(
      (sum, check) => sum + (check.passed ? check.weight : 0),
      0
    ) + lengthScore;

  const contentMax =
    contentChecks.reduce(
      (sum, check) => sum + check.weight,
      0
    ) + 15;

  const linkScore = linkChecks.reduce(
    (sum, check) => sum + (check.passed ? check.weight : 0),
    0
  );

  const keywordMax = keywordChecks.reduce(
    (sum, check) => sum + check.weight,
    0
  );

  const linkMax = linkChecks.reduce(
    (sum, check) => sum + check.weight,
    0
  );

  const totalScore =
    keywordScore +
    contentScore +
    linkScore;

  const totalMax =
    keywordMax +
    contentMax +
    linkMax;

  return {
    score: totalMax
      ? Math.round((totalScore / totalMax) * 100)
      : 0,

    keywordScore,
    keywordMax,

    contentScore,
    contentMax,

    linkScore,
    linkMax,

    checks: {
      keyword: keywordChecks,
      content: contentChecks,
      links: linkChecks
    },

    stats: {
      wordCount,
      longParagraphs,
      keywordDensity: density,
      keywordOccurrences: occurrences,

      h1Count: h1s.length,
      h2Count: h2s.length,
      h3Count: h3s.length,

      internalLinks: internalLinks.length,
      externalLinks: externalLinks.length,

      imageCount,
      missingAltCount: missingAltImages.length
    }
  };
}
