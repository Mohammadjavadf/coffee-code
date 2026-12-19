import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { 
  Menu, X, Phone, ChevronDown, Wrench,
  Code2, Braces, Key, FileDigit, Search, AlignRight, Hash, Link as LinkIcon, FileText, Type
} from 'lucide-react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import { navLinks } from '../../data/navigation';
import { getTools } from '../../data/adminToolsStore';

// نقشه تبدیل نام رشته‌ای آیکون به کامپوننت
const iconMap = {
  Code2, Braces, Key, FileDigit, Search, AlignRight, Hash, Link: LinkIcon, FileText, Type
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const location = useLocation();

  // خواندن ابزارها از localStorage
  const toolsCategories = getTools();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setIsOpen(false);
      setToolsOpen(false);
    });
    return () => cancelAnimationFrame(id);
  }, [location.pathname]);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // تابع کمکی برای رندر آیکون دسته‌بندی
  const renderCategoryIcon = (iconName, size = 18, className = "") => {
    const IconComponent = iconMap[iconName] || Wrench;
    return <IconComponent size={size} className={className} />;
  };

  // تابع کمکی برای رندر آیکون ابزار
  const renderToolIcon = (iconName, size = 16, className = "") => {
    const IconComponent = iconMap[iconName] || Wrench;
    return <IconComponent size={size} className={className} />;
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled || isOpen ? 'bg-white/95 backdrop-blur-md shadow-soft' : 'bg-transparent'
      }`}
    >
      <nav className="container-custom flex items-center justify-between h-20">
        <div onClick={() => setIsOpen(false)}>
          <Logo />
        </div>

        {/* منوی دسکتاپ */}
        <ul className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => {
            if (link.path === '/tools') {
              return (
                <li key={link.path} className="group relative">
                  <button className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-coffee-700 hover:text-brand-600 hover:bg-coffee-100 transition-colors duration-200">
                    <Wrench size={16} />
                    {link.label}
                    <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                  </button>
                  
                  {/* منوی کشویی */}
                  <div className="absolute top-full right-0 mt-2 w-[600px] bg-white rounded-2xl shadow-card border border-coffee-100 p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                    <div className="grid grid-cols-3 gap-6">
                      {toolsCategories.map((cat) => (
                        <div key={cat.id}>
                          <h4 className="font-bold text-coffee-900 mb-4 flex items-center gap-2 border-b border-coffee-100 pb-2">
                            {renderCategoryIcon(cat.icon, 18, "text-brand-600")}
                            {cat.title}
                          </h4>
                          <ul className="space-y-2">
                            {cat.tools.map((tool) => (
                              <li key={tool.id}>
                                <Link
                                  to={`/tools/${cat.id}/${tool.id}`}
                                  className="flex items-start gap-2 p-2 rounded-lg hover:bg-coffee-50 transition-colors"
                                >
                                  <div>
                                    <div className="text-sm font-semibold text-coffee-800">{tool.title}</div>
                                    <div className="text-[11px] text-coffee-500 leading-tight mt-0.5">{tool.desc}</div>
                                  </div>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
              );
            }
            
            return (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-brand-600 bg-brand-50' : 'text-coffee-700 hover:text-brand-600 hover:bg-coffee-100'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <Button to="/contact" variant="primary" size="sm">
            <Phone size={15} />
            مشاوره رایگان
          </Button>
        </div>

        {/* دکمه منوی موبایل */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-lg text-coffee-900 hover:bg-coffee-100 transition-colors"
          aria-label={isOpen ? 'بستن منو' : 'باز کردن منو'}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* منوی موبایل */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-white border-t border-coffee-100 ${
          isOpen ? 'max-h-[calc(100vh-5rem)] opacity-100 overflow-y-auto' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="container-custom py-4 space-y-1">
          {navLinks.map((link) => {
            if (link.path === '/tools') {
              return (
                <li key={link.path} className="flex flex-col">
                  <button 
                    onClick={() => setToolsOpen(!toolsOpen)}
                    className="flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium text-coffee-700 hover:bg-coffee-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <link.icon size={18} />
                      {link.label}
                    </div>
                    <ChevronDown size={16} className={`transition-transform duration-300 ${toolsOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <div className={`overflow-hidden transition-all duration-300 ${toolsOpen ? 'max-h-[800px] opacity-100 mb-2' : 'max-h-0 opacity-0'}`}>
                    <div className="pr-10 pl-4 space-y-4 py-2 border-r-2 border-brand-100 mr-6">
                      {toolsCategories.map(cat => (
                        <div key={cat.id}>
                          <div className="text-xs font-bold text-coffee-400 mb-2 flex items-center gap-1">
                            {renderCategoryIcon(cat.icon, 14)}
                            {cat.title}
                          </div>
                          <ul className="space-y-1">
                            {cat.tools.map(tool => (
                              <li key={tool.id}>
                                <Link 
                                  to={`/tools/${cat.id}/${tool.id}`}
                                  onClick={() => setIsOpen(false)}
                                  className="flex items-center gap-2 px-3 py-2 text-sm text-coffee-700 hover:text-brand-600 rounded-lg hover:bg-coffee-50"
                                >
                                  {renderToolIcon(tool.icon, 14)}
                                  {tool.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
              );
            }

            return (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive ? 'text-brand-600 bg-brand-50' : 'text-coffee-700 hover:bg-coffee-100'
                    }`
                  }
                >
                  <link.icon size={18} />
                  {link.label}
                </NavLink>
              </li>
            );
          })}
          <li className="pt-2">
            <Button to="/contact" variant="primary" size="md" className="w-full" onClick={() => setIsOpen(false)}>
              <Phone size={16} />
              مشاوره رایگان
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}