const API_URL = '/coffee-code/api';

export const getPortfolioItems = async () => {
  try {
    const response = await fetch(`${API_URL}/get_portfolio.php`);
    const text = await response.text();
    if (!text) return [];
    try {
      const data = JSON.parse(text);
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  } catch {
    return [];
  }
};

export const savePortfolioItem = async (item) => {
  try {
    const response = await fetch(`${API_URL}/save_portfolio.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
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

export const deletePortfolioItem = async (id) => {
  try {
    const response = await fetch(`${API_URL}/delete_portfolio.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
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