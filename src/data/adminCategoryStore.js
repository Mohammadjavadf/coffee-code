const STORAGE_KEY = 'coffeecode_categories';

// دیتای اولیه دسته‌بندی‌ها
const defaultCategories = [
  { key: 'seo', label: 'سئو', type: 'both' },
  { key: 'wordpress', label: 'وردپرس', type: 'both' },
  { key: 'design', label: 'طراحی سایت', type: 'portfolio' },
  { key: 'code', label: 'برنامه‌نویسی', type: 'both' },
];

export const getCategories = (type = null) => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    let categories = saved ? JSON.parse(saved) : defaultCategories;
    
    // اگر دیتای اولیه خالی بود، مقدار پیش‌فرض را ذخیره کن
    if (!saved) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultCategories));
    }

    // اگر type مشخص شده بود، فیلتر کن
    if (type) {
      return categories.filter(c => c.type === type || c.type === 'both');
    }
    return categories;
  } catch{
    return defaultCategories;
  }
};

export const addCategory = (category) => {
  const categories = getCategories();
  const newCat = {
    ...category,
    key: category.label.replace(/\s+/g, '-').toLowerCase(),
    type: category.type || 'both', // پیش‌فرض برای هر دو
  };
  categories.push(newCat);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
  return newCat;
};

export const deleteCategory = (key) => {
  const categories = getCategories();
  const filtered = categories.filter(c => c.key !== key);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};