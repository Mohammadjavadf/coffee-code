const API_URL = '/api';

export const getPortfolioItems = async () => {
  try {
    const response = await fetch(`${API_URL}/get_portfolio.php`);
    const text = await response.text();
    const data = JSON.parse(text);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching portfolio:', error);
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
    return await response.json();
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
    return await response.json();
  } catch (error) {
    return { error: error.message };
  }
};