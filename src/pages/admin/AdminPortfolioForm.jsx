import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Save,
  Image as ImageIcon,
  Upload,
  Link as LinkIcon,
  ListOrdered,
  Star,
} from "lucide-react";

import {
  getPortfolioItems,
  savePortfolioItem,
} from "../../data/adminPortfolioStore";
import { getCategories } from "../../data/adminCategoryStore";
import Button from "../../components/ui/Button";
import CustomEditor from "../../components/admin/CustomEditor";

const defaultProcess = [
  { step: "۰۱", title: "", desc: "" },
  { step: "۰۲", title: "", desc: "" },
  { step: "۰۳", title: "", desc: "" },
  { step: "۰۴", title: "", desc: "" },
];

export default function AdminPortfolioForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    category: "design",
    categoryLabel: "طراحی سایت",
    description: "",
    fullDescription: "",
    result: "",
    year: "۱۴۰۳",
    image: "",
    imageAlt: "",
    url: "",
    client: "",
    duration: "",
    tags: "",
    services: "",
    process: defaultProcess,
    isFeatured: false, // فیلد جدید
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const cats = await getCategories();
        setCategories(Array.isArray(cats) ? cats : []);

        if (isEdit) {
          const items = await getPortfolioItems();
          const item = Array.isArray(items)
            ? items.find((p) => p.id == id)
            : null;
          if (item) {
            setFormData({
              title: item.title || "",
              slug: item.slug || "",
              category: item.category || "design",
              categoryLabel: item.categoryLabel || "طراحی سایت",
              description: item.description || "",
              fullDescription: item.fullDescription || "",
              result: item.result || "",
              year: item.year || "۱۴۰۳",
              image: item.image || "",
              imageAlt: item.imageAlt || "",
              url: item.url || "",
              client: item.client || "",
              duration: item.duration || "",
              tags: Array.isArray(item.tags) ? item.tags.join(", ") : "",
              services: Array.isArray(item.services)
                ? item.services.join(", ")
                : "",
              process:
                Array.isArray(item.process) && item.process.length > 0
                  ? item.process
                  : defaultProcess,
              isFeatured: item.isFeatured === 1 || item.isFeatured === true, // خواندن وضعیت ویژه
            });
          }
        } else if (cats && cats.length > 0) {
          setFormData((prev) => ({
            ...prev,
            category: cats[0].key,
            categoryLabel: cats[0].label,
          }));
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "category") {
      const cat = categories.find((c) => c.key === value);
      if (cat) setFormData((prev) => ({ ...prev, categoryLabel: cat.label }));
    }

    if (name === "title" && !isEdit) {
      const generatedSlug = value
        .trim()
        .replace(/[^\w\u0600-\u06FF\s-]/g, "")
        .replace(/\s+/g, "-")
        .toLowerCase();
      setFormData((prev) => ({ ...prev, slug: generatedSlug }));
    }
  };

  const handleProcessChange = (index, field, value) => {
    const newProcess = [...formData.process];
    newProcess[index][field] = value;
    setFormData((prev) => ({ ...prev, process: newProcess }));
  };
