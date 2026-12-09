import { useState } from 'react';
import { ChevronDown, Coffee, ArrowLeft, MessageCircle } from 'lucide-react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import SEO from '../components/ui/SEO';

const faqCategories = [
  {
    title: 'عمومی',
    items: [
      { q: 'Coffee Code چه خدماتی ارائه می‌دهد؟', a: 'ما طراحی سایت اختصاصی، طراحی با وردپرس، برنامه‌نویسی سفارشی و سئو را به صورت تخصصی ارائه می‌دهیم. همه خدمات با تمرکز بر کیفیت، شفافیت و نتیجه انجام می‌شود.' },
      { q: 'چطور می‌توانم با شما همکاری کنم؟', a: 'کافی است از طریق صفحه تماس با ما فرم مشاوره رایگان را پر کنی یا با شماره ما تماس بگیری. در اولین فرصت با تو در ارتباط خواهیم بود.' },
      { q: 'آیا در شهرهای دیگر هم خدمات می‌دهید؟', a: 'بله، ما به صورت دورکاری با مشتریان سراسر ایران همکاری می‌کنیم. جلسات به صورت آنلاین برگزار می‌شود.' },
    ],
  },
  {
    title: 'پروژه و فرآیند',
    items: [
      { q: 'مدت زمان اجرای پروژه چقدر است؟', a: 'بسته به پیچیدگی پروژه، معمولاً بین ۲ تا ۸ هفته. پس از جلسه تحلیل، زمان دقیق اعلام می‌شود.' },
      { q: 'فرآیند کار چگونه است؟', a: 'کشف و تحلیل، طراحی، توسعه، تست و تحویل. در هر مرحله با تو در ارتباط هستیم و بازخورد می‌گیریم.' },
      { q: 'آیا می‌توانم در طول پروژه تغییراتی بدهم؟', a: 'بله، تا حد معقولی تغییرات پذیرفته می‌شود. تغییرات بزرگ ممکن است زمان و هزینه را تحت تأثیر قرار دهد.' },
    ],
  },
  {
    title: 'پشتیبانی و پس از تحویل',
    items: [
      { q: 'آیا پشتیبانی بعد از تحویل دارید؟', a: 'بله، همه پکیج‌ها شامل دوره پشتیبانی هستند. پس از آن می‌توانی پلن پشتیبانی تمدید کنی.' },
      { q: 'اگر سایت مشکل پیدا کند چه کنیم؟', a: 'در طول دوره پشتیبانی، مشکلات را در سریع‌ترین زمان ممکن برطرف می‌کنیم. پشتیبانی از طریق تیکت و تلفن فعال است.' },
      { q: 'آیا آموزش مدیریت سایت می‌دهید؟', a: 'بله، در پایان پروژه آموزش کامل مدیریت سایت (محتوا، محصولات، تنظیمات) ارائه می‌شود.' },
    ],
  },
  {
    title: 'سئو و رشد',
    items: [
      { q: 'چه مدت طول می‌کشد تا نتیجه سئو ببینم؟', a: 'سئو یک فرآیند بلندمدت است. معمولاً اولین نتایج در ۳ تا ۶ ماه دیده می‌شود، اما بسته به رقابت حوزه متفاوت است.' },
      { q: 'آیا تضمین رتبه صفحه اول می‌دهید؟', a: 'هیچ متخصص معتبری نمی‌تواند رتبه را تضمین کند. ما استراتژی مبتنی بر داده اجرا می‌کنیم و گزارش شفاف می‌دهیم.' },
    ],
  },
];

function AccordionItem({ q, a, open, onToggle }) {
  return (
    <div className="bg-white rounded-xl border border-coffee-100 overflow-hidden">
      
      <button
        onClick={onToggle}
        className="w-full px-5 py-4 text-right font-semibold text-coffee-900 flex items-center justify-between gap-3 hover:bg-coffee-50 transition-colors"
      >
        <span className="flex-1">{q}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-brand-600 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-4 text-sm text-coffee-600 leading-relaxed">{a}</div>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openItem, setOpenItem] = useState('0-0');

  return (
    <div className="bg-white">
      <SEO 
  title="سوالات متداول"
  description="پاسخ سوالات پرتکرار درباره خدمات طراحی سایت، وردپرس، سئو و فرآیند همکاری با Coffee Code."
  path="/faq"
/>
      {/* هدر */}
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
            سؤالات متداول
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-coffee-900 leading-tight mb-5 max-w-3xl mx-auto">
            هر آنچه می‌خواهی
            <span className="text-brand-600"> بدانی</span>
          </h1>
          <p className="text-base md:text-lg text-coffee-600 leading-relaxed max-w-2xl mx-auto">
            پاسخ پرتکرارترین سؤالات مشتریان. اگر جوابت را پیدا نکردی، با ما تماس بگیر.
          </p>
        </Container>
      </section>

      {/* سؤالات */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="max-w-3xl mx-auto space-y-10">
            {faqCategories.map((cat, ci) => (
              <div key={cat.title}>
                <h2 className="text-xl font-bold text-coffee-900 mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-5 rounded-full bg-brand-600" />
                  {cat.title}
                </h2>
                <div className="space-y-3">
                  {cat.items.map((item, ii) => {
                    const id = `${ci}-${ii}`;
                    return (
                      <AccordionItem
                        key={id}
                        q={item.q}
                        a={item.a}
                        open={openItem === id}
                        onToggle={() => setOpenItem(openItem === id ? null : id)}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 bg-coffee-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
        <Container className="relative text-center">
          <MessageCircle size={32} className="mx-auto mb-3 text-brand-400" />
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">جوابت را پیدا نکردی؟</h2>
          <p className="text-coffee-200 mb-8 max-w-xl mx-auto">
            با ما تماس بگیر؛ خوشحال می‌شویم کمکت کنیم.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button to="/contact" variant="primary" size="lg">
              تماس با ما
              <ArrowLeft size={18} />
            </Button>
            <Button to="/pricing" variant="secondary" size="lg">
              قیمت‌ها
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}