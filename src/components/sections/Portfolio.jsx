import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { portfolioColorMap } from '../../data/portfolioData';
import { getPortfolioItems } from '../../data/adminPortfolioStore';

export default function Portfolio() {
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getPortfolioItems();
        const safeData = Array.isArray(data) ? data : [];
        // اولویت با ویژه‌ها، سپس بقیه (حداکثر ۳ مورد)
        const featured = safeData.filter(item => item.isFeatured === 1 || item.isFeatured === true);
        const others = safeData.filter(item => item.isFeatured !== 1 && item.isFeatured !== true);
        const combined = [...featured, ...others].slice(0, 3);
        setPortfolioItems(combined);
      } catch (error) {
        console.error("Error loading portfolio:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // تابع کمکی برای ساخت مسیر عکس
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    if (imagePath.startsWith('data:image')) return imagePath;
    return `/${imagePath}`;
  };

  if (loading) {
    return (
      <section className="py-16 md:py-24 bg-coffee-50">
        <Container>
          <div className="text-center py-10 text-coffee-500">در حال بارگذاری نمونه‌کارها...</div>
        </Container>
      </section>
    );
  }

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
            const c = portfolioColorMap[item.category] || portfolioColorMap.brand;
            const imageUrl = getImageUrl(item.image);
            return (
              <Link
                key={item.slug || item.id}
                to={`/portfolio/${item.slug}`}
                className="group bg-white rounded-xl2 overflow-hidden border border-coffee-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-coffee-100">
                  {imageUrl ? (
                    <img 
                      src={imageUrl}
                      alt={item.imageAlt || item.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-coffee-200">
                      <span className="text-coffee-600 font-bold text-lg px-4 text-center">{item.title}</span>
                    </div>
                  )}
                  <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 ${c?.text || 'text-brand-600'}`}>
                    {item.categoryLabel}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-coffee-900 mb-2 group-hover:text-brand-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-coffee-600 leading-relaxed mb-4 flex-1">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-coffee-100 mt-auto">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-600 bg-accent-50 px-2.5 py-1 rounded-full">
                      <TrendingUp size={13} /> {item.result}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:gap-2 transition-all">
                      جزئیات <ArrowLeft size={15} />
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