import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import AnimatedSection from '../ui/AnimatedSection';
import { services, serviceColors } from '../../data/services';

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <Container>
        <AnimatedSection>
          <div className="section-header">
            <SectionTitle
              badge="خدمات ما"
              title="هر آنچه برای حضور آنلاین نیاز داری"
              subtitle="از طراحی سایت تا سئو، همه چیز را با یک فنجان قهوه و تیمی متخصص پیش می‌بریم."
              center
            />
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => {
            const c = serviceColors[service.color] || serviceColors.brand;
            return (
              <AnimatedSection key={service.title} delay={index * 0.08}>
                <Link
                  to="/services"
                  className="group bg-white rounded-xl2 p-6 border border-coffee-100 shadow-soft hover:shadow-card hover:-translate-y-1 hover:border-coffee-200 transition-all duration-300 flex flex-col h-full"
                >
                  <div className={`w-14 h-14 flex items-center justify-center rounded-2xl ${c.bg} ${c.text} mb-5 transition-transform duration-300 group-hover:scale-110`}>
                    <service.icon size={26} />
                  </div>
                  <h3 className="text-lg font-bold text-coffee-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-coffee-600 leading-relaxed mb-4 flex-1">{service.description}</p>
                  <ul className="space-y-1.5 mb-5">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-coffee-500">
                        <span className={`w-1.5 h-1.5 rounded-full ${c.text.replace('text', 'bg')}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:gap-2 transition-all mt-auto">
                    بیشتر بدانید
                    <ArrowLeft size={16} />
                  </span>
                </Link>
              </AnimatedSection>
            );
          })}
        </div>
      </Container>
    </section>
  );
}