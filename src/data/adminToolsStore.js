import { toolsCategories } from './toolsData';

const STORAGE_KEY = 'coffeecode_tools';

// دریافت ابزارها (اگر در localStorage نبود، دیتای اولیه را برمی‌گرداند)
export const getTools = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toolsCategories));
    return toolsCategories;
  } catch {
    return toolsCategories;
  }
};

// ذخیره ابزارها
export const saveTools = (tools) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tools));
};

// افزودن ابزار جدید به یک دسته‌بندی خاص
export const addTool = (categoryId, newTool) => {
  const tools = getTools();
  const categoryIndex = tools.findIndex(c => c.id === categoryId);
  if (categoryIndex !== -1) {
    tools[categoryIndex].tools.push({ 
      ...newTool, 
      id: Date.now().toString() 
    });
    saveTools(tools);
  }
};

// حذف ابزار از یک دسته‌بندی خاص
export const deleteTool = (categoryId, toolId) => {
  const tools = getTools();
  const categoryIndex = tools.findIndex(c => c.id === categoryId);
  if (categoryIndex !== -1) {
    tools[categoryIndex].tools = tools[categoryIndex].tools.filter(t => t.id !== toolId);
    saveTools(tools);
  }
};

// ویرایش ابزار
export const updateTool = (categoryId, toolId, updatedData) => {
  const tools = getTools();
  const catIndex = tools.findIndex(c => c.id === categoryId);
  if (catIndex !== -1) {
    const toolIndex = tools[catIndex].tools.findIndex(t => t.id === toolId);
    if (toolIndex !== -1) {
      tools[catIndex].tools[toolIndex] = { 
        ...tools[catIndex].tools[toolIndex], 
        ...updatedData 
      };
      saveTools(tools);
    }
  }
};