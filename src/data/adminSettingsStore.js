const API_URL = '/api';

export const getSettings = async () => {
  try {
    const response = await fetch(`${API_URL}/get_settings.php`);
    const text = await response.text();
    if (!text) return {};
    try {
      const data = JSON.parse(text);
      return data.error ? {} : data;
    } catch {
      return {};
    }
  } catch  {
    return {};
  }
};

export const saveSettings = async (settings) => {
  try {
    const response = await fetch(`${API_URL}/save_settings.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings)
    });
    const text = await response.text();
    if (!text) return { success: false };
    try {
      return JSON.parse(text);
    } catch {
      return { success: false };
    }
  } catch (error) {
    return { error: error.message };
  }
};