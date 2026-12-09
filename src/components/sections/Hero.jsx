import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Code2, Coffee } from 'lucide-react';
import Button from '../ui/Button';
import Container from '../ui/Container';

// کد کامل به صورت رشته
const fullCode = `// brew your dream website
const coffee = new CoffeeCode();
coffee.brew({
  design: 'modern',
  seo: true,
  coffee: 'espresso'
});
// ready to serve ☕`;

// تابعی برای رنگی کردن کدها (Syntax Highlighting)
const renderHighlightedCode = (text) => {
  const tokens = text.split(/(\s+)/); // جدا کردن بر اساس فاصله‌ها برای حفظ فاصله‌گذاری
  
  return tokens.map((token, i) => {
    if (token.includes('//')) {
      return <span key={i} className="text-coffee-400">{token}</span>;
    }
    if (['const', 'new'].includes(token)) {
      return <span key={i} className="text-brand-600">{token}</span>;
    }
    if (token === 'CoffeeCode') {
      return <span key={i} className="text-accent-600">{token}</span>;
    }
    if (['brew'].includes(token)) {
      return <span key={i} className="text-accent-600">{token}</span>;
    }
    if (token === 'true') {
      return <span key={i} className="text-brand-600">{token}</span>;
    }
    if (token.includes("'modern'") || token.includes("'espresso'")) {
      return <span key={i} className="text-coffee-600">{token}</span>;
    }
    
    return <span key={i} className="text-coffee-800">{token}</span>;
  });
};

export default function Hero() {
  const [typedCode, setTypedCode] = useState('');
  const [isDone, setIsDone] = useState(false);

  // افکت تایپ کد
  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullCode.length) {
        setTypedCode(fullCode.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setIsDone(true);
      }
    }, 35); // سرعت تایپ (هر ۳۵ میلی‌ثانیه یک کاراکتر)

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-coffee-50 to-white">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #1C1917 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="absolute top-10 -left-32 w-80 h-80 bg-brand-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-32 w-80 h-80 bg-accent-200/30 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* متن */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-5 text-sm font-semibold text-coffee-800 bg-coffee-100 rounded-full"
            >
              <Coffee size={16} className="text-coffee-600" />
              یک فنجان قهوه، یک سایت حرفه‌ای
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold text-coffee-900 leading-[1.25] mb-5"
            >
              ایده‌ات را با
              <span className="text-brand-600"> Coffee Code </span>
              به واقعیت تبدیل کن
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base md:text-lg text-coffee-600 leading-relaxed mb-7 max-w-xl"
            >
              ما در Coffee Code طراحی سایت، وردپرس، برنامه‌نویسی و سئو را با
              طعم خلاقیت و دقت فنی انجام می‌دهیم.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-6"
            >
              <Button to="/contact" variant="primary">
                مشاوره رایگان
                <ArrowLeft size={18} />
              </Button>
              <Button to="/portfolio" variant="secondary">
                نمونه‌کارها
              </Button>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-coffee-600"
            >
              {['طراحی واکنش‌گرا', 'سئو پایه رایگان', 'پشتیبانی واقعی'].map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 size={16} className="text-accent-500" />
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* کارت کد با انیمیشن تایپ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-white rounded-3xl shadow-card p-6 md:p-8 border border-coffee-100 min-h-[320px]">
              {/* هدر پنجره مک */}
              <div className="flex items-center gap-1.5 mb-4">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
                <span className="mr-auto text-xs text-coffee-400 font-mono">coffee-code.js</span>
              </div>

              {/* کدها */}
              <pre className="font-mono text-xs md:text-sm leading-relaxed overflow-x-auto text-right" dir="ltr">
                <code>
                  {renderHighlightedCode(typedCode)}
                  {/* کرسر چشمک‌زن */}
                  {!isDone && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="inline-block w-[8px] h-[15px] bg-brand-600 ml-1 translate-y-[2px]"
                    />
                  )}
                </code>
              </pre>

              {/* فوتر کارت */}
              <div className="mt-4 flex items-center justify-between p-3 bg-coffee-50 rounded-xl">
                <div className="flex items-center gap-2 text-sm font-semibold text-coffee-800">
                  <Code2 size={18} className="text-brand-600" />
                  کد تمیز، سایت سریع
                </div>
                <span className="text-xs text-accent-600 font-bold">۱۰۰/۱۰۰</span>
              </div>
            </div>

            {/* المان شناور */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-4 bg-coffee-700 text-white rounded-2xl px-4 py-3 shadow-card hidden md:block"
            >
              <div className="text-xl font-bold">☕</div>
              <div className="text-[10px] mt-0.5">قهوه مهمون ما</div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}