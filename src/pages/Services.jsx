import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Coffee, MapPin } from 'lucide-react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import SEO from '../components/ui/SEO';
import { servicesDetailedData, serviceColorMap } from '../data/servicesDetailedData';

// لیست خدمات را از دیتای جامع استخراج می‌کنیم
const servicesList = Object.values(servicesDetailedData);

export default function Services() {
  return (
    <div className="bg-white">
      <SEO 
        title="خدمات طراحی سایت و سئو در اهواز" 
        description="خدمات تخصصی Coffee Code در اهواز شامل طراحی سایت اختصاصی، طراحی با وردپرس، برنامه‌نویسی سفارشی و سئو محلی با گزارش شفاف." 
        path="/services" 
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
            خدمات Coffee Code در اهواز
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-coffee-900 leading-tight mb-5 max-w-3xl mx-auto">
            از یک فنجان قهوه تا
            <span className="text-brand-600"> حضور دیجیتال حرفه‌ای</span>
          </h1>
          <p className="text-base md:text-lg text-coffee-600 leading-relaxed max-w-2xl mx-auto">
            ما در Coffee Code تمام نیازهای دیجیتال کسب‌وکار شما در اهواز را پوشش می‌دهیم؛
            از طراحی سایت و وردپرس تا برنامه‌نویسی سفارشی و سئو محلی. برای مشاهده جزئیات، روند کار و قیمت هر خدمت، روی آن کلیک کنید.
          </p>
        </Container>
      </section>

      {/* بخش‌های خدمات */}
      <div className="divide-y divide-coffee-100">
        {servicesList.map((service, index) => {
          const c = serviceColorMap[service.color];
          const isEven = index % 2 === 0;
          
          return (
            <section
              key={service.id}
              id={service.id}
              className={`py-16 md:py-24 ${isEven ? 'bg-white' : 'bg-coffee-50'}`}
            >
              <Container>
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                  {/* متن */}
                  <div className={isEven ? '' : 'lg:order-2'}>
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${c.bg} ${c.text} mb-5`}>
                      <service.icon size={26} />
                    </div>
                    <span className={`inline-block text-sm font-semibold ${c.text} mb-2`}>
                      {service.tagline}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-coffee-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-coffee-600 leading-relaxed mb-6">
                      {service.heroDescription}
                    </p>

                    {/* نمایش ۴ ویژگی برتر از اولین پلن خدمت */}
                    <ul className="grid sm:grid-cols-2 gap-2.5 mb-8">
                      {service.plans[0].features.slice(0, 4).map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-coffee-700">
                          <CheckCircle2 size={17} className="text-accent-500 shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-3">
                      {/* لینک به صفحه اختصاصی خدمت */}
                      <Button to={`/services/${service.id}`} variant="primary">
                        مشاهده جزئیات و قیمت
                        <ArrowLeft size={18} />
                      </Button>
                      <Button to="/portfolio" variant="secondary">
                        نمونه‌کارها
                      </Button>
                    </div>
                  </div>

                  {/* کارت خلاصه پلن‌ها و آمار */}
                  <div className={`${isEven ? '' : 'lg:order-1'}`}>
                    <div className="bg-white rounded-xl2 p-6 md:p-8 border border-coffee-100 shadow-card">
                      <h3 className="font-bold text-coffee-900 mb-5 flex items-center gap-2">
                        <span className={`w-1.5 h-5 rounded-full bg-gradient-to-b ${c.grad}`} />
                        خلاصه پلن‌ها و قیمت‌ها
                      </h3>
                      
                      <div className="space-y-4 mb-6">
                        {service.plans.map((plan, i) => (
                          <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-coffee-50 border border-coffee-100">
                            <div>
                              <div className="font-semibold text-coffee-900 text-sm">{plan.name}</div>
                              <div className="text-[11px] text-coffee-500">{plan.tagline}</div>
                            </div>
                            <div className="text-left">
                              <div className={`font-bold ${c.text}`}>{plan.price}</div>
                              {plan.price !== 'استعلام' && <div className="text-[10px] text-coffee-400">تومان</div>}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="bg-brand-50 rounded-xl p-4 text-center border border-brand-100">
                        <p className="text-xs text-coffee-600 mb-2">برای مشاهده تفاوت کامل پلن‌ها و روند کار:</p>
                        <Link 
                          to={`/services/${service.id}`}
                          className="inline-flex items-center gap-1 text-sm font-bold text-brand-600 hover:text-brand-700 transition-colors"
                        >
                          مشاهده صفحه اختصاصی {service.shortTitle}
                          <ArrowLeft size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </Container>
            </section>
          );
        })}
      </div>

      {/* بخش سئوی محلی اهواز */}
      <section className="py-16 md:py-24 bg-white border-t border-coffee-100">
        <Container>
          <div className="max-w-4xl mx-auto bg-coffee-50 rounded-2xl p-8 md:p-12 border border-coffee-100 text-center">
            <MapPin size={40} className="mx-auto mb-4 text-brand-600" />
            <h2 className="text-2xl md:text-3xl font-bold text-coffee-900 mb-4">
              چرا Coffee Code را برای خدمات وب در اهواز انتخاب کنیم؟
            </h2>
            <p className="text-coffee-600 leading-loose mb-6">
              ما یک تیم محلی در اهواز هستیم که بازار و کسب‌وکارهای این شهر را به خوبی می‌شناسیم. 
              تمرکز ما بر روی **سئوی محلی (Local SEO)** است تا کسب‌وکار شما در جستجوهای مرتبط با اهواز (مثل "طراحی سایت در اهواز" یا "سئو سایت اهواز") 
              در بالاترین رتبه‌های گوگل قرار بگیرد. با ما، یک وب‌سایت زیبا و سریع داشته باشید که مشتریان اهوازی شما را پیدا کنند.
            </p>
            <Button to="/contact" variant="primary" size="lg">
              دریافت مشاوره رایگان در اهواز
              <ArrowLeft size={18} />
            </Button>
          </div>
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
            نمی‌دانی کدام خدمت مناسب توست؟
          </h2>
          <p className="text-coffee-200 mb-8 max-w-xl mx-auto">
            یک مشاوره رایگان بگیر؛ درباره کسب‌وکارت صحبت می‌کنیم و بهترین مسیر را با هم پیدا می‌کنیم.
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