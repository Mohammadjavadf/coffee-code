import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Calendar,
  User,
  Coffee,
  Share2,
  Link as LinkIcon,
  Send,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import SEO from "../components/ui/SEO";
import { getBlogPosts } from "../data/adminBlogStore";
import { formatPersianDate } from "../utils/formatPersianDate";

const LinkedinIcon = ({ size = 16, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

function renderBlock(block, index) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          key={index}
          className="text-2xl md:text-3xl font-bold text-coffee-900 mt-10 mb-4"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 key={index} className="text-xl font-bold text-coffee-900 mt-8 mb-3">
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p key={index} className="text-coffee-700 leading-loose mb-5">
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul key={index} className="space-y-2.5 mb-6 pr-2">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-coffee-700 leading-relaxed"
            >
              <span className="w-2 h-2 rounded-full bg-brand-500 shrink-0 mt-2" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={index} className="space-y-2.5 mb-6 pr-2">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-coffee-700 leading-relaxed"
            >
              <span className="w-6 h-6 rounded-lg bg-brand-50 text-brand-600 text-xs font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      );
    case "html":
      return (
        <div key={index} dangerouslySetInnerHTML={{ __html: block.html }} />
      );
    default:
      return null;
  }
}

function ArticleRating({ slug }) {
  const [rating, setRating] = useState(() => {
    const saved = localStorage.getItem(`voted_${slug}`);
    return saved ? Number(saved) : 0;
  });
  const [hasVoted, setHasVoted] = useState(
    () => !!localStorage.getItem(`voted_${slug}`),
  );
  const [average, setAverage] = useState(() => {
    const saved = localStorage.getItem(`avg_${slug}`);
    return saved ? Number(saved) : 0;
  });
  const [totalVotes, setTotalVotes] = useState(() => {
    const saved = localStorage.getItem(`total_${slug}`);
    return saved ? Number(saved) : 0;
  });
  const [hover, setHover] = useState(0);

  const handleRating = (value) => {
    if (hasVoted) return;
    const newTotal = totalVotes + 1;
    const newAvg = (average * totalVotes + value) / newTotal;
    setRating(value);
    setHasVoted(true);
    setAverage(newAvg);
    setTotalVotes(newTotal);
    localStorage.setItem(`voted_${slug}`, value);
    localStorage.setItem(`avg_${slug}`, newAvg);
    localStorage.setItem(`total_${slug}`, newTotal);
  };

  return (
    <div className="bg-coffee-50 rounded-xl2 p-6 md:p-8 border border-coffee-100 my-10 text-center">
      <h3 className="text-lg font-bold text-coffee-900 mb-2">
        {hasVoted
          ? "ممنون از بازخورد شما!"
          : "این مقاله چقدر برایتان مفید بود؟"}
      </h3>
      <p className="text-sm text-coffee-500 mb-6">
        {hasVoted ? "نظر شما ثبت شد." : "با کلیک روی ستاره‌ها امتیاز دهید."}
      </p>
      <div className="flex items-center justify-center gap-2 mb-6" dir="ltr">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={hasVoted}
            onClick={() => handleRating(star)}
            onMouseEnter={() => !hasVoted && setHover(star)}
            onMouseLeave={() => !hasVoted && setHover(0)}
            className={`transition-all duration-200 ${hasVoted ? "cursor-default" : "cursor-pointer hover:scale-110"}`}
          >
            <Star
              size={36}
              className={`${star <= (hover || rating) ? "fill-yellow-400 text-yellow-400" : "fill-transparent text-coffee-300"} transition-colors duration-200`}
            />
          </button>
        ))}
      </div>
      <div className="flex items-center justify-center gap-3 text-sm text-coffee-600 bg-white py-2 px-4 rounded-full inline-flex shadow-sm border border-coffee-100">
        <span className="font-bold text-coffee-900 text-base">
          {totalVotes === 0 ? "۰" : average.toFixed(1)}
        </span>
        <span className="text-coffee-300">|</span>
        <span>از {totalVotes} رای</span>
        <span className="text-coffee-300">|</span>
        <span className="flex items-center gap-1">
          <Star size={14} className="fill-yellow-400 text-yellow-400" /> میانگین
        </span>
      </div>
    </div>
  );
}

