import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import { categories, portfolioData, portfolioColorMap } from '../data/portfolioData';
import SEO from '../components/ui/SEO';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? portfolioData
      : portfolioData.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-white">
      <SEO 
  title="نمونه‌کارهای طراحی سایت و سئو"
  description="نمونه پروژه‌های موفق Coffee Code در حوزه طراحی سایت، وردپرس، برنامه‌نویسی و سئو. هر پروژه یک داستان موفقیت."
  path="/portfolio"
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
            نمونه‌کارهای Coffee Code
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-coffee-900 leading-tight mb-5 max-w-3xl mx-auto">
            پروژه‌هایی که با
            <span className="text-brand-600"> قهوه و کد</span>
            ساخته شدند
          </h1>
          <p className="text-base md:text-lg text-coffee-600 leading-relaxed max-w-2xl mx-auto">
            هر پروژه یک داستان است. این‌ها چند نمونه از کارهایی است که با دقت فنی
            و خلاقیت برای مشتریان‌مان انجام داده‌ایم.
          </p>
        </Container>
      </section>

      {/* فیلتر دسته‌بندی */}
      <section className="py-8 border-b border-coffee-100 bg-white sticky top-20 z-30">
        <Container>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat.key
                    ? 'bg-brand-600 text-white shadow-[0_4px_14px_0_rgba(37,99,235,0.25)]'
                    : 'bg-coffee-50 text-coffee-700 hover:bg-coffee-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* گرید نمونه‌کارها */}
      <section className="py-16 md:py-20 bg-white">
        <Container>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((item) => {
                const c = portfolioColorMap[item.color];
                return (
                  <Link
                    key={item.id}
                    to={`/portfolio/${item.id}`}
                    className="group bg-white rounded-xl2 overflow-hidden border border-coffee-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col"
                  >
                    {/* تصویر جایگزین با گرادیان */}
                    <div className={`relative h-44 bg-gradient-to-br ${c.grad} overflow-hidden`}>
                      <div
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
                          backgroundSize: '20px 20px',
                        }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center p-4">
                        <span className="text-white/95 font-bold text-base text-center leading-snug">
                          {item.title}
                        </span>
                      </div>
                      <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 ${c.text}`}>
                        {item.categoryLabel}
                      </span>
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/25 text-white backdrop-blur-sm">
                        {item.year}
                      </span>
                    </div>

                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-bold text-coffee-900 mb-2 group-hover:text-brand-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-coffee-600 leading-relaxed mb-4 flex-1">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {item.tags.map((tag) => (
                          <span key={tag} className="px-2 py-1 rounded-md text-[11px] bg-coffee-50 text-coffee-600">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-coffee-100 mt-auto">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-600 bg-accent-50 px-2.5 py-1 rounded-full">
                          <TrendingUp size={13} />
                          {item.result}
                        </span>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:gap-2 transition-all">
                          جزئیات
                          <ArrowLeft size={15} />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">☕</div>
              <p className="text-coffee-600">هنوز پروژه‌ای در این دسته ثبت نشده.</p>
            </div>
          )}
        </Container>
      </section>

      {/* CTA پایانی */}
      <section className="py-16 md:py-20 bg-coffee-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
        <Container className="relative text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
            پروژه بعدی می‌تواند مال تو باشد
          </h2>
          <p className="text-coffee-200 mb-8 max-w-xl mx-auto">
            بیا درباره ایده‌ات صحبت کنیم. یک قهوه مهمون ما باش و مسیر پروژه‌ات را با هم بچینیم.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button to="/contact" variant="primary" size="lg">
              شروع پروژه
              <ArrowLeft size={18} />
            </Button>
            <Button to="/services" variant="secondary" size="lg">
              خدمات ما
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}