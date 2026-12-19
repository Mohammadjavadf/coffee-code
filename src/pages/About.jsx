import { ArrowLeft, Coffee, Quote, Code2, Search, Server } from 'lucide-react';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import SectionTitle from '../components/ui/SectionTitle';
import SEO from '../components/ui/SEO';

// داده‌های تیم (به‌روزرسانی‌شده)
const team = [
  {
    name: 'محمدجواد فرج پور',
    role: 'برنامه‌نویس فرانت‌اند و کارشناس سئو',
    bio: 'متخصص React و طراحی رابط کاربری. عاشق کد تمیز، انیمیشن‌های نرم و بهینه‌سازی برای موتورهای جستجو.',
    initial: 'م',
    color: 'brand',
    icon: Code2,
  },
  {
    name: 'امیرمحمد معصومی',
    role: 'برنامه‌نویس بک‌اند و کارشناس سئو',
    bio: 'متخصص PHP و MySQL. با معماری امن، سرعت بالا و سئوی تکنیکال، زیرساخت سایت‌ها را می‌سازد.',
    initial: 'ا',
    color: 'coffee',
    icon: Server,
  },
];

// آمار واقعی
const aboutStats = [
  { value: '۸+', label: 'پروژه موفق', icon: Code2 },
  { value: '۵+', label: 'سال تجربه', icon: Search },
  { value: '۲', label: 'عضو تیم', icon: Coffee },
  { value: '۱۴۰۱', label: 'سال شروع', icon: Coffee },
];

// تایم‌لاین (بر اساس تاریخ واقعی)
const milestones = [
  { year: '۱۴۰۱', title: 'شروع ماجرا', desc: 'با یک لپ‌تاپ و دو فنجان قهوه، Coffee Code را پایه‌گذاری کردیم.' },
  { year: '۱۴۰۲', title: 'اولین پروژه‌ها', desc: 'اولین سایت‌های وردپرسی و اختصاصی را برای مشتریان تحویل دادیم.' },
  { year: '۱۴۰۳', title: 'تمرکز بر سئو', desc: 'خدمات سئو را به صورت تخصصی به مجموعه اضافه کردیم.' },
  { year: '۱۴۰۴', title: 'رشد و توسعه', desc: 'با ۸ پروژه موفق، مسیر را با قدرت ادامه می‌دهیم.' },
];

// ارزش‌ها (بدون تغییر، اما با متن‌های بهتر)
const values = [
  { icon: Coffee, title: 'صداقت و شفافیت', description: 'قیمت‌ها شفاف است، گزارش‌ها دقیق و وعده‌ها واقعی. هیچ چیز پنهانی وجود ندارد.', color: 'coffee' },
  { icon: Search, title: 'تمرکز بر نتیجه', description: 'ما فقط سایت تحویل نمی‌دهیم؛ به دنبال رشد واقعی کسب‌وکارت هستیم.', color: 'accent' },
  { icon: Code2, title: 'کد تمیز و امن', description: 'زیرساخت سایت‌ها را با استانداردهای امنیتی و کد تمیز می‌سازیم تا سال‌ها دوام بیاورند.', color: 'brand' },
  { icon: Coffee, title: 'پشتیبانی واقعی', description: 'رابطه ما با تحویل پروژه تمام نمی‌شود. تا وقتی سایتت زنده است، کنارت هستیم.', color: 'coffee' },
];

const aboutColors = {
  brand: { bg: 'bg-brand-50', text: 'text-brand-600' },
  coffee: { bg: 'bg-coffee-100', text: 'text-coffee-700' },
  accent: { bg: 'bg-accent-50', text: 'text-accent-600' },
};