function ShareButton({ title, url }) {
  const [copied, setCopied] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const copyToClipboard = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".share-dropdown")) setIsOpen(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);
  return (
    <div className="relative share-dropdown">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-coffee-700 bg-coffee-50 hover:bg-brand-50 hover:text-brand-600 transition-colors"
      >
        <Share2 size={16} /> اشتراک‌گذاری
      </button>
      {isOpen && (
        <div className="absolute left-0 bottom-full mb-2 bg-white rounded-xl shadow-card border border-coffee-100 p-2 flex flex-col gap-1 w-40 z-20">
          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-coffee-700 hover:bg-coffee-50"
          >
            <Send size={15} className="text-blue-500" /> تلگرام
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-coffee-700 hover:bg-coffee-50"
          >
            <LinkedinIcon size={15} className="text-blue-700" /> لینکدین
          </a>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(title + " " + url)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-coffee-700 hover:bg-coffee-50"
          >
            <Send size={15} className="text-green-500" /> واتساپ
          </a>
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-coffee-700 hover:bg-coffee-50 text-right w-full"
          >
            <LinkIcon size={15} className="text-coffee-400" />
            {copied ? "کپی شد!" : "کپی لینک"}
          </button>
        </div>
      )}
    </div>
  );
}
const processArticleLinks = (html) => {
  if (!html) return "";

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  doc.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href") || "";

    const isExternal =
      /^https?:\/\//i.test(href) &&
      new URL(href, window.location.origin).origin !== window.location.origin;

    if (!isExternal) {
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
  });

  return doc.body.innerHTML;
};
export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [post, setPost] = useState(null);
  const [allPosts, setAllPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const data = await getBlogPosts();
        const safeData = Array.isArray(data) ? data : [];
        setAllPosts(safeData);
        const found = safeData.find((p) => p.slug === slug);
        setPost(found || null);
      } catch (error) {
        console.error("Error loading post:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [slug]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        totalHeight > 0
          ? Math.min((window.scrollY / totalHeight) * 100, 100)
          : 0,
      );
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-coffee-500">
        در حال بارگذاری مقاله...
      </div>
    );

  if (!post || post.isPublished === false) {
    return (
      <div className="container-custom section-padding text-center">
        <div className="text-6xl mb-4">☕</div>
        <h1 className="text-2xl font-bold text-coffee-900 mb-4">
          مقاله پیدا نشد یا هنوز منتشر نشده است.
        </h1>
        <Button to="/blog" variant="primary">
          بازگشت به وبلاگ
        </Button>
      </div>
    );
  }

  // اصلاح مسیر عکس: استفاده از / به جای /coffee-code/
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http") || imagePath.startsWith("data:image"))
      return imagePath;
    return `/${imagePath}`;
  };

  const related = allPosts
    .filter(
      (p) =>
        p.slug !== post.slug &&
        p.category === post.category &&
        p.isPublished !== false,
    )
    .slice(0, 3);
  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const prev = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const next =
    currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;
  const pageUrl = `https://coffee-code.ir/blog/${post.slug}`;

  return (
    <div className="bg-white">
      <SEO
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
      />
      <div className="fixed top-20 right-0 left-0 h-1 bg-coffee-100 z-40">
        <motion.div
          className="h-full bg-brand-600 origin-right"
          style={{ scaleX: scrollProgress / 100 }}
        />
      </div>

      <section className="pt-8 md:pt-12 pb-12 md:pb-16">
        <Container>
          <div className="max-w-4xl mx-auto">
            <button
              onClick={() => navigate("/blog")}
              className="inline-flex items-center gap-1.5 text-coffee-500 hover:text-brand-600 text-sm mb-6 transition-colors"
            >
              <ArrowRight size={16} /> بازگشت به وبلاگ
            </button>

            {post.image && (
              <div className="max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-card bg-coffee-100 aspect-[16/9] mb-8 md:mb-10">
                <img
                  src={getImageUrl(post.image)}
                  alt={post.imageAlt || post.title}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            )}

            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-coffee-50 text-brand-600 mb-4">
                {post.categoryLabel}
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-coffee-900 leading-tight mb-6">
                {post.title}
              </h1>
              <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-sm text-coffee-600 border-y border-coffee-100 py-4">
                <span className="flex items-center gap-1.5">
                  <User size={16} />
                  {post.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={16} />
                  {formatPersianDate(post.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={16} />
                  {post.readTime}
                </span>
              </div>
            </div>

            <div className="max-w-3xl mx-auto">
              <p className="text-lg text-coffee-800 leading-relaxed font-medium mb-8 pb-8 border-b border-coffee-100">
                {post.excerpt}
              </p>
<article className="blog-article max-w-none">
  {post.content && Array.isArray(post.content) ? (
    post.content.map((block, i) => renderBlock(block, i))
  ) : post.contentHtml ? (
    <div
      dangerouslySetInnerHTML={{
        __html: processArticleLinks(post.contentHtml),
      }}
    />
  ) : null}
</article>

              <ArticleRating slug={post.slug} />

              <div className="flex flex-wrap items-center justify-between gap-4 mt-10 pt-8 border-t border-coffee-100">
                <div className="flex flex-wrap gap-2">
                  {post.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-lg text-xs bg-coffee-50 text-coffee-600"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <ShareButton title={post.title} url={pageUrl} />
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mt-10">
                {prev && (
                  <Link
                    to={`/blog/${prev.slug}`}
                    className="group bg-coffee-50 rounded-xl p-5 border border-coffee-100 hover:border-brand-200 transition-all"
                  >
                    <span className="flex items-center gap-1 text-xs text-coffee-500 mb-1">
                      <ArrowRight size={13} /> مقاله قبلی
                    </span>
                    <span className="font-bold text-sm text-coffee-900 group-hover:text-brand-600">
                      {prev.title}
                    </span>
                  </Link>
                )}
                {next && (
                  <Link
                    to={`/blog/${next.slug}`}
                    className="group bg-coffee-50 rounded-xl p-5 border border-coffee-100 hover:border-brand-200 transition-all sm:text-left"
                  >
                    <span className="flex items-center gap-1 text-xs text-coffee-500 mb-1 sm:justify-end">
                      مقاله بعدی <ArrowLeft size={13} />
                    </span>
                    <span className="font-bold text-sm text-coffee-900 group-hover:text-brand-600 block">
                      {next.title}
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-16 bg-coffee-50">
          <Container>
            <h2 className="text-2xl font-bold text-coffee-900 mb-8 text-center">
              مقالات مرتبط
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {related.map((rp) => (
                <Link
                  key={rp.slug}
                  to={`/blog/${rp.slug}`}
                  className="group bg-white rounded-xl2 overflow-hidden border border-coffee-100 shadow-soft hover:shadow-card transition-all"
                >
                  <div className="h-32 overflow-hidden bg-coffee-100">
                    {rp.image ? (
                      <img
                        src={getImageUrl(rp.image)}
                        alt={rp.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-coffee-200" />
                    )}
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold text-brand-600">
                      {rp.categoryLabel}
                    </span>
                    <h3 className="font-bold text-coffee-900 mt-1 mb-2 text-sm leading-snug group-hover:text-brand-600">
                      {rp.title}
                    </h3>
                    <span className="text-xs text-coffee-500 flex items-center gap-1">
                      <Clock size={12} /> {rp.readTime}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-16 bg-coffee-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
        <Container className="relative text-center">
          <Coffee size={32} className="mx-auto mb-3 text-brand-400" />
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            این مقاله کمکت کرد؟
          </h2>
          <p className="text-coffee-200 mb-6 max-w-lg mx-auto">
            اگر می‌خواهی این تکنیک‌ها را برای کسب‌وکار خودت اجرا کنیم، مشاوره
            رایگان بگیر.
          </p>
          <Button to="/contact" variant="primary" size="lg">
            مشاوره رایگان <ArrowLeft size={18} />
          </Button>
        </Container>
      </section>
    </div>
  );
}
