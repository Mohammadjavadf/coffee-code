import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';

// Layout ها
import Layout from './components/layout/Layout';
import AdminLayout from './components/admin/AdminLayout';
import ProtectedRoute from './components/admin/ProtectedRoute';
import ScrollToTop from './components/ui/ScrollToTop';
import SubServiceDetail from './pages/SubServiceDetail';

// هوک ثبت بازدید
import { useVisitTracker } from './hooks/useVisitTracker';

// صفحات را به صورت Lazy ایمپورت کنید
const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const PortfolioDetail = lazy(() => import('./pages/PortfolioDetail'));
const About = lazy(() => import('./pages/About'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Contact = lazy(() => import('./pages/Contact'));
const FAQ = lazy(() => import('./pages/FAQ'));
const NotFound = lazy(() => import('./pages/NotFound'));
const ToolPage = lazy(() => import('./pages/ToolPage'));
const Login = lazy(() => import('./pages/Login'));

// صفحات داشبورد
const AdminOverview = lazy(() => import('./pages/admin/AdminOverview'));
const AdminBlogList = lazy(() => import('./pages/admin/AdminBlogList'));
const AdminBlogForm = lazy(() => import('./pages/admin/AdminBlogForm'));
const AdminPortfolioList = lazy(() => import('./pages/admin/AdminPortfolioList'));
const AdminPortfolioForm = lazy(() => import('./pages/admin/AdminPortfolioForm'));
const AdminMessages = lazy(() => import('./pages/admin/AdminMessages'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminCategories = lazy(() => import('./pages/admin/AdminCategories'));
const AdminTools = lazy(() => import('./pages/admin/AdminTools'));
const AdminAddTool = lazy(() => import('./pages/admin/AdminAddTool'));
const AdminEditTool = lazy(() => import('./pages/admin/AdminEditTool'));
const AdminProfile = lazy(() => import('./pages/admin/AdminProfile'));
const AdminNotFound = lazy(() => import('./pages/admin/AdminNotFound'));

// کامپوننت لودینگ
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-coffee-50 text-coffee-600">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 border-4 border-coffee-200 border-t-brand-600 rounded-full animate-spin"></div>
      <span>در حال بارگذاری...</span>
    </div>
  </div>
);

// کامپوننت داخلی که داخل Router قرار دارد (برای استفاده از useLocation)
function AppContent() {
  useVisitTracker(); // ✅ داخل BrowserRouter است، خطا نمی‌دهد

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* ==================== مسیرهای سایت اصلی ==================== */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:slug" element={<PortfolioDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/tools/:category/:toolId" element={<ToolPage />} />
          <Route path="/services/:serviceId/:subServiceId" element={<SubServiceDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* ==================== مسیرهای داشبورد ==================== */}
        
        {/* صفحه ورود (خارج از بخش محافظت‌شده) */}
        <Route path="/login" element={<Login />} />
        
        {/* مسیرهای محافظت‌شده (فقط با لاگین قابل دسترسی است) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="blog" element={<AdminBlogList />} />
            <Route path="blog/new" element={<AdminBlogForm />} />
            <Route path="blog/edit/:slug" element={<AdminBlogForm />} />
            <Route path="portfolio" element={<AdminPortfolioList />} />
            <Route path="portfolio/new" element={<AdminPortfolioForm />} />
            <Route path="portfolio/edit/:id" element={<AdminPortfolioForm />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="tools" element={<AdminTools />} />
            <Route path="tools/new" element={<AdminAddTool />} />
            <Route path="tools/edit/:categoryId/:toolId" element={<AdminEditTool />} />
            <Route path="profile" element={<AdminProfile />} />
            <Route path="*" element={<AdminNotFound />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  );
}