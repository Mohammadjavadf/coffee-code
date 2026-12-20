
import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import {
  ArrowRight,
  Save,
  Image as ImageIcon,
  Upload,
  Link as LinkIcon,
  Eye,
  EyeOff,
  Star,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';

import {
  getBlogPosts,
  createBlogPost,
  updateBlogPost,
  getAutoSaveDraft,
  saveAutoSaveDraft,
  deleteAutoSaveDraft,
} from '../../data/adminBlogStore';

import { getCategories } from '../../data/adminCategoryStore';

import Button from '../../components/ui/Button';
import CustomEditor from '../../components/admin/CustomEditor';
import SeoAnalyzer from '../../components/admin/SeoAnalyzer';
import DraftRecoveryModal from '../../components/admin/DraftRecoveryModal';
import { useAutoSave } from '../../hooks/useAutoSave';

// دریافت امن اطلاعات کاربر
const getCurrentUser = () => {
  try {
    return JSON.parse(sessionStorage.getItem('current_user') || '{}');
  } catch (error) {
    console.error('Could not read current user:', error);
    return {};
  }
};
function calculateReadTime(html = '') {
  const doc = new DOMParser().parseFromString(html, 'text/html');

  doc.querySelectorAll('script, style').forEach(el => el.remove());

  const text = doc.body.textContent || '';

  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  const minutes = Math.max(1, Math.ceil(words / 200));

  return `${minutes.toLocaleString('fa-IR')} دقیقه`;
}

// تبدیل زمان ذخیره به timestamp
const getTimestamp = (value) => {
  if (!value) return 0;

  const timestamp = new Date(value).getTime();

  return Number.isNaN(timestamp) ? 0 : timestamp;
};

export default function AdminBlogForm() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const isEdit = Boolean(slug);

  // اطلاعات کاربر فعلی
  const currentUser = getCurrentUser();
  const userId = Number(currentUser.id) || 0;

  // کلید ذخیره محلی
  const draftKey = `draft_post_${userId || 'guest'}_${slug || 'new'}`;

  // ==========================================
  // State ها
  // ==========================================

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [categories, setCategories] = useState([]);
  const [postId, setPostId] = useState(0);

  const [draftModal, setDraftModal] = useState(() => {
    try {
      const saved = localStorage.getItem(draftKey);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (
          parsed &&
          (parsed.title?.trim() || parsed.contentHtml?.trim())
        ) {
          return parsed;
        }
      }
    } catch (error) {
      console.error('Error reading local draft:', error);
    }

    return null;
  });
const autoReadTime = calculateReadTime(formData.contentHtml);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'seo',
    categoryLabel: 'سئو',
    excerpt: '',
    image: '',
    imageAlt: '',
    focusKeyword: '',
    readTime: '۵ دقیقه',
    author: 'مدیر Coffee Code',
    color: 'accent',
    contentHtml: '',
    isPublished: true,
    isFeatured: false,
  });

  // ==========================================
  // ذخیره خودکار در سرور
  // ==========================================

  const saveToServer = useCallback(
    async (draft) => {
      if (!userId) {
        throw new Error('اطلاعات کاربر برای ذخیره خودکار در دسترس نیست.');
      }

      return await saveAutoSaveDraft(
        userId,
        postId,
        draft
      );
    },
    [userId, postId]
  );
