import { blogPosts } from './blogData';

const STORAGE_KEY = 'coffeecode_blog_posts';

// دریافت مقالات
export const getBlogPosts = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // اگر دیتا آرایه بود و حداقل یک مقاله داشت، آن را برگردان
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
    // اگر خالی بود یا خطا داشت، دیتای اولیه را بارگذاری کن
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blogPosts));
    return blogPosts;
  } catch (error) {
    console.error("Error loading posts:", error);
    return blogPosts;
  }
};

// ذخیره مقالات
export const saveBlogPosts = (posts) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
};

// ایجاد مقاله جدید
export const createBlogPost = (post) => {
  const posts = getBlogPosts();
  const newPost = {
    ...post,
    id: Date.now().toString(),
    slug: post.title.trim().replace(/\s+/g, '-').toLowerCase(),
    date: new Date().toLocaleDateString('fa-IR'),
    // ایجاد محتوای اولیه تا در صورت باز شدن صفحه، خالی نباشد
    content: [{ type: 'p', text: post.excerpt }],
    tags: ['مقاله جدید'],
  };
  posts.unshift(newPost);
  saveBlogPosts(posts);
  return newPost;
};

// ویرایش مقاله
export const updateBlogPost = (slug, updatedData) => {
  const posts = getBlogPosts();
  const index = posts.findIndex(p => p.slug === slug);
  if (index !== -1) {
    posts[index] = { ...posts[index], ...updatedData };
    saveBlogPosts(posts);
  }
};

// حذف مقاله
export const deleteBlogPost = (slug) => {
  const posts = getBlogPosts();
  const filtered = posts.filter(p => p.slug !== slug);
  saveBlogPosts(filtered);
};