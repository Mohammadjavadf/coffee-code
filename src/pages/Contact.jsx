import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Coffee, MessageCircle } from 'lucide-react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import SEO from '../components/ui/SEO';

const contactInfo = [
  { icon: Phone, label: 'تلفن', value: '۰۲۱ - ۱۲۳۴ ۵۶۷۸', dir: 'ltr' },
  { icon: Mail, label: 'ایمیل', value: 'hello@coffeecode.ir', dir: 'ltr' },
  { icon: MapPin, label: 'آدرس', value: 'تهران، خیابان ولیعصر، پلاک ۱۲۳' },
  { icon: Clock, label: 'ساعات کاری', value: 'شنبه تا پنجشنبه، ۹ تا ۱۸' },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    // شبیه‌سازی ارسال
    await new Promise((r) => setTimeout(r, 800));
    console.log('فرم ارسال شد:', data);
    setSubmitted(true);
    reset();
  };

  return (
    <div className="bg-white">
      <SEO 
  title="تماس با ما"
  description="برای مشاوره رایگان طراحی سایت و سئو با Coffee Code تماس بگیرید. فرم تماس، تلفن و آدرس ما."
  path="/contact"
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
            تماس با Coffee Code
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-coffee-900 leading-tight mb-5 max-w-3xl mx-auto">
            بیا یک
            <span className="text-brand-600"> قهوه </span>
            با هم بخوریم
          </h1>
          <p className="text-base md:text-lg text-coffee-600 leading-relaxed max-w-2xl mx-auto">
            سؤالی داری یا می‌خواهی پروژه‌ات را شروع کنیم؟ فرم را پر کن یا از راه‌های
            زیر با ما در تماس باش. معمولاً در کمتر از ۲۴ ساعت پاسخ می‌دهیم.
          </p>
        </Container>
      </section>

      {/* محتوا */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid lg:grid-cols-5 gap-10">
            {/* فرم */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-xl2 p-6 md:p-8 border border-coffee-100 shadow-card">
                <h2 className="text-xl font-bold text-coffee-900 mb-1">فرم مشاوره رایگان</h2>
                <p className="text-sm text-coffee-500 mb-6">فرم را پر کن، در اولین فرصت تماس می‌گیریم.</p>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto rounded-full bg-accent-50 text-accent-600 flex items-center justify-center mb-4">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-coffee-900 mb-2">پیام شما ارسال شد!</h3>
                    <p className="text-sm text-coffee-600 mb-6">
                      ممنون که با ما تماس گرفتی. به‌زودی با تو در ارتباط خواهیم بود. ☕
                    </p>
                    <Button variant="secondary" onClick={() => setSubmitted(false)}>
                      ارسال پیام جدید
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-coffee-800 mb-1.5">نام و نام خانوادگی *</label>
                        <input
                          type="text"
                          {...register('name', { required: 'نام الزامی است', minLength: { value: 3, message: 'حداقل ۳ حرف' } })}
                          className={`w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 transition-colors ${
                            errors.name ? 'border-red-300 focus:ring-red-200' : 'border-coffee-200 focus:ring-brand-200 focus:border-brand-400'
                          }`}
                          placeholder="مثلاً علی رضایی"
                        />
                        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-coffee-800 mb-1.5">شماره تماس *</label>
                        <input
                          type="tel"
                          dir="ltr"
                          {...register('phone', {
                            required: 'شماره تماس الزامی است',
                            pattern: { value: /^09\d{9}$/, message: 'شماره معتبر (۰۹xxxxxxxxx)' },
                          })}
                          className={`w-full px-4 py-3 rounded-xl border bg-white text-sm text-left focus:outline-none focus:ring-2 transition-colors ${
                            errors.phone ? 'border-red-300 focus:ring-red-200' : 'border-coffee-200 focus:ring-brand-200 focus:border-brand-400'
                          }`}
                          placeholder="09123456789"
                        />
                        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-coffee-800 mb-1.5">ایمیل</label>
                      <input
                        type="email"
                        dir="ltr"
                        {...register('email', {
                          pattern: { value: /^\S+@\S+\.\S+$/, message: 'ایمیل معتبر نیست' },
                        })}
                        className={`w-full px-4 py-3 rounded-xl border bg-white text-sm text-left focus:outline-none focus:ring-2 transition-colors ${
                          errors.email ? 'border-red-300 focus:ring-red-200' : 'border-coffee-200 focus:ring-brand-200 focus:border-brand-400'
                        }`}
                        placeholder="you@example.com"
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-coffee-800 mb-1.5">موضوع *</label>
                      <select
                        {...register('subject', { required: 'موضوع را انتخاب کن' })}
                        className={`w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 transition-colors ${
                          errors.subject ? 'border-red-300 focus:ring-red-200' : 'border-coffee-200 focus:ring-brand-200 focus:border-brand-400'
                        }`}
                      >
                        <option value="">انتخاب کن...</option>
                        <option value="design">طراحی سایت</option>
                        <option value="wordpress">طراحی با وردپرس</option>
                        <option value="code">برنامه‌نویسی</option>
                        <option value="seo">سئو</option>
                        <option value="other">سایر</option>
                      </select>
                      {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-coffee-800 mb-1.5">توضیحات پروژه *</label>
                      <textarea
                        rows={5}
                        {...register('message', {
                          required: 'توضیحات الزامی است',
                          minLength: { value: 20, message: 'حداقل ۲۰ حرف بنویس' },
                        })}
                        className={`w-full px-4 py-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2 transition-colors resize-none ${
                          errors.message ? 'border-red-300 focus:ring-red-200' : 'border-coffee-200 focus:ring-brand-200 focus:border-brand-400'
                        }`}
                        placeholder="درباره پروژه، اهداف و نیازهایت بنویس..."
                      />
                      {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
                    </div>

                    <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? 'در حال ارسال...' : (
                        <>
                          <Send size={18} />
                          ارسال درخواست
                        </>
                      )}
                    </Button>
                    <p className="text-xs text-coffee-400 text-center">
                      با ارسال این فرم، با سیاست حفظ حریم خصوصی ما موافقت می‌کنی.
                    </p>
                  </form>
                )}
              </div>
            </div>

            {/* اطلاعات تماس */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-coffee-900 rounded-xl2 p-6 text-white">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <MessageCircle size={18} className="text-brand-400" />
                  راه‌های ارتباطی
                </h3>
                <ul className="space-y-4">
                  {contactInfo.map((info) => (
                    <li key={info.label} className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                        <info.icon size={16} className="text-brand-300" />
                      </div>
                      <div>
                        <div className="text-xs text-coffee-400">{info.label}</div>
                        <div className="text-sm font-medium" dir={info.dir || 'rtl'}>{info.value}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-brand-50 to-accent-50 rounded-xl2 p-6 border border-brand-100">
                <div className="text-3xl mb-2">☕</div>
                <h3 className="font-bold text-coffee-900 mb-1">مشاوره رایگان</h3>
                <p className="text-sm text-coffee-600 leading-relaxed">
                  اولین جلسه مشاوره کاملاً رایگان است. درباره ایده‌ات صحبت می‌کنیم و
                  بهترین مسیر را پیشنهاد می‌دهیم.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}