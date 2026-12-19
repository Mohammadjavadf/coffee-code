import { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import { testimonials as initialTestimonials } from '../../data/testimonials';

const avatarColors = {
  brand: 'bg-brand-100 text-brand-700',
  coffee: 'bg-coffee-200 text-coffee-800',
  accent: 'bg-accent-100 text-accent-700',
};

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    // داده‌ها از یک فایل ثابت می‌آیند، اما برای اطمینان از آرایه بودن چک می‌کنیم
    setTestimonials(Array.isArray(initialTestimonials) ? initialTestimonials : []);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <Container>
        <div className="section-header">
          <SectionTitle
            badge="نظرات مشتریان"
            title="حرف دل مشتری‌های ما"
            subtitle="اعتماد شما، بزرگ‌ترین سرمایه ماست. این‌ها چند نمونه از تجربه‌های واقعی است."
            center
          />
        </div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="pb-14"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id} className="h-auto">
              <div className="bg-coffee-50 rounded-xl2 p-6 md:p-7 border border-coffee-100 hover:shadow-card transition-all duration-300 h-full flex flex-col">
                <Quote size={32} className="text-coffee-200 mb-4 shrink-0" />
                <p className="text-sm md:text-base text-coffee-700 leading-relaxed mb-6 flex-1">
                  {t.text}
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-coffee-200/60 mt-auto">
                  <div className={`w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center font-bold shrink-0 ${avatarColors[t.color] || avatarColors.brand}`}>
                    {t.initial}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-coffee-900 text-sm truncate">{t.name}</div>
                    <div className="text-xs text-coffee-500 truncate">{t.role}</div>
                  </div>
                  <div className="flex gap-0.5 shrink-0">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={13} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}