import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coffee,
  ExternalLink,
  Lightbulb,
  ListOrdered,
} from "lucide-react";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import SEO from "../components/ui/SEO";
import { getPortfolioItems } from "../data/adminPortfolioStore";

export default function PortfolioDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [allProjects, setAllProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      setLoading(true);
      try {
        const data = await getPortfolioItems();
        const safeData = Array.isArray(data) ? data : [];
        setAllProjects(safeData);
        const found = safeData.find((p) => p.slug === slug);
        setProject(found || null);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [slug]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-coffee-500">
        در حال بارگذاری...
      </div>
    );

  if (!project) {
    return (
      <div className="container-custom section-padding text-center">
        <div className="text-6xl mb-4">☕</div>
        <h1 className="text-2xl font-bold text-coffee-900 mb-4">
          پروژه پیدا نشد
        </h1>
        <Button to="/portfolio" variant="primary">
          بازگشت
        </Button>
      </div>
    );
  }

  const currentIndex = allProjects.findIndex((p) => p.id == project.id);
  const prev = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const next =
    currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  const displayTags = Array.isArray(project.tags) ? project.tags : [];
  const displayServices = Array.isArray(project.services)
    ? project.services
    : [];
  const displayProcess = Array.isArray(project.process)
    ? project.process.filter((p) => p.title)
    : [];

  return (
    <div className="bg-white">
      <SEO
        title={project.title}
        description={project.description}
        path={`/portfolio/${project.id}`}
      />

      {/* هدر با عکس شاخص (طرح جدید) */}
      <section className="relative bg-coffee-50 py-8 md:py-12">
        <Container>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* متن سمت راست */}
            <div>
              <button
                onClick={() => navigate("/portfolio")}
                className="inline-flex items-center gap-1.5 text-coffee-500 hover:text-brand-600 text-sm mb-6 transition-colors"
              >
                <ArrowRight size={16} /> بازگشت به نمونه‌کارها
              </button>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-brand-50 text-brand-600 mb-4">
                {project.categoryLabel || project.category}
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-coffee-900 leading-tight mb-4">
                {project.title}
              </h1>
              <p className="text-base md:text-lg text-coffee-600 leading-relaxed mb-6">
                {project.description}
              </p>

              {displayServices.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {displayServices.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 rounded-md text-xs bg-white text-coffee-700 border border-coffee-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* عکس شاخص سمت چپ (طرح جدید) */}
            <div className="relative">
<div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
  {project.image ? (
<img 
  src={
    project.image 
      ? (project.image.startsWith('http') || project.image.startsWith('data:') 
          ? project.image 
          : `/${project.image}`)
      : ''
  }
  alt={project.imageAlt || project.title} 
  className="w-full h-full object-cover" 
/>
  ) : (
    <div className="w-full h-64 bg-coffee-100 flex items-center justify-center">
      <span className="text-coffee-400">بدون تصویر</span>
    </div>
  )}
</div>
              {/* المان تزئینی */}
              <div className="absolute -bottom-4 -right-4 bg-brand-600 text-white rounded-2xl px-4 py-3 shadow-lg hidden md:block">
                <div className="text-xs font-semibold">
                  {project.categoryLabel}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>



      <section className="py-16 md:py-20">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-coffee-900 mb-6 flex items-center gap-2">
              <span className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <Lightbulb size={20} />
              </span>{" "}
              درباره این پروژه
            </h2>
            <div
              className="text-coffee-700 leading-loose whitespace-pre-wrap mb-12 blog-article"
              dangerouslySetInnerHTML={{
                __html:
                  project.fullDescription || "توضیحات تکمیلی ثبت نشده است.",
              }}
            />

            {displayProcess.length > 0 && (
              <div className="mb-12">
                <h3 className="text-xl font-bold text-coffee-900 mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-accent-50 text-accent-600 flex items-center justify-center">
                    <ListOrdered size={16} />
                  </span>{" "}
                  روند اجرای پروژه
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {displayProcess.map((step, index) => (
                    <div
                      key={index}
                      className="bg-coffee-50 rounded-xl p-5 border border-coffee-100"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-7 h-7 rounded-full bg-brand-600 text-white text-xs font-bold flex items-center justify-center">
                          {step.step}
                        </span>
                        <span className="font-bold text-coffee-900 text-sm">
                          {step.title}
                        </span>
                      </div>
                      <p className="text-xs text-coffee-600 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(displayServices.length > 0 || displayTags.length > 0) && (
              <div className="bg-coffee-50 rounded-xl2 p-6 border border-coffee-100 mb-10">
                {displayServices.length > 0 && (
                  <>
                    <h3 className="font-bold text-coffee-900 mb-4 flex items-center gap-2">
                      <CheckCircle2 size={18} className="text-accent-500" />{" "}
                      خدماتی که ارائه دادیم
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {displayServices.map((s) => (
                        <span
                          key={s}
                          className="px-3 py-1.5 rounded-lg text-sm bg-white text-coffee-700 border border-coffee-200"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </>
                )}
                {displayTags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {displayTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-lg text-xs bg-coffee-100 text-coffee-600"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {project.url && (
              <div className="text-center">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-colors shadow-soft"
                >
                  <ExternalLink size={18} /> مشاهده سایت پروژه
                </a>
              </div>
            )}
          </div>
        </Container>
      </section>

      <section className="py-10 bg-coffee-50 border-y border-coffee-100">
        <Container>
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {prev && (
              <Link
                to={`/portfolio/${prev.slug}`}
                className="group bg-white rounded-xl p-5 border border-coffee-100 hover:border-brand-200 transition-all"
              >
                <span className="flex items-center gap-1 text-xs text-coffee-500 mb-1">
                  <ArrowRight size={13} /> پروژه قبلی
                </span>
                <span className="font-bold text-sm text-coffee-900 group-hover:text-brand-600">
                  {prev.title}
                </span>
              </Link>
            )}
            {next && (
              <Link
                to={`/portfolio/${next.slug}`}
                className="group bg-white rounded-xl p-5 border border-coffee-100 hover:border-brand-200 transition-all sm:text-left"
              >
                <span className="flex items-center gap-1 text-xs text-coffee-500 mb-1 sm:justify-end">
                  پروژه بعدی <ArrowLeft size={13} />
                </span>
                <span className="font-bold text-sm text-coffee-900 group-hover:text-brand-600 block">
                  {next.title}
                </span>
              </Link>
            )}
          </div>
        </Container>
      </section>

      <section className="py-16 bg-coffee-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
        <Container className="relative text-center">
          <Coffee size={32} className="mx-auto mb-3 text-brand-400" />
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            پروژه‌ای مشابه در ذهن داری؟
          </h2>
          <p className="text-coffee-200 mb-6 max-w-lg mx-auto">
            بیا درباره ایده‌ات صحبت کنیم. یک مشاوره رایگان بگیر و مسیر پروژه‌ات
            را با هم بچینیم.
          </p>
          <Button to="/contact" variant="primary" size="lg">
            مشاوره رایگان <ArrowLeft size={18} />
          </Button>
        </Container>
      </section>
    </div>
  );
}
