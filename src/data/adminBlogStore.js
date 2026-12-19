
const API_URL = '/api';

async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  const text = await response.text();

  let result;

  try {
    result = text ? JSON.parse(text) : {};
  } catch {
    throw new Error('پاسخ سرور معتبر نیست.');
  }

  if (!response.ok || result.success === false) {
    throw new Error(result.error || 'درخواست به سرور ناموفق بود.');
  }

  return result;
}

export const getBlogPosts = async () => {
  try {
    const response = await fetch(`${API_URL}/get_posts.php`);
    const text = await response.text();

    if (!text) return [];

    const data = JSON.parse(text);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
};

export const createBlogPost = async (post) => {
  try {
    return await requestJson(`${API_URL}/save_post.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(post),
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateBlogPost = async (slug, data) => {
  try {
    return await requestJson(`${API_URL}/update_post.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ oldSlug: slug, ...data }),
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteBlogPost = async (slug) => {
  try {
    return await requestJson(`${API_URL}/delete_post.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug }),
    });
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// دریافت پیش‌نویس ذخیره‌شده در دیتابیس
export const getAutoSaveDraft = async (userId, contentId = 0) => {
  return requestJson(`${API_URL}/autosave_post.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'load',
      userId,
      contentId,
    }),
  });
};

// ذخیره پیش‌نویس در دیتابیس
export const saveAutoSaveDraft = async (userId, contentId = 0, payload) => {
  return requestJson(`${API_URL}/autosave_post.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'save',
      userId,
      contentId,
      payload,
    }),
  });
};

// حذف پیش‌نویس پس از ذخیره دستی موفق
export const deleteAutoSaveDraft = async (userId, contentId = 0) => {
  return requestJson(`${API_URL}/autosave_post.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'delete',
      userId,
      contentId,
    }),
  });
};