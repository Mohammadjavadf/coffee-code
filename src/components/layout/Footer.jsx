import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Logo from '../ui/Logo';
import { footerLinks } from '../../data/navigation';
import { useSettings } from '../../hooks/useSettings';

const GithubIcon = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
);
const InstagramIcon = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const LinkedinIcon = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { settings } = useSettings();

  return (
    <footer className="bg-coffee-100 text-coffee-800 mt-20 border-t border-coffee-200">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          <div className="lg:col-span-2">
            <div className="mb-4">
              <div className="bg-white rounded-xl px-4 py-2 inline-block shadow-sm">
                <Logo variant="light" size="lg" />
              </div>
            </div>
            <p className="text-sm text-coffee-600 leading-relaxed mb-6 max-w-sm">
              Coffee Code؛ جایی که یک فنجان قهوه به یک سایت حرفه‌ای تبدیل می‌شود.
              ما طراحی سایت، وردپرس، برنامه‌نویسی و سئو را با طعم خلاقیت در اهواز ارائه می‌دهیم.
            </p>
            
            <div className="flex items-center gap-3">
              {settings.instagram && (
                <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-coffee-600 hover:bg-brand-600 hover:text-white transition-colors shadow-sm border border-coffee-200" aria-label="اینستاگرام">
                  <InstagramIcon size={18} />
                </a>
              )}
              {settings.linkedin && (
                <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-coffee-600 hover:bg-brand-600 hover:text-white transition-colors shadow-sm border border-coffee-200" aria-label="لینکدین">
                  <LinkedinIcon size={18} />
                </a>
              )}
              {settings.telegram && (
                <a href={settings.telegram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-coffee-600 hover:bg-brand-600 hover:text-white transition-colors shadow-sm border border-coffee-200" aria-label="تلگرام">
                  <Send size={18} />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-coffee-900 mb-4">خدمات</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-sm text-coffee-600 hover:text-brand-600 transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-coffee-900 mb-4">شرکت</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-sm text-coffee-600 hover:text-brand-600 transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-coffee-900 mb-4">تماس با ما</h4>
            <ul className="space-y-3 text-sm text-coffee-600">
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-brand-600 shrink-0" />
                <span dir="ltr">{settings.phone || '—'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-brand-600 shrink-0" />
                <span dir="ltr">{settings.email || '—'}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-brand-600 shrink-0 mt-0.5" />
                <span>{settings.address || '—'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-coffee-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-coffee-600">برای دریافت نکات سئو و برنامه‌نویسی، در خبرنامه ما عضو شو ☕</p>
            <form className="flex items-center gap-2 w-full md:w-auto" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="ایمیل شما" className="px-4 py-2.5 rounded-lg bg-white border border-coffee-200 text-coffee-900 placeholder-coffee-400 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 w-full md:w-64 shadow-sm" />
              <button type="submit" className="p-2.5 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors shadow-sm" aria-label="عضویت"><Send size={18} /></button>
            </form>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-coffee-200 text-center text-sm text-coffee-500">
          © {currentYear} Coffee Code — تمامی حقوق محفوظ است. ساخته‌شده با ☕ و ❤️ در اهواز
        </div>
      </div>
    </footer>
  );
}