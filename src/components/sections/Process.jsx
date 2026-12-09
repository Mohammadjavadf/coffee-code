import { motion } from 'framer-motion';
import { MessageSquare, PenTool, Code, Rocket} from 'lucide-react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';

const processSteps = [
  {
    icon: MessageSquare,
    step: '۰۱',
    title: 'کشف و تحلیل',
    desc: 'درباره ایده، اهداف و مخاطب کسب‌وکارت صحبت می‌کنیم.',
  },
  {
    icon: PenTool,
    step: '۰۲',
    title: 'طراحی و برنامه‌ریزی',
    desc: 'وایرفریم، طراحی UI/UX و تعیین تکنولوژی مناسب.',
  },
  {
    icon: Code,
    step: '۰۳',
    title: 'توسعه و کدنویسی',
    desc: 'کدنویسی تمیز، واکنش‌گرا و بهینه با تست مداوم.',
  },
  {
    icon: Rocket,
    step: '۰۴',
    title: 'تحویل و پشتیبانی',
    desc: 'راه‌اندازی، آموزش استفاده و پشتیبانی واقعی.',
  },
];

export default function Process({ bg = 'coffee' }) {
  const bgClass = bg === 'white' ? 'bg-white' : 'bg-coffee-50';

  return (
    <section className={`py-16 md:py-24 ${bgClass}`}>
      <Container>
        <div className="section-header">
          <SectionTitle
            badge="فرآیند کار"
            title="مسیر همکاری با Coffee Code"
            subtitle="ما یک مسیر شفاف و منظم داریم. از اولین قهوه تا تحویل نهایی، در هر مرحله کنارت هستیم."
            center
          />
        </div>

        <div className="relative grid md:grid-cols-4 gap-6 md:gap-4">
          {/* خط اتصال در دسکتاپ */}
          <div className="hidden md:block absolute top-12 right-[12.5%] left-[12.5%] h-0.5 bg-coffee-200" />

          {processSteps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative text-center group"
            >
              {/* آیکون */}
              <div className="relative z-10 w-24 h-24 mx-auto mb-4 bg-white rounded-full border-4 border-coffee-50 shadow-soft flex items-center justify-center group-hover:border-brand-100 transition-colors duration-300">
                <step.icon size={32} className="text-brand-600 transition-transform duration-300 group-hover:scale-110" />
                <span className="absolute -top-2 -right-2 w-8 h-8 bg-coffee-900 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-card">
                  {step.step}
                </span>
              </div>

              <h3 className="font-bold text-coffee-900 mb-2">{step.title}</h3>
              <p className="text-sm text-coffee-600 leading-relaxed max-w-[200px] mx-auto">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}