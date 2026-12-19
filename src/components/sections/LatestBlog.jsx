import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { getBlogPosts } from '../../data/adminBlogStore';

export default function LatestBlog() {
  const [latestPosts, setLatestPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getBlogPosts();
        // فیلتر کردن پیش‌نویس‌ها و گرفتن ۳ مقاله آخر
        const published = Array.isArray(data) ? data.filter(p => p.isPublished !== false) : [];
        setLatestPosts(published.slice(0, 3));
      } catch (error) {
        console.error("Error loading latest blog:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <section className="py-16 md:py-24 bg-coffee-50">
        <Container>
          <div className="text-center py-10 text-coffee-500">در حال بارگذاری مقالات...</div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24 bg-coffee-50">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionTitle
            badge="آخرین مقالات"
            title="تازه‌ترین نکته‌های دنیای وب"
            subtitle="مقالاتی درباره سئو، وردپرس، طراحی و برنامه‌نویسی؛ با زبان ساده و تجربه واقعی."
          />
          <Button to="/blog" variant="secondary" className="shrink-0 self-start md:self-auto">
            همه مقالات
            <ArrowLeft size={18} />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group bg-white rounded-xl2 overflow-hidden border border-coffee-100 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-40 overflow-hidden bg-coffee-100">
                {post.image ? (
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="w-full h-full bg-coffee-200" />
                )}
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-brand-600">
                  {post.categoryLabel}
                </span>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-coffee-900 mb-2 leading-snug group-hover:text-brand-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-coffee-600 leading-relaxed mb-4 flex-1 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-coffee-500 pt-4 border-t border-coffee-100">
                  <span className="flex items-center gap-1">
                    <Calendar size={13} /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={13} /> {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}