import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, TrendingUp, Calendar, User, Clock, CheckCircle2, Target, Lightbulb, Coffee, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import { portfolioData, portfolioColorMap } from '../data/portfolioData';
import SEO from '../components/ui/SEO';

export default function PortfolioDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = portfolioData.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <div className="container-custom section-padding text-center">
        <div className="text-6xl mb-4">☕</div>
        <h1 className="text-2xl font-bold text-coffee-900 mb-4">پروژه پیدا نشد</h1>
        <p className="text-coffee-600 mb-6">شاید آدرس را اشتباه وارد کردی.</p>
        <Button to="/portfolio" variant="primary">بازگشت به نمونه‌کارها</Button>
      </div>
    );
  }

  const c = portfolioColorMap[project.color];
  const related = portfolioData.filter((p) => p.id !== project.id && p.category === project.category).slice(0, 3);
  const currentIndex = portfolioData.findIndex((p) => p.id === project.id);
  const prev = portfolioData[currentIndex - 1];
  const next = portfolioData[currentIndex + 1];

  return (
    <div className="bg-white">
        <SEO 
  title={project.title}
  description={project.description}
  path={`/portfolio/${project.id}`}
/>
      {/* هدر */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${c.grad} py-16 md:py-20`}>
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
        <Container className="relative">
          <button
            onClick={() => navigate('/portfolio')}
            className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm mb-6 transition-colors"
          >
            <ArrowRight size={16} />
            بازگشت به نمونه‌کارها
          </button>

          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-coffee-900 mb-4">
                {project.categoryLabel}
              </span>
              <h1 className="text-2xl md:text-4xl font-bold text-white leading-tight mb-4">
                {project.title}
              </h1>
<p className="text-white/85 leading-relaxed max-w-2xl mb-6">
  {project.description}
</p>

{project.url && (
  <a
    href={project.url}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-coffee-900 text-sm font-semibold hover:bg-coffee-50 transition-colors shadow-soft"
  >
    <ExternalLink size={16} />
    مشاهده سایت
  </a>
)}
            </div>

            {/* کارت اطلاعات */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl2 p-6 border border-white/20">
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-white/90">
                  <User size={16} className="text-white/60 shrink-0" />
                  <span className="text-white/60">کارفرما:</span>
                  <span className="font-semibold">{project.client}</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <Calendar size={16} className="text-white/60 shrink-0" />
                  <span className="text-white/60">سال:</span>
                  <span className="font-semibold">{project.year}</span>
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <Clock size={16} className="text-white/60 shrink-0" />
                  <span className="text-white/60">مدت:</span>
                  <span className="font-semibold">{project.duration}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-white/20">
                {project.services.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-md text-[11px] bg-white/15 text-white">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* نتایج */}
      <section className="py-10 bg-white border-b border-coffee-100">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.results.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`${c.bg} rounded-xl p-5 text-center border ${c.border || 'border-coffee-100'}`}
              >
                <TrendingUp size={20} className={`mx-auto mb-2 ${c.text}`} />
                <div className={`text-2xl font-bold ${c.text} mb-1`}>{r.value}</div>
                <div className="text-xs text-coffee-600">{r.label}</div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* چالش و راه‌حل */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="max-w-3xl mx-auto space-y-10">
            {/* چالش */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-coffee-900 mb-4 flex items-center gap-2">
                <span className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
                  <Target size={20} />
                </span>
                چالش پروژه
              </h2>
              <p className="text-coffee-700 leading-loose">{project.challenge}</p>
            </div>

            {/* راه‌حل */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-coffee-900 mb-4 flex items-center gap-2">
                <span className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                  <Lightbulb size={20} />
                </span>
                راه‌حل ما
              </h2>
              <p className="text-coffee-700 leading-loose">{project.solution}</p>
            </div>

            {/* خدمات انجام‌شده */}
            <div className="bg-coffee-50 rounded-xl2 p-6 border border-coffee-100">
              <h3 className="font-bold text-coffee-900 mb-4 flex items-center gap-2">
                <CheckCircle2 size={18} className="text-accent-500" />
                خدماتی که ارائه دادیم
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.services.map((s) => (
                  <span key={s} className="px-3 py-1.5 rounded-lg text-sm bg-white text-coffee-700 border border-coffee-200">
                    {s}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1.5 rounded-lg text-xs bg-coffee-100 text-coffee-600">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ناوبری قبلی/بعدی */}
      <section className="py-10 bg-coffee-50 border-y border-coffee-100">
        <Container>
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {prev ? (
              <Link
                to={`/portfolio/${prev.id}`}
                className="group bg-white rounded-xl p-5 border border-coffee-100 hover:border-brand-200 hover:bg-brand-50/30 transition-all"
              >
                <span className="flex items-center gap-1 text-xs text-coffee-500 mb-1">
                  <ArrowRight size={13} />
                  پروژه قبلی
                </span>
                <span className="font-bold text-sm text-coffee-900 group-hover:text-brand-600 transition-colors">
                  {prev.title}
                </span>
              </Link>
            ) : <div />}
            {next ? (
              <Link
                to={`/portfolio/${next.id}`}
                className="group bg-white rounded-xl p-5 border border-coffee-100 hover:border-brand-200 hover:bg-brand-50/30 transition-all sm:text-left"
              >
                <span className="flex items-center gap-1 text-xs text-coffee-500 mb-1 sm:justify-end">
                  پروژه بعدی
                  <ArrowLeft size={13} />
                </span>
                <span className="font-bold text-sm text-coffee-900 group-hover:text-brand-600 transition-colors block">
                  {next.title}
                </span>
              </Link>
            ) : <div />}
          </div>
        </Container>
      </section>

      {/* پروژه‌های مرتبط */}
      {related.length > 0 && (
        <section className="py-16 bg-white">
          <Container>
            <h2 className="text-2xl font-bold text-coffee-900 mb-8 text-center">پروژه‌های مرتبط</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((rp) => {
                const rc = portfolioColorMap[rp.color];
                return (
                  <Link
                    key={rp.id}
                    to={`/portfolio/${rp.id}`}
                    className="group bg-white rounded-xl2 overflow-hidden border border-coffee-100 shadow-soft hover:shadow-card transition-all"
                  >
                    <div className={`relative h-32 bg-gradient-to-br ${rc.grad}`}>
                      <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 ${rc.text}`}>
                        {rp.categoryLabel}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-coffee-900 mb-2 text-sm leading-snug group-hover:text-brand-600 transition-colors">
                        {rp.title}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-600 bg-accent-50 px-2.5 py-1 rounded-full">
                        <TrendingUp size={12} />
                        {rp.result}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-coffee-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
        <Container className="relative text-center">
          <Coffee size={32} className="mx-auto mb-3 text-brand-400" />
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            پروژه‌ای مشابه در ذهن داری؟
          </h2>
          <p className="text-coffee-200 mb-6 max-w-lg mx-auto">
            بیا درباره ایده‌ات صحبت کنیم. یک مشاوره رایگان بگیر و مسیر پروژه‌ات را با هم بچینیم.
          </p>
          <Button to="/contact" variant="primary" size="lg">
            مشاوره رایگان
            <ArrowLeft size={18} />
          </Button>
        </Container>
      </section>
    </div>
  );
}