export default function About() {
  return (
    <div className="bg-white">
      <SEO 
        title="درباره ما"
        description="آشنایی با تیم دو نفره Coffee Code؛ محمدجواد فرج پور و امیرمحمد معصومی. از سال ۱۴۰۱ در کنار هم هستیم تا سایت‌های حرفه‌ای و سئوپسند بسازیم."
        path="/about"
      />
      
      {/* هدر صفحه */}
      <section className="relative overflow-hidden bg-gradient-to-b from-coffee-50 to-white py-16 md:py-20">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #1C1917 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <Container className="relative">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 mb-5 text-sm font-semibold text-coffee-800 bg-coffee-100 rounded-full">
                <Coffee size={16} className="text-coffee-600" />
                درباره Coffee Code
              </span>
              <h1 className="text-3xl md:text-5xl font-bold text-coffee-900 leading-tight mb-5">
                ما یک تیم دو نفره با
                <span className="text-brand-600"> تخصص مکمل</span>
                هستیم
              </h1>
              <p className="text-base md:text-lg text-coffee-600 leading-relaxed mb-6">
                Coffee Code از یک باور ساده شروع شد: هر کسب‌وکاری، هر چقدر هم کوچک،
                لایق یک حضور دیجیتال حرفه‌ای است. ما دو نفریم، اما با تخصص‌های مکمل
                (فرانت‌اند، بک‌اند و سئو) در کنار هم، تمام نیازهای دیجیتال شما را پوشش می‌دهیم.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button to="/contact" variant="primary">با ما صحبت کن <ArrowLeft size={18} /></Button>
                <Button to="/portfolio" variant="secondary">نمونه‌کارها</Button>
              </div>
            </div>

            {/* کارت نقل‌قول */}
            <div className="relative">
              <div className="bg-white rounded-xl2 p-8 border border-coffee-100 shadow-card">
                <Quote size={40} className="text-coffee-200 mb-4" />
                <p className="text-lg text-coffee-800 leading-relaxed font-medium mb-6">
                  «ما به جای ساختن سایت، تجربه می‌سازیم. هر پروژه برای ما یک فنجان
                  قهوه تازه است که باید با دقت دم شود.»
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-coffee-100">
                  <div className="w-12 h-12 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold">م</div>
                  <div>
                    <div className="font-bold text-coffee-900 text-sm">محمدجواد فرج پور</div>
                    <div className="text-xs text-coffee-500">بنیان‌گذار و برنامه‌نویس فرانت‌اند</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-coffee-700 text-white rounded-2xl px-4 py-3 shadow-card hidden md:block">
                <div className="text-xl font-bold">☕</div>
                <div className="text-[10px] mt-0.5">از ۱۴۰۱</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* آمار */}
      <section className="py-14 md:py-16 bg-coffee-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <Container className="relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {aboutStats.map((stat, i) => (
              <div key={i} className="text-center">
                <stat.icon size={28} className="mx-auto mb-3 text-brand-400" />
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-coffee-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* داستان ما */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle badge="داستان ما" title="از یک فنجان قهوه شروع شد" subtitle="" />
              <div className="space-y-4 text-coffee-600 leading-relaxed">
                <p>
                  سال ۱۴۰۱، دو دوست با یک لپ‌تاپ و دو فنجان قهوه نشستند و تصمیم گرفتند
                  کاری متفاوت شروع کنند. آن‌ها باور داشتند بسیاری از کسب‌وکارهای کوچک،
                  به دلیل نداشتن حضور دیجیتال مناسب، فرصت‌های بزرگی را از دست می‌دهند.
                </p>
                <p>
                  Coffee Code از همان روز متولد شد؛ با این هدف که طراحی سایت،
                  وردپرس، برنامه‌نویسی و سئو را برای همه در دسترس، شفاف و باکیفیت کند.
                  ما به سرعت رشد کردیم، اما آن باور اولیه تغییر نکرد: هر پروژه،
                  مثل یک فنجان قهوه تازه، باید با دقت و عشق دم شود.
                </p>
                <p>
                  امروز با ۸ پروژه موفق، همچنان با همان اشتیاق روز اول کار می‌کنیم.
                  و این تازه شروع ماجراست.
                </p>
              </div>
            </div>

            {/* تایم‌لاین */}
            <div className="relative">
              <div className="absolute right-4 top-0 bottom-0 w-px bg-coffee-200" />
              <div className="space-y-6">
                {milestones.map((m, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="relative pr-12">
                    <div className="absolute right-0 top-1 w-8 h-8 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs font-bold shadow-soft">
                      {m.year.slice(-2)}
                    </div>
                    <div className="bg-coffee-50 rounded-xl p-4 border border-coffee-100">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-brand-600">{m.year}</span>
                        <span className="font-bold text-coffee-900 text-sm">{m.title}</span>
                      </div>
                      <p className="text-xs text-coffee-600 leading-relaxed">{m.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ارزش‌ها */}
      <section className="py-16 md:py-24 bg-coffee-50">
        <Container>
          <div className="section-header">
            <SectionTitle badge="ارزش‌های ما" title="چیزهایی که به آن‌ها پایبندیم" subtitle="این ارزش‌ها فقط شعار نیستند؛ راهنمای هر تصمیم و هر پروژه ما هستند." center />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const c = aboutColors[v.color];
              return (
                <div key={v.title} className="bg-white rounded-xl2 p-6 border border-coffee-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                  <div className={`w-14 h-14 flex items-center justify-center rounded-2xl ${c.bg} ${c.text} mb-5`}>
                    <v.icon size={26} />
                  </div>
                  <h3 className="font-bold text-coffee-900 mb-2">{v.title}</h3>
                  <p className="text-sm text-coffee-600 leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* تیم (با اطلاعات جدید) */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <div className="section-header">
            <SectionTitle badge="تیم ما" title="آدم‌هایی که قهوه را دم می‌کنند" subtitle="تیمی کوچک اما متخصص، که هر کدام مسئول یک بخش از مسیر رشد شما هستند." center />
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {team.map((member) => {
              const c = aboutColors[member.color];
              return (
                <div key={member.name} className="group bg-white rounded-xl2 p-8 border border-coffee-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 text-center">
                  <div className={`w-20 h-20 mx-auto rounded-full ${c.bg} ${c.text} flex items-center justify-center text-2xl font-bold mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {member.initial}
                  </div>
                  <h3 className="font-bold text-coffee-900 mb-1">{member.name}</h3>
                  <div className={`text-sm font-semibold ${c.text} mb-3`}>{member.role}</div>
                  <p className="text-sm text-coffee-600 leading-relaxed">{member.bio}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA پایانی */}
      <section className="py-16 md:py-20 bg-coffee-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        <Container className="relative text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">بیا با هم یک قهوه بخوریم</h2>
          <p className="text-coffee-200 mb-8 max-w-xl mx-auto">اگر به دنبال تیمی هستی که پروژه‌ات را جدی بگیرد، همین حالا با ما تماس بگیر.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button to="/contact" variant="primary" size="lg">تماس با ما <ArrowLeft size={18} /></Button>
            <Button to="/services" variant="secondary" size="lg">خدمات ما</Button>
          </div>
        </Container>
      </section>
    </div>
  );
}