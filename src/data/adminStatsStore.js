const API_URL = '/api';

export const getStats = async () => {
  try {
    const response = await fetch(`${API_URL}/get_stats.php`);
    const text = await response.text();
    const data = JSON.parse(text);
    
    if (data.error || !data) {
      return { totalVisits: 0, visitsToday: 0, dailyVisits: {} };
    }
    
    let dailyVisits = {};
    if (typeof data.dailyVisits === 'string') {
      try { dailyVisits = JSON.parse(data.dailyVisits); } catch { dailyVisits = {}; }
    } else if (typeof data.dailyVisits === 'object') {
      dailyVisits = data.dailyVisits || {};
    }
    
    return {
      totalVisits: Number(data.totalVisits) || 0,
      visitsToday: Number(data.visitsToday) || 0,
      dailyVisits
    };
  } catch (error) {
    console.error('Error fetching stats:', error);
    return { totalVisits: 0, visitsToday: 0, dailyVisits: {} };
  }
};

export const recordVisit = async (page = '/') => {
  try {
    await fetch(`${API_URL}/record_visit.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page })
    });
  } catch (error) {
    console.error(error);
  }
};

export const getPageVisits = async () => {
  try {
    const response = await fetch(`${API_URL}/get_page_visits.php`);
    const text = await response.text();
    const data = JSON.parse(text);
    return Array.isArray(data) ? data : [];
  } catch  {
    return [];
  }
};