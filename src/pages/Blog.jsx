import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Coffee, Calendar, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import { formatPersianDate } from "../utils/formatPersianDate";
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import SEO from '../components/ui/SEO';
import { getCategories } from '../data/adminCategoryStore';
import { getBlogPosts } from '../data/adminBlogStore';
function normalizePersianText(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/ي|ى/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\u064B-\u065F]/g, "")
    .replace(/[\u200c\u200d]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
export default function Blog() {
  const [allPosts, setAllPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // دریافت مقالات از API
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const data = await getBlogPosts();
        // اطمینان از اینکه داده آرایه است
        setAllPosts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error loading blog posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  // فیلتر کردن مقالات منتشر شده
  const publishedPosts = allPosts.filter(post => post.isPublished !== false);

// جست‌وجوی پیشرفته مقالات
const filtered = publishedPosts.filter((post) => {
  const matchCategory =
    activeCategory === "all" ||
    post.category === activeCategory;

  const query = normalizePersianText(searchQuery);

  if (!query) return matchCategory;

const searchableText = normalizePersianText([
  post.title,
  post.excerpt,
  post.category,
  post.categoryLabel,
].filter(Boolean).join(" "));

  const searchWords = query.split(" ");

  const matchSearch = searchWords.every(
    word => searchableText.includes(word)
  );

  return matchCategory && matchSearch;
});

  // ۳ مقاله اول برای اسلایدر ویژه
const featuredPosts = publishedPosts.filter(post => post.isFeatured);

  // دسته‌بندی‌ها
  const blogCategories = [{ key: 'all', label: 'همه' }, ...getCategories('blog')];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-coffee-50 text-coffee-600">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-coffee-200 border-t-brand-600 rounded-full animate-spin"></div>
          <span>در حال بارگذاری مقالات...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <SEO 
        title="وبلاگ تخصصی سئو و طراحی سایت" 
        description="مقالات آموزشی Coffee Code درباره سئو، وردپرس، طراحی سایت و برنامه‌نویسی؛ با زبان ساده و تجربه‌های واقعی." 
        path="/blog" 
      />

      {/* هدر صفحه */}
      <section className="relative overflow-hidden bg-gradient-to-b from-coffee-50 to-white py-16 md:py-20">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #1C1917 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />
        <Container className="relative text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 mb-5 text-sm font-semibold text-coffee-800 bg-coffee-100 rounded-full">
            <Coffee size={16} className="text-coffee-600" />
            وبلاگ Coffee Code
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-coffee-900 leading-tight mb-5 max-w-3xl mx-auto">
            نکته‌ها و تجربه‌هایی از
            <span className="text-brand-600"> دنیای وب</span>
          </h1>
          <p className="text-base md:text-lg text-coffee-600 leading-relaxed max-w-2xl mx-auto">
            مقالاتی درباره سئو، وردپرس، طراحی سایت و برنامه‌نویسی؛ با زبان ساده
            و تجربه‌های واقعی از پروژه‌هایمان.
          </p>
        </Container>
      </section>

      {/* اسلایدر مقالات ویژه */}
      {activeCategory === 'all' && !searchQuery && featuredPosts.length > 0 && (
        <section className="py-10 bg-white">
          <Container>
            <div className="relative group">
              <Swiper
                modules={[Autoplay, Pagination, Navigation, EffectFade]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                spaceBetween={30}
                slidesPerView={1}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                pagination={{ clickable: true, dynamicBullets: true }}
                navigation={{
                  nextEl: '.swiper-button-next-custom',
                  prevEl: '.swiper-button-prev-custom',
                }}
                className="pb-14 rounded-xl2"
              >
                {featuredPosts.map((post) => (
                  <SwiperSlide key={post.slug}>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="group grid md:grid-cols-2 gap-0 bg-white rounded-xl2 overflow-hidden border border-coffee-100 shadow-soft hover:shadow-card transition-all duration-300 h-full"
                    >
                      <div className="relative h-64 md:h-[400px] overflow-hidden bg-coffee-100">
                        {post.image ? (
                          <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        ) : (
                          <div className="w-full h-full bg-coffee-200" />
                        )}
                        <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-coffee-900 shadow-sm">
                          ویژه
                        </span>
                      </div>
                      <div className="p-6 md:p-10 flex flex-col justify-center bg-white">
                        <div className="flex items-center gap-3 text-xs text-coffee-500 mb-4">
                          <span className="px-3 py-1 rounded-full bg-accent-50 text-accent-600 font-semibold">
                            {post.categoryLabel}
                          </span>
                          <span className="flex items-center gap-1"><Calendar size={14} />{formatPersianDate(post.date)}</span>
                          <span className="flex items-center gap-1"><Clock size={14} />{post.readTime}</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-coffee-900 mb-4 group-hover:text-brand-600 transition-colors leading-tight">
                          {post.title}
                        </h2>
                        <p className="text-sm md:text-base text-coffee-600 leading-relaxed mb-6 line-clamp-3">
                          {post.excerpt}
                        </p>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:gap-2 transition-all">
                          خواندن مقاله <ArrowLeft size={18} />
                        </span>
                      </div>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>

              <button className="swiper-button-prev-custom absolute top-1/2 -translate-y-1/2 right-4 md:right-8 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-coffee-900 shadow-card hover:bg-white hover:text-brand-600 transition-all duration-300 opacity-0 group-hover:opacity-100 md:opacity-100 cursor-pointer">
                <ArrowLeft size={20} />
              </button>
              <button className="swiper-button-next-custom absolute top-1/2 -translate-y-1/2 left-4 md:left-8 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-coffee-900 shadow-card hover:bg-white hover:text-brand-600 transition-all duration-300 opacity-0 group-hover:opacity-100 md:opacity-100 cursor-pointer">
                <ArrowLeft size={20} />
              </button>
            </div>
          </Container>
        </section>
      )}

      {/* نوار جستجو و فیلتر */}
      <section className="py-8 border-y border-coffee-100 bg-white sticky top-20 z-30">
        <Container>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="relative w-full lg:w-80">
              <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-coffee-400" />
              <input
                type="text"
                placeholder="جستجو در مقالات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-coffee-200 bg-coffee-50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400 transition-colors"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap justify-center">
              {blogCategories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    activeCategory === cat.key
                      ? 'bg-brand-600 text-white shadow-[0_4px_14px_0_rgba(37,99,235,0.25)]'
                      : 'bg-coffee-50 text-coffee-700 hover:bg-coffee-100'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* گرید مقالات */}
      <section className="py-16 md:py-20 bg-white">
        <Container>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + searchQuery}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group bg-white rounded-xl2 overflow-hidden border border-coffee-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden bg-coffee-100">
                    {post.image ? (
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full bg-coffee-200" />
                    )}
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 shadow-sm text-brand-600">
                      {post.categoryLabel}
                    </span>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-bold text-coffee-900 mb-2 leading-snug group-hover:text-brand-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-coffee-600 leading-relaxed mb-4 flex-1 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-coffee-500 pt-4 border-t border-coffee-100">
                      <span className="flex items-center gap-1"><Calendar size={13} />{formatPersianDate(post.date)}</span>
                      <span className="flex items-center gap-1"><Clock size={13} />{post.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">☕</div>
              <p className="text-coffee-600">مقاله‌ای با این مشخصات پیدا نشد.</p>
            </div>
          )}
        </Container>
      </section>

      {/* CTA پایانی */}
      <section className="py-16 md:py-20 bg-coffee-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '24px 24px' }}
        />
        <Container className="relative text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">به کمک نیاز داری؟</h2>
          <p className="text-coffee-200 mb-8 max-w-xl mx-auto">
            مقالات ما نقطه شروع خوبی هستند، اما اگر می‌خواهی پروژه‌ات را به تیم متخصص بسپاری، ما اینجاییم.
          </p>
          <Button to="/contact" variant="primary" size="lg">
            مشاوره رایگان <ArrowLeft size={18} />
          </Button>
        </Container>
      </section>
    </div>
  );
}