// تابع فشرده‌سازی و تغییر اندازه عکس
const compressImage = (file, maxWidth = 1200, quality = 0.7) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // تغییر اندازه اگر عرض بیشتر از حد مجاز باشد
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // تبدیل به Blob با کیفیت مشخص
        canvas.toBlob(
          (blob) => {
            const compressedFile = new File([blob], file.name, {
              type: 'image/jpeg',
              lastModified: Date.now(),
            });
            resolve(compressedFile);
          },
          'image/jpeg',
          quality
        );
      };
    };
  });
};
const handleImageUpload = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  // فشرده‌سازی عکس قبل از آپلود
  const compressedFile = await compressImage(file, 1200, 0.7);

  const formData = new FormData();
  formData.append('image', compressedFile); // ارسال فایل فشرده شده

  try {
    const response = await fetch('/api/upload_image.php', {
      method: 'POST',
      body: formData
    });
    const result = await response.json();
    if (result.success) {
      setFormData(prev => ({ ...prev, image: result.path }));
    }
  } catch (error) {
    alert('خطا در آپلود: ' + error.message);
  }
  
  e.target.value = '';
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.slug) {
      alert("لطفاً عنوان، اسلاگ و توضیحات کوتاه پروژه را وارد کنید.");
      return;
    }

    const dataToSave = {
      ...formData,
      id: isEdit ? id : undefined,
      tags: formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      services: formData.services
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    await savePortfolioItem(dataToSave);
    navigate("/admin/portfolio");
  };

  if (loading)
    return (
      <div className="p-10 text-center text-gray-500">در حال بارگذاری...</div>
    );

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/admin/portfolio")}
            className="p-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <ArrowRight size={18} className="text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              {isEdit ? "ویرایش پروژه" : "پروژه جدید"}
            </h1>
            <p className="text-sm text-gray-500">اطلاعات پروژه را وارد کنید.</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate("/admin/portfolio")}
          >
            انصراف
          </Button>
          <Button onClick={handleSubmit} variant="primary">
            <Save size={18} /> {isEdit ? "ذخیره تغییرات" : "انتشار پروژه"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                عنوان پروژه *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 text-lg font-medium"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <LinkIcon size={16} /> اسلاگ (آدرس URL) *
              </label>
              <div className="flex items-center">
                <span
                  className="bg-gray-100 border border-l-0 border-gray-200 px-3 py-3 rounded-r-lg text-gray-500 text-sm"
                  dir="ltr"
                >
                  coffeecode.ir/portfolio/
                </span>
                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  dir="ltr"
                  className="w-full px-4 py-3 rounded-l-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-left"
                  placeholder="coffee-shop-design"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                توضیحات کوتاه *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                توضیحات کامل پروژه
              </label>
              <CustomEditor
                value={formData.fullDescription}
                onChange={(content) =>
                  setFormData((prev) => ({ ...prev, fullDescription: content }))
                }
              />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">
            <h3 className="font-bold text-gray-900 mb-2">جزئیات تکمیلی</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  نام کارفرما
                </label>
                <input
                  type="text"
                  name="client"
                  value={formData.client}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  مدت زمان اجرا
                </label>
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                تگ‌ها (با کاما)
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                خدمات (با کاما)
              </label>
              <input
                type="text"
                name="services"
                value={formData.services}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm"
              />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">
            <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
              <ListOrdered size={18} className="text-brand-600" /> فرآیند اجرای
              پروژه
            </h3>
            <div className="space-y-4">
              {formData.process.map((step, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start p-3 bg-gray-50 rounded-lg border border-gray-100"
                >
                  <div className="md:col-span-3">
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1">
                      عنوان مرحله {index + 1}
                    </label>
                    <input
                      type="text"
                      value={step.title}
                      onChange={(e) =>
                        handleProcessChange(index, "title", e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
                    />
                  </div>
                  <div className="md:col-span-9">
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1">
                      توضیحات
                    </label>
                    <input
                      type="text"
                      value={step.desc}
                      onChange={(e) =>
                        handleProcessChange(index, "desc", e.target.value)
                      }
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <ImageIcon size={18} className="text-brand-600" /> تصویر پروژه
            </h3>
<div className="mb-4">
  {formData.image ? (
    <div className="relative rounded-lg overflow-hidden border border-gray-200 group aspect-video">
      <img 
        src={formData.image.startsWith('http') || formData.image.startsWith('data:') ? formData.image : `/${formData.image}`} 
        alt={formData.imageAlt || 'پیش‌نمایش'} 
        className="w-full h-full object-cover" 
      />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <button onClick={() => setFormData(prev => ({ ...prev, image: '' }))} className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-sm font-semibold">حذف عکس</button>
      </div>
    </div>
  ) : (
    <div className="border-2 border-dashed border-gray-300 rounded-lg aspect-video flex flex-col items-center justify-center text-gray-400 bg-gray-50">
      <ImageIcon size={32} className="mb-2 opacity-50" />
      <span className="text-sm">عکسی انتخاب نشده</span>
    </div>
  )}
</div>
            <label className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-brand-50 text-brand-700 rounded-lg cursor-pointer hover:bg-brand-100 transition-colors font-medium text-sm border border-brand-100 mb-3">
              <Upload size={16} /> آپلود از سیستم
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs text-gray-400">یا</span>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                dir="ltr"
                className="flex-1 px-3 py-2 text-xs rounded-lg border border-gray-200 text-left"
                placeholder="لینک عکس"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                متن جایگزین تصویر (ALT)
              </label>
              <input
                type="text"
                name="imageAlt"
                value={formData.imageAlt}
                onChange={handleChange}
                className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200"
                placeholder="توضیح عکس..."
              />
            </div>
          </div>

          {/* تنظیمات پروژه */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">
            <h3 className="font-bold text-gray-900 mb-2">تنظیمات پروژه</h3>

            {/* چک‌باکس ویژه */}
            <div className="flex items-center gap-2 p-3 bg-accent-50 border border-accent-100 rounded-lg">
              <input
                type="checkbox"
                id="isFeatured"
                checked={formData.isFeatured}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    isFeatured: e.target.checked,
                  }))
                }
                className="w-4 h-4 accent-accent-600 cursor-pointer"
              />
              <label
                htmlFor="isFeatured"
                className="text-sm font-semibold text-accent-800 cursor-pointer flex items-center gap-1.5"
              >
                <Star
                  size={16}
                  className={formData.isFeatured ? "fill-accent-600" : ""}
                />
                نمایش در صفحه اصلی (ویژه)
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                دسته‌بندی
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm"
              >
                {categories.map((cat) => (
                  <option key={cat.key} value={cat.key}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                نتیجه کلیدی
              </label>
              <input
                type="text"
                name="result"
                value={formData.result}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                سال اجرا
              </label>
              <input
                type="text"
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5 flex items-center gap-1">
                <LinkIcon size={14} /> لینک سایت
              </label>
              <input
                type="text"
                name="url"
                value={formData.url}
                onChange={handleChange}
                dir="ltr"
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-left"
                placeholder="https://example.com"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
