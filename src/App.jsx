import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layout ها
import Layout from './components/layout/Layout';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedRoute from './components/admin/ProtectedRoute';

// صفحات اصلی سایت
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Portfolio from './pages/Portfolio';
import PortfolioDetail from './pages/PortfolioDetail';
import About from './pages/About';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import NotFound from './pages/NotFound';
import ToolPage from './pages/ToolPage';
import ScrollToTop from './components/ui/ScrollToTop';

// صفحات داشبورد
import Login from './pages/Login';
import AdminOverview from './pages/admin/AdminOverview';
import AdminBlogList from './pages/admin/AdminBlogList';
import AdminBlogForm from './pages/admin/AdminBlogForm';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* ==================== مسیرهای سایت اصلی ==================== */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:id" element={<PortfolioDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/tools/:category/:toolId" element={<ToolPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* ==================== مسیرهای داشبورد ==================== */}
        
        {/* صفحه ورود (خارج از بخش محافظت‌شده) */}
        <Route path="/login" element={<Login />} />
        
        {/* مسیرهای محافظت‌شده (فقط با لاگین قابل دسترسی است) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            {/* صفحه اصلی داشبورد */}
            <Route index element={<AdminOverview />} />
            
            {/* مدیریت مقالات */}
            <Route path="blog" element={<AdminBlogList />} />
            <Route path="blog/new" element={<AdminBlogForm />} />
            <Route path="blog/edit/:slug" element={<AdminBlogForm />} />
            
            {/* مسیرهای بعدی (نمونه‌کارها، پیام‌ها، تنظیمات) در فازهای بعدی اینجا اضافه می‌شوند */}
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}