import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import SEO from '../components/ui/SEO';
import { servicesDetailedData, serviceColorMap } from '../data/servicesDetailedData';
import { getSubServicesByParent } from '../data/subServicesData';

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = servicesDetailedData[id];
const subServices = getSubServicesByParent(service.id);

  if (!service) {
    return (
      <div className="container-custom section-padding text-center">
        <div className="text-6xl mb-4">☕</div>
        <h1 className="text-2xl font-bold text-coffee-900 mb-4">خدمت مورد نظر پیدا نشد</h1>
        <Button to="/services" variant="primary">بازگشت به خدمات</Button>
      </div>
    );
  }

  const c = serviceColorMap[service.color];

  // کدهای ساختاریافته (Schema Markup) برای سئوی محلی اهواز
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "serviceType": service.shortTitle,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Coffee Code",
      "image": "https://coffeecode.ir/logo.png",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Ahvaz",
        "addressRegion": "Khuzestan",
        "addressCountry": "IR"
      },
      "telephone": "+989123456789"
    },
    "areaServed": {
      "@type": "City",
      "name": "اهواز"
    },
    "description": service.seoText,
    "offers": service.plans.filter(p => p.price !== 'استعلام').map(plan => ({
      "@type": "Offer",
      "name": plan.name,
      "price": plan.price.replace(/[^0-9]/g, ''),
      "priceCurrency": "IRR"
    }))
  };

  return (
    <div className="bg-white">
      <SEO 
        title={`${service.title} | Coffee Code`}
        description={service.seoText}
        path={`/services/${service.id}`}
      />
      
      {/* اسکریپت سئوی محلی (Schema) */}
      <script type="application/ld+json">
        {JSON.stringify(schemaMarkup)}
      </script>

      {/* هدر صفحه */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${c.grad} py-16 md:py-24`}>
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
        <Container className="relative">
          <button
            onClick={() => navigate('/services')}
            className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm mb-8 transition-colors"
          >
            <ArrowRight size={16} />
            بازگشت به خدمات
          </button>
          
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 text-white mb-6 backdrop-blur-sm">
                <service.icon size={32} />
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
                {service.title}
              </h1>
              <p className="text-lg text-white/90 leading-relaxed mb-8">
                {service.heroDescription}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button to="/contact" variant="primary" size="lg">
                  مشاوره رایگان اهواز
                  <ArrowLeft size={18} />
                </Button>
              </div>
            </div>
            
            {/* المان گرافیکی سمت راست */}
            <div className="hidden lg:flex justify-center">
              <div className="w-64 h-64 bg-white/10 rounded-full flex items-center justify-center border border-white/20 backdrop-blur-sm">
                <service.icon size={100} className="text-white/50" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* متن سئو و معرفی */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-coffee-900 mb-6">
              چرا {service.shortTitle} در اهواز اهمیت دارد؟
            </h2>
            <p className="text-lg text-coffee-600 leading-loose">
              {service.seoText}
            </p>
          </div>
        </Container>
      </section>

      {/* پلن‌ها و قیمت‌ها */}
      <section className="py-16 bg-coffee-50 border-y border-coffee-100">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-coffee-900 mb-4">پلن‌ها و قیمت‌های {service.shortTitle}</h2>
            <p className="text-coffee-600">شفاف، بدون هزینه پنهان. پلن مناسب کسب‌وکار خود را انتخاب کنید.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 items-stretch max-w-6xl mx-auto">
            {service.plans.map((plan, index) => {
              const isPopular = plan.popular;
              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative bg-white rounded-xl2 p-6 md:p-8 border-2 flex flex-col ${
                    isPopular ? 'border-brand-400 shadow-card md:-translate-y-2' : 'border-coffee-100 shadow-soft'
                  }`}
                >
                  {isPopular && (
                    <span className="absolute -top-3 right-6 px-3 py-1 rounded-full text-xs font-bold bg-brand-600 text-white shadow-soft">
                      محبوب‌ترین
                    </span>
                  )}
                  
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 flex items-center justify-center rounded-xl ${c.bg} ${c.text}`}>
                      <plan.icon size={22} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-coffee-900">{plan.name}</h3>
                      <p className="text-xs text-coffee-500">{plan.tagline}</p>
                    </div>
                  </div>

                  <div className="mb-6 pb-6 border-b border-coffee-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-coffee-900">{plan.price}</span>
                      {plan.price !== 'استعلام' && <span className="text-sm text-coffee-500">تومان</span>}
                    </div>
                    {plan.price !== 'استعلام' && (
                      <p className="text-xs text-coffee-400 mt-1">هزینه پایه شروع پروژه</p>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-coffee-700">
                        <CheckCircle2 size={18} className="text-accent-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    to="/contact" 
                    variant={isPopular ? 'primary' : 'secondary'} 
                    className="w-full"
                  >
                    انتخاب پلن {plan.name}
                  </Button>
                </motion.div>
              );
            })}
          </div>
          
          <div className="mt-8 text-center text-sm text-coffee-500 flex items-center justify-center gap-2">
            <ShieldCheck size={16} />
            تمام قیمت‌ها پایه هستند و پس از جلسه مشاوره، قیمت دقیق اعلام می‌شود.
          </div>
        </Container>
      </section>
{subServices.length > 0 && (
  <section className="py-16 bg-white border-y border-coffee-100">
    <Container>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-coffee-900 mb-4">
          زیرخدمت‌های {service.shortTitle}
        </h2>
        <p className="text-coffee-600">
          برای مشاهده جزئیات، قیمت و امکانات هر زیرخدمت، روی آن کلیک کنید.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {subServices.map((sub) => {
          const sc = serviceColorMap[sub.color] || serviceColorMap.brand;
          return (
            <Link
              key={sub.id}
              to={`/services/${sub.id}`}
              className="group bg-white rounded-xl2 p-6 border border-coffee-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className={`w-12 h-12 flex items-center justify-center rounded-xl ${sc.bg} ${sc.text} mb-4 group-hover:scale-110 transition-transform`}>
                <sub.icon size={24} />
              </div>
              <h3 className="font-bold text-coffee-900 mb-2 group-hover:text-brand-600 transition-colors">
                {sub.shortTitle}
              </h3>
              <p className="text-sm text-coffee-600 leading-relaxed mb-4 flex-1">
                {sub.tagline}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:gap-2 transition-all mt-auto">
                مشاهده جزئیات
                <ArrowLeft size={16} />
              </span>
            </Link>
          );
        })}
      </div>
    </Container>
  </section>
)}
      {/* روند کار */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-coffee-900 mb-4">روند اجرای {service.shortTitle}</h2>
            <p className="text-coffee-600">ما یک مسیر شفاف و منظم برای رسیدن به نتیجه داریم.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {service.process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative text-center p-6 bg-coffee-50 rounded-xl border border-coffee-100"
              >
                <div className={`w-14 h-14 mx-auto mb-4 rounded-full ${c.bg} ${c.text} flex items-center justify-center font-bold text-lg`}>
                  {step.step}
                </div>
                <h3 className="font-bold text-coffee-900 mb-2">{step.title}</h3>
                <p className="text-sm text-coffee-600 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA پایانی */}
      <section className="py-16 bg-coffee-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
        <Container className="relative text-center">
          <MapPin size={32} className="mx-auto mb-3 text-brand-400" />
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
            آماده‌اید پروژه {service.shortTitle} خود را شروع کنید؟
          </h2>
          <p className="text-coffee-200 mb-8 max-w-xl mx-auto">
            ما در اهواز کنار شما هستیم. برای یک جلسه مشاوره حضوری یا آنلاین رایگان با ما تماس بگیرید.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button to="/contact" variant="primary" size="lg">
              مشاوره رایگان
              <ArrowLeft size={18} />
            </Button>
            <Button 
              to="/services" 
              variant="ghost" 
              size="lg" 
              className="text-white border border-white/30 hover:bg-white/10 hover:text-white"
            >
              سایر خدمات
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}