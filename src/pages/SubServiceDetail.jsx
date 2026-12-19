import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import SEO from '../components/ui/SEO';
import { getSubService } from '../data/subServicesData';
import { serviceColorMap } from '../data/servicesDetailedData';

export default function SubServiceDetail() {
  const { serviceId, subServiceId } = useParams();
  const navigate = useNavigate();
  const fullId = `${serviceId}/${subServiceId}`;
  const subService = getSubService(fullId);

  if (!subService) {
    return (
      <div className="container-custom section-padding text-center">
        <div className="text-6xl mb-4">☕</div>
        <h1 className="text-2xl font-bold text-coffee-900 mb-4">زیرخدمت مورد نظر پیدا نشد</h1>
        <Button to="/services" variant="primary">بازگشت به خدمات</Button>
      </div>
    );
  }

  const c = serviceColorMap[subService.color] || serviceColorMap.brand;

  return (
    <div className="bg-white">
      <SEO 
        title={`${subService.title} | Coffee Code`}
        description={subService.description}
        path={`/services/${subService.id}`}
      />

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
            onClick={() => navigate(`/services/${subService.parentId}`)}
            className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm mb-8 transition-colors"
          >
            <ArrowRight size={16} />
            بازگشت به {subService.parentTitle}
          </button>
          
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 text-white mb-6 backdrop-blur-sm">
                <subService.icon size={32} />
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
                {subService.title}
              </h1>
              <p className="text-lg text-white/90 leading-relaxed mb-8">
                {subService.tagline}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button to="/contact" variant="primary" size="lg">
                  مشاوره رایگان اهواز
                  <ArrowLeft size={18} />
                </Button>
              </div>
            </div>
            
            <div className="hidden lg:flex justify-center">
              <div className="w-64 h-64 bg-white/10 rounded-full flex items-center justify-center border border-white/20 backdrop-blur-sm">
                <subService.icon size={100} className="text-white/50" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* متن معرفی */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-coffee-900 mb-6">
              چرا {subService.shortTitle} در اهواز اهمیت دارد؟
            </h2>
            <p className="text-lg text-coffee-600 leading-loose">
              {subService.fullDescription}
            </p>
          </div>
        </Container>
      </section>

      {/* ویژگی‌ها */}
      <section className="py-16 bg-coffee-50 border-y border-coffee-100">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-coffee-900 mb-4">ویژگی‌ها و امکانات</h2>
            <p className="text-coffee-600">آنچه در {subService.shortTitle} دریافت می‌کنید</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {subService.features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-white rounded-xl p-4 border border-coffee-100 flex items-start gap-2"
              >
                <CheckCircle2 size={18} className="text-accent-500 shrink-0 mt-0.5" />
                <span className="text-sm text-coffee-700 leading-relaxed">{feature}</span>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* پکیج‌ها */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-coffee-900 mb-4">پلن‌ها و قیمت‌های {subService.shortTitle}</h2>
            <p className="text-coffee-600">شفاف، بدون هزینه پنهان</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 items-stretch max-w-5xl mx-auto">
            {subService.packages.map((pkg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative bg-white rounded-xl2 p-6 md:p-8 border-2 flex flex-col ${i === 1 ? 'border-brand-400 shadow-card md:-translate-y-2' : 'border-coffee-100 shadow-soft'}`}
              >
                {i === 1 && (
                  <span className="absolute -top-3 right-6 px-3 py-1 rounded-full text-xs font-bold bg-brand-600 text-white shadow-soft">
                    محبوب‌ترین
                  </span>
                )}
                <h3 className="text-lg font-bold text-coffee-900 mb-2">{pkg.name}</h3>
                <div className="mb-6 pb-6 border-b border-coffee-100">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-coffee-900">{pkg.price}</span>
                    {pkg.price !== 'استعلام' && <span className="text-sm text-coffee-500">تومان</span>}
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-coffee-700">
                      <CheckCircle2 size={18} className="text-accent-500 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button to="/contact" variant={i === 1 ? 'primary' : 'secondary'} className="w-full">
                  انتخاب پلن {pkg.name}
                </Button>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* فرآیند کار */}
      <section className="py-16 bg-coffee-50 border-y border-coffee-100">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-coffee-900 mb-4">روند اجرای {subService.shortTitle}</h2>
            <p className="text-coffee-600">ما یک مسیر شفاف و منظم داریم</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {subService.process.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative text-center p-6 bg-white rounded-xl border border-coffee-100"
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

      {/* سوالات متداول */}
      <section className="py-16 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-coffee-900 mb-8 text-center">سوالات متداول</h2>
            <div className="space-y-3">
              {subService.faqs.map((faq, i) => (
                <details key={i} className="group bg-coffee-50 rounded-xl border border-coffee-100 overflow-hidden">
                  <summary className="cursor-pointer list-none px-5 py-4 font-semibold text-coffee-900 flex items-center justify-between hover:bg-coffee-100 transition-colors">
                    {faq.q}
                    <span className="text-brand-600 transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                  </summary>
                  <div className="px-5 pb-4 text-sm text-coffee-600 leading-relaxed bg-white">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* خدمات مرتبط */}
      {subService.related && subService.related.length > 0 && (
        <section className="py-16 bg-coffee-50 border-t border-coffee-100">
          <Container>
            <h2 className="text-2xl font-bold text-coffee-900 mb-8 text-center">خدمات مرتبط</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {subService.related.map((relId) => {
                const rel = getSubService(relId);
                if (!rel) return null;
                return (
                  <Link
                    key={relId}
                    to={`/services/${rel.id}`}
                    className="px-5 py-2.5 rounded-xl bg-white text-coffee-700 border border-coffee-200 hover:border-brand-400 hover:text-brand-600 transition-colors text-sm font-semibold"
                  >
                    {rel.shortTitle}
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>
      )}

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
            آماده‌اید پروژه {subService.shortTitle} خود را شروع کنید؟
          </h2>
          <p className="text-coffee-200 mb-8 max-w-xl mx-auto">
            ما در اهواز کنار شما هستیم. برای یک جلسه مشاوره حضوری یا آنلاین رایگان با ما تماس بگیرید.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button to="/contact" variant="primary" size="lg">
              مشاوره رایگان
              <ArrowLeft size={18} />
            </Button>
            <Button to="/services" variant="ghost" size="lg" className="text-white border border-white/30 hover:bg-white/10 hover:text-white">
              سایر خدمات
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}