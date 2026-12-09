import { Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { portfolioItems, portfolioColors } from '../../data/portfolio';

export default function Portfolio() {
  return (
    <section className="py-16 md:py-24 bg-coffee-50">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionTitle
            badge="نمونه‌کارها"
            title="پروژه‌هایی که با قهوه ساخته شدند"
            subtitle="نگاهی به چند نمونه از کارهای ما در حوزه طراحی، وردپرس، برنامه‌نویسی و سئو."
          />
          <Button to="/portfolio" variant="secondary" className="shrink-0 self-start md:self-auto">
            همه نمونه‌کارها
            <ArrowLeft size={18} />
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item) => {
            const c = portfolioColors[item.color] || portfolioColors.brand;
            return (
   <Link
  key={item.id}
  to={`/portfolio/${item.id}`}
                className="group bg-white rounded-xl2 overflow-hidden border border-coffee-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300"
              >
                {/* تصویر جایگزین با گرادیان */}
                <div className={`relative h-40 bg-gradient-to-br ${c.grad} overflow-hidden`}>
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
                      backgroundSize: '20px 20px',
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white/90 font-bold text-lg px-4 text-center">
                      {item.title}
                    </span>
                  </div>
                  <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 ${c.text}`}>
                    {item.category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-coffee-900 mb-2 group-hover:text-brand-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-coffee-600 leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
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
        </div>
      </Container>
    </section>
  );
}