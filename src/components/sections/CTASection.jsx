import { motion } from 'framer-motion';
import { ArrowLeft, Phone, Coffee } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';

export default function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-coffee-900 to-coffee-800 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="absolute top-0 right-0 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-semibold text-brand-200 bg-white/10 rounded-full">
            <Coffee size={16} />
            یک قهوه مهمون ما باش
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-5 max-w-3xl mx-auto">
            آماده‌ای ایده‌ات را با
            <span className="text-brand-400"> Coffee Code </span>
            بسازیم؟
          </h2>

          <p className="text-coffee-200 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            یک مشاوره رایگان بگیر، درباره پروژه‌ات صحبت کنیم و بهترین مسیر را با هم پیدا کنیم.
            فرقی نمی‌کند از کجا شروع می‌کنی، ما کنارت هستیم.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <Button to="/contact" variant="primary" size="lg">
              <Phone size={18} />
              مشاوره رایگان
            </Button>
            <Button
              to="/portfolio"
              variant="secondary"
              size="lg"
              className="bg-transparent text-white border-white/30 hover:bg-white/10 hover:text-white hover:border-white/50"
            >
              نمونه‌کارها
              <ArrowLeft size={18} />
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}