const calculatedReadingTime = (() => {
  const parser = new DOMParser();

  const doc = parser.parseFromString(
    formData.content || "",
    "text/html"
  );

  const text = doc.body.textContent || "";

  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  return Math.max(1, Math.ceil(words / 200));
})();
  const {
    lastSaved,
    status: autoSaveStatus,
    error: autoSaveError,
    clearDraft,
} = useAutoSave(
  {
    ...formData,
    readingTime: calculatedReadingTime,
  },
  {
    storageKey: draftKey,
    delay: 3000,
    enabled: !loading && userId > 0,
    saveToServer,
    }
  );

  // ==========================================
  // دریافت اطلاعات مقاله و دسته‌بندی‌ها
  // ==========================================

  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      setLoading(true);

      try {
        // دریافت دسته‌بندی‌ها
        const cats = await getCategories();

        if (ignore) return;

        setCategories(Array.isArray(cats) ? cats : []);

        let loadedPost = null;

        // اگر فرم در حالت ویرایش باشد
        if (isEdit) {
          const posts = await getBlogPosts();

          loadedPost = Array.isArray(posts)
            ? posts.find((post) => post.slug === slug)
            : null;

          if (ignore) return;

          if (loadedPost) {
            setPostId(Number(loadedPost.id) || 0);

            setFormData({
              title: loadedPost.title || '',
              slug: loadedPost.slug || '',
              category: loadedPost.category || 'seo',
              categoryLabel: loadedPost.categoryLabel || 'سئو',
              excerpt: loadedPost.excerpt || '',
              image: loadedPost.image || '',
              imageAlt: loadedPost.imageAlt || '',
              focusKeyword: loadedPost.focusKeyword || '',
              readTime: loadedPost.readTime || '۵ دقیقه',
              author: loadedPost.author || 'مدیر',
              color: loadedPost.color || 'accent',
              contentHtml: loadedPost.contentHtml || '',
              isPublished: loadedPost.isPublished !== false,
              isFeatured: Boolean(loadedPost.isFeatured),
            });
          }
        } else if (cats.length > 0) {
          // دسته‌بندی پیش‌فرض مقاله جدید
          setFormData((prev) => ({
            ...prev,
            category: cats[0].key,
            categoryLabel: cats[0].label,
          }));
        }

        // ==========================================
        // دریافت پیش‌نویس ذخیره‌شده در سرور
        // ==========================================

        if (!ignore && userId > 0) {
          const contentId = Number(loadedPost?.id || 0);

          try {
            const serverResult = await getAutoSaveDraft(
              userId,
              contentId
            );

            if (ignore) return;

            const serverDraft = serverResult?.draft;

            if (serverDraft) {
              let localDraft = null;

              try {
                localDraft = JSON.parse(
                  localStorage.getItem(draftKey) || 'null'
                );
              } catch {
                localDraft = null;
              }

              const serverTime = getTimestamp(
                serverDraft.savedAt || serverResult.savedAt
              );

              const localTime = getTimestamp(
                localDraft?.savedAt
              );

              // فقط نسخه جدیدتر نمایش داده می‌شود
              if (!localDraft || serverTime > localTime) {
                setDraftModal({
                  ...serverDraft,
                  savedAt:
                    serverDraft.savedAt ||
                    serverResult.savedAt ||
                    null,
                });
              }
            }
          } catch (draftError) {
            console.error(
              'Could not load server autosave draft:',
              draftError
            );
          }
        }
      } catch (error) {
        console.error('Error loading blog form:', error);
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, [slug, isEdit, userId, draftKey]);

  // ==========================================
  // تغییر اطلاعات فرم
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // تغییر دسته‌بندی
    if (name === 'category') {
      const category = categories.find(
        (item) => item.key === value
      );

      if (category) {
        setFormData((prev) => ({
          ...prev,
          categoryLabel: category.label,
          color:
            value === 'seo'
              ? 'accent'
              : value === 'wordpress'
                ? 'coffee'
                : 'brand',
        }));
      }
    }

    // ساخت خودکار اسلاگ از عنوان مقاله جدید
    if (name === 'title' && !isEdit) {
      const generatedSlug = value
        .trim()
        .replace(/[^\w\u0600-\u06FF\s-]/g, '')
        .replace(/\s+/g, '-')
        .toLowerCase();

      setFormData((prev) => ({
        ...prev,
        slug: generatedSlug,
      }));
    }
  };

  // ==========================================
  // تغییر محتوای ویرایشگر
  // ==========================================

  const handleEditorChange = (content) => {
    setFormData((prev) => ({
      ...prev,
      contentHtml: content,
    }));
  };

  // ==========================================
  // آپلود تصویر شاخص
  // ==========================================

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // فشرده‌سازی تصویر
    const compressImage = (
      originalFile,
      maxWidth = 1200,
      quality = 0.7
    ) => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onerror = () => {
          reject(new Error('خواندن تصویر ناموفق بود.'));
        };

        reader.onload = (event) => {
          const img = new Image();

          img.onerror = () => {
            reject(new Error('بازکردن تصویر ناموفق بود.'));
          };

          img.onload = () => {
            const canvas = document.createElement('canvas');

            let width = img.width;
            let height = img.height;

            if (width > maxWidth) {
              height = Math.round(
                (height * maxWidth) / width
              );

              width = maxWidth;
            }

            canvas.width = width;
            canvas.height = height;

            const context = canvas.getContext('2d');

            if (!context) {
              reject(new Error('ساخت تصویر فشرده ناموفق بود.'));
              return;
            }

            context.drawImage(
              img,
              0,
              0,
              width,
              height
            );

            canvas.toBlob(
              (blob) => {
                if (!blob) {
                  reject(new Error('فشرده‌سازی تصویر ناموفق بود.'));
                  return;
                }

                const compressedFile = new File(
                  [blob],
                  originalFile.name.replace(/\.[^.]+$/, '') + '.jpg',
                  {
                    type: 'image/jpeg',
                    lastModified: Date.now(),
                  }
                );

                resolve(compressedFile);
              },
              'image/jpeg',
              quality
            );
          };

          img.src = event.target.result;
        };

        reader.readAsDataURL(originalFile);
      });
    };

    try {
      const compressedFile = await compressImage(
        file,
        1200,
        0.7
      );

      const formDataUpload = new FormData();

      formDataUpload.append('image', compressedFile);

      const response = await fetch('/api/upload_image.php', {
        method: 'POST',
        body: formDataUpload,
      });

      const text = await response.text();

      let result;

      try {
        result = JSON.parse(text);
      } catch {
        throw new Error('پاسخ سرور هنگام آپلود معتبر نیست.');
      }

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || 'آپلود تصویر ناموفق بود.'
        );
      }

      setFormData((prev) => ({
        ...prev,
        image: result.path,
      }));
    } catch (error) {
      console.error('Image upload error:', error);

      alert(
        'خطا در آپلود تصویر: ' + error.message
      );
    } finally {
      e.target.value = '';
    }
  };

  // ==========================================
  // حذف تصویر شاخص
  // ==========================================

  const handleRemoveImage = () => {
    setFormData((prev) => ({
      ...prev,
      image: '',
    }));
  };

  // ==========================================
  // ذخیره دستی مقاله
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    if (
      !formData.title.trim() ||
      !formData.slug.trim() ||
      !formData.excerpt.trim()
    ) {
      alert(
        'لطفاً عنوان، اسلاگ و خلاصه مقاله را وارد کنید.'
      );

      return;
    }

    if (!userId) {
      alert(
        'اطلاعات کاربر معتبر نیست. لطفاً دوباره وارد پنل شوید.'
      );

      return;
    }

    setSubmitting(true);

    const dataToSave = {
      ...formData,
      readTime: autoReadTime,
      id: postId || undefined,
      content: [
        {
          type: 'html',
          html: formData.contentHtml,
        },
      ],
    };

    try {
      let result;

      if (isEdit) {
        result = await updateBlogPost(
          slug,
          dataToSave
        );
      } else {
        result = await createBlogPost(dataToSave);
      }

      if (!result || result.success !== true) {
        throw new Error(
          result?.error || 'ذخیره مقاله ناموفق بود.'
        );
      }

      // حذف پیش‌نویس سرور پس از ذخیره موفق مقاله
      try {
        await deleteAutoSaveDraft(
          userId,
          postId
        );
      } catch (draftError) {
        console.error(
          'Could not delete server draft:',
          draftError
        );
      }

      // حذف نسخه پشتیبان مرورگر
      clearDraft();

      alert('مقاله با موفقیت ذخیره شد.');

      navigate('/admin/blog');
    } catch (error) {
      console.error('Manual save error:', error);

      alert(
        'خطا در ذخیره مقاله: ' + error.message +
        '\nپیش‌نویس ذخیره‌شده شما حفظ شده است.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ==========================================
  // بازیابی پیش‌نویس
  // ==========================================

  const handleRecoverDraft = () => {
    if (!draftModal) return;

    setFormData((prev) => ({
      ...prev,

      title: draftModal.title || '',
      slug: draftModal.slug || prev.slug,
      excerpt: draftModal.excerpt || '',

      contentHtml: draftModal.contentHtml || '',

      image: draftModal.image || '',
      imageAlt: draftModal.imageAlt || '',

      focusKeyword: draftModal.focusKeyword || '',

      category:
        draftModal.category || prev.category || 'seo',

      categoryLabel:
        draftModal.categoryLabel ||
        prev.categoryLabel ||
        'سئو',

      readTime: draftModal.readTime || '۵ دقیقه',

      author:
        draftModal.author ||
        prev.author ||
        'مدیر',

      color: draftModal.color || prev.color || 'accent',

      isPublished:
        draftModal.isPublished !== undefined
          ? draftModal.isPublished
          : prev.isPublished,

      isFeatured:
        draftModal.isFeatured !== undefined
          ? draftModal.isFeatured
          : prev.isFeatured,
    }));

    setDraftModal(null);
  };

  // ==========================================
  // حذف پیش‌نویس
  // ==========================================

  const handleDiscardDraft = async () => {
    clearDraft();

    setDraftModal(null);

    if (userId > 0) {
      try {
        await deleteAutoSaveDraft(
          userId,
          postId
        );
      } catch (error) {
        console.error(
          'Could not delete server draft:',
          error
        );
      }
    }
  };

  // ==========================================
  // نمایش وضعیت بارگذاری
  // ==========================================

  if (loading) {
    return (
      <div className="p-10 text-center text-gray-500">
        <Loader2
          size={28}
          className="animate-spin mx-auto mb-3"
        />

        در حال بارگذاری اطلاعات مقاله...
      </div>
    );
  }

  // ==========================================
  // وضعیت ذخیره خودکار
  // ==========================================

  const renderAutoSaveStatus = () => {
    if (
      autoSaveStatus === 'saving' ||
      autoSaveStatus === 'pending'
    ) {
      return (
        <div className="flex items-center gap-2 text-xs text-amber-700 bg-amber-50 border border-amber-100 px-3 py-2 rounded-lg">
          <Loader2
            size={14}
            className="animate-spin"
          />

          در حال ذخیره خودکار...
        </div>
      );
    }

    if (autoSaveStatus === 'saved') {
      return (
        <div className="flex items-center gap-2 text-xs text-green-700 bg-green-50 border border-green-100 px-3 py-2 rounded-lg">
          <CheckCircle2 size={14} />

          <span>
            ذخیره خودکار موفق

            {lastSaved
              ? ` · ${lastSaved.toLocaleTimeString('fa-IR')}`
              : ''}
          </span>
        </div>
      );
    }

    if (autoSaveStatus === 'error') {
      return (
        <div
          className="flex items-center gap-2 text-xs text-red-700 bg-red-50 border border-red-100 px-3 py-2 rounded-lg"
          title={autoSaveError}
        >
          <AlertCircle size={14} />

          خطا در ذخیره خودکار
        </div>
      );
    }

    return (
      <div className="text-xs text-gray-500 bg-gray-50 border border-gray-200 px-3 py-2 rounded-lg">
        منتظر تغییرات...
      </div>
    );
  };

  // ==========================================
  // رابط کاربری
  // ==========================================

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">

      {/* مودال بازیابی پیش‌نویس */}
      {draftModal && (
        <DraftRecoveryModal
          draft={draftModal}
          onRecover={handleRecoverDraft}
          onDiscard={handleDiscardDraft}
          onClose={() => setDraftModal(null)}
        />
      )}

      {/* ====================================== */}
      {/* هدر صفحه */}
      {/* ====================================== */}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

        <div className="flex items-center gap-4">

          <button
            type="button"
            onClick={() => navigate('/admin/blog')}
            className="p-2 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <ArrowRight
              size={18}
              className="text-gray-600"
            />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              {isEdit ? 'ویرایش مقاله' : 'مقاله جدید'}
            </h1>

            <p className="text-sm text-gray-500">
              اطلاعات مقاله را وارد کنید.
            </p>
          </div>

        </div>

        <div className="flex items-center gap-2 flex-wrap">

          {renderAutoSaveStatus()}

          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate('/admin/blog')}
          >
            انصراف
          </Button>

          <Button
            type="button"
            variant="primary"
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? (
              <>
                <Loader2
                  size={18}
                  className="animate-spin"
                />

                در حال ذخیره...
              </>
            ) : (
              <>
                <Save size={18} />

                {isEdit
                  ? 'ذخیره تغییرات'
                  : 'ذخیره مقاله'}
              </>
            )}
          </Button>

        </div>
      </div>

      {/* ====================================== */}
      {/* بدنه فرم */}
      {/* ====================================== */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ================================== */}
        {/* ستون اصلی */}
        {/* ================================== */}

        <div className="lg:col-span-2 space-y-6">

          {/* اطلاعات اصلی مقاله */}

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6">

            {/* عنوان مقاله */}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                عنوان مقاله *
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-lg font-medium"
                placeholder="مثلاً: راهنمای جامع سئو"
              />
            </div>

            {/* اسلاگ */}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <LinkIcon size={16} />

                اسلاگ (آدرس URL) *
              </label>

              <div className="flex items-center">

                <span
                  className="bg-gray-100 border border-l-0 border-gray-200 px-3 py-3 rounded-r-lg text-gray-500 text-sm"
                  dir="ltr"
                >
                  coffee-code.ir/blog/
                </span>

                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  dir="ltr"
                  className="w-full px-4 py-3 rounded-l-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-left"
                  placeholder="seo-guide"
                />

              </div>
            </div>

            {/* خلاصه مقاله */}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                خلاصه مقاله (Excerpt) *
              </label>

              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 resize-none"
                placeholder="توضیح کوتاه درباره مقاله..."
              />
            </div>

          </div>

          {/* ================================== */}
          {/* ویرایشگر محتوا */}
          {/* ================================== */}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              محتوای مقاله *
            </label>

            <CustomEditor
              value={formData.contentHtml}
              onChange={handleEditorChange}
            />
          </div>

          {/* ================================== */}
          {/* تحلیل‌گر سئو */}
          {/* ================================== */}

          <SeoAnalyzer
            title={formData.title}
            slug={formData.slug}
            excerpt={formData.excerpt}
            contentHtml={formData.contentHtml}
            focusKeyword={formData.focusKeyword}
            onFocusKeywordChange={(value) =>
              setFormData((prev) => ({
                ...prev,
                focusKeyword: value,
              }))
            }
            featuredImage={formData.image}
            featuredImageAlt={formData.imageAlt}
          />

        </div>

        {/* ================================== */}
        {/* ستون تنظیمات */}
        {/* ================================== */}

        <div className="space-y-6">

          {/* ================================== */}
          {/* تصویر شاخص */}
          {/* ================================== */}

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">

            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">

              <ImageIcon
                size={18}
                className="text-brand-600"
              />

              تصویر شاخص

            </h3>

            <div className="mb-4">

              {formData.image ? (

                <div className="relative rounded-lg overflow-hidden border border-gray-200 group aspect-video">

                  <img
                    src={
                      formData.image.startsWith('http') ||
                      formData.image.startsWith('data:')
                        ? formData.image
                        : `/${formData.image.replace(/^\/+/, '')}`
                    }
                    alt={formData.imageAlt || 'پیش‌نمایش تصویر'}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">

                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-sm font-semibold"
                    >
                      حذف عکس
                    </button>

                  </div>

                </div>

              ) : (

                <div className="border-2 border-dashed border-gray-300 rounded-lg aspect-video flex flex-col items-center justify-center text-gray-400 bg-gray-50">

                  <ImageIcon
                    size={32}
                    className="mb-2 opacity-50"
                  />

                  <span className="text-sm">
                    عکسی انتخاب نشده
                  </span>

                </div>

              )}

            </div>

            <div className="space-y-3">

              {/* آپلود از سیستم */}

              <label className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-brand-50 text-brand-700 rounded-lg cursor-pointer hover:bg-brand-100 transition-colors font-medium text-sm border border-brand-100">

                <Upload size={16} />

                آپلود از سیستم

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />

              </label>

              {/* آدرس تصویر */}

              <div className="flex items-center gap-2">

                <span className="text-xs text-gray-400">
                  یا
                </span>

                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  dir="ltr"
                  className="flex-1 px-3 py-2 text-xs rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-left"
                  placeholder="لینک عکس (https://...)"
                />

              </div>

              {/* ALT تصویر */}

              <div>

                <label className="block text-xs font-semibold text-gray-600 mb-1.5 mt-2">
                  متن جایگزین تصویر (ALT)
                </label>

                <input
                  type="text"
                  name="imageAlt"
                  value={formData.imageAlt}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200"
                  placeholder="توضیح عکس برای سئو..."
                />

              </div>

            </div>

          </div>

          {/* ================================== */}
          {/* تنظیمات مقاله */}
          {/* ================================== */}

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">

            <h3 className="font-bold text-gray-900 mb-2">
              تنظیمات مقاله
            </h3>

            {/* وضعیت انتشار */}

            <div className="flex items-center gap-2 p-3 bg-brand-50 border border-brand-100 rounded-lg">

              <input
                type="checkbox"
                id="isPublished"
                checked={formData.isPublished}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    isPublished: e.target.checked,
                  }))
                }
                className="w-4 h-4 accent-brand-600 cursor-pointer"
              />

              <label
                htmlFor="isPublished"
                className="text-sm font-semibold text-brand-800 cursor-pointer flex items-center gap-1.5"
              >

                {formData.isPublished ? (
                  <Eye size={16} />
                ) : (
                  <EyeOff size={16} />
                )}

                {formData.isPublished
                  ? 'منتشر شده'
                  : 'پیش‌نویس'}

              </label>

            </div>

            {/* مقاله ویژه */}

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
                  className={
                    formData.isFeatured
                      ? 'fill-accent-600'
                      : ''
                  }
                />

                نمایش در اسلایدر ویژه

              </label>

            </div>

            {/* دسته‌بندی */}

            <div>

              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                دسته‌بندی
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-sm"
              >

                {categories.map((category) => (
                  <option
                    key={category.key}
                    value={category.key}
                  >
                    {category.label}
                  </option>
                ))}

              </select>

            </div>

            {/* نویسنده */}

            <div>

              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                نویسنده
              </label>

              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-200 text-sm bg-gray-50"
              />

            </div>

            {/* زمان مطالعه */}

<div>
  <label className="block text-xs font-semibold text-gray-600 mb-1.5">
    زمان مطالعه خودکار
  </label>

  <input
    type="text"
    name="readTime"
    value={autoReadTime}
    readOnly
    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-sm"
  />

  <p className="text-xs text-gray-500 mt-2">
    زمان مطالعه بر اساس میانگین ۲۰۰ کلمه در دقیقه محاسبه می‌شود.
  </p>
</div>

          </div>

        </div>

      </div>

    </div>
  );